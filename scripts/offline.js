/* Runs after the build. Writes build/sw.js, the service worker that keeps a copy of the app for offline use.
   The version is a hash of all files, so every release replaces the old copy. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");

const build = path.join(__dirname, "..", "build");
const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(e => e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const files = walk(build)
  .map(f => path.relative(build, f).split(path.sep).join("/"))
  .filter(f => !/\.map$|\.LICENSE\.txt$|^sw\.js$|^asset-manifest\.json$|^robots\.txt$|^index\.html$/.test(f))
  .sort();
const hash = crypto.createHash("sha256");
[...files, "index.html"].forEach(f => hash.update(f).update(fs.readFileSync(path.join(build, f))));
const version = hash.digest("hex").slice(0, 12);

fs.writeFileSync(path.join(build, "sw.js"), `/* Written by scripts/offline.js */
const CACHE = "istqb-study-${version}";
const FILES = ${JSON.stringify(["./", ...files])};
const HOME = new URL("./", self.location).href;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: "reload"})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("istqb-study-") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;
  // The page itself comes from the network when there is one, so a new release shows at once
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => caches.match(HOME).then(r => r || Response.error())));
    return;
  }
  e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request)));
});
`);
console.log(`Offline copy ${version}: ${files.length + 1} files`);
