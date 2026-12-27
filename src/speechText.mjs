/* Turns syllabus text into short pieces that sound right when a browser reads them aloud. */
const MAX = 180; // some browsers go silent after about 15 seconds of one text, so no piece is longer than this

const WORDS = [
  [/\*\*/g, ""], [/®|™/g, ""], [/´/g, "’"],
  [/\be\.g\.,?/gi, "for example,"], [/\bi\.e\.,?/gi, "that is,"], [/\bvs\.?(?=\s)/gi, "versus"], [/\betc\.(?=\s+[a-z(]|[,;)])/g, "etcetera"],
  [/≤/g, " less than or equal to "], [/≥/g, " greater than or equal to "], [/≠/g, " not equal to "], [/±/g, " plus or minus "],
  [/</g, " less than "], [/>/g, " greater than "], [/=/g, " equals "], [/\s\+\s/g, " plus "], [/²/g, " squared"], [/\s&\s/g, " and "], [/₂/g, "2"], [/\s\*\s/g, " times "], [/(\d)\*(\w)/g, "$1 times $2"], [/(\(\w+) – (\w+\))/g, "$1 minus $2"], [/\\/g, " "],
];
const clean = s => WORDS.reduce((t, [from, to]) => t.replace(from, to), /[=≥]/.test(s) ? s.replace(/ \/ /g, " divided by ") : s) // only a formula divides, “CI / CD” does not
 .replace(/\s+/g, " ").replace(/ ([,.;:)])/g, "$1").trim();
const ended = s => /[.!?:;]["”’)]*$/.test(s) ? s : s + ".";

/* No lookbehind in the patterns here: Safari before 16.4 cannot load a file that has one */
const sentences = s => s.replace(/([.!?]["”’)]*)\s+(?=["“‘(]?[A-Z0-9])/g, (all, end, i) => /(^\d+|\b(No|Fig|Dr|al))$/.test(s.slice(0, i)) ? all : end + "\n").split("\n");

/* Cuts at the end of a sentence. A sentence that is too long is cut at a comma, or else between two words */
function pieces(line) {
  const out = [];
  for (let s of sentences(ended(line))) {
    while (s.length > MAX) {
      const part = s.slice(0, Math.min(MAX, s.length - 20)), comma = Math.max(...[", ", "; ", ": "].map(x => part.lastIndexOf(x))), cut = comma > MAX / 3 ? comma + 1 : part.lastIndexOf(" ");
      if (cut <= 0) break;
      out.push(s.slice(0, cut).trim()); s = s.slice(cut).trim();
    }
    if (/[\p{L}\p{N}]/u.test(s)) out.push(s);
  }
  return out;
}

/* A row is read as "first cell. Column name: value." so that it makes sense without seeing the table */
function tableLines(rows) {
  const [head, ...body] = rows.map(r => r.slice(1).split("|").map(c => c.trim()));
  return body.map(cells => cells.map((c, i) => !c || c === "-" ? "" : i && head[i] ? `${head[i]}: ${c === "X" ? "yes" : c}` : c).filter(Boolean).map(ended).join(" "));
}

export function speechPieces(text) {
  const lines = text.split("\n"), out = [];
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if (line.startsWith("|")) {
      let end = i; while (lines[end]?.startsWith("|")) end++;
      out.push(...tableLines(lines.slice(i, end))); i = end - 1; continue;
    }
    line = line.replace(/\[\[img:([^\]|]+)\|?([^\]]*)\]\]/g, (_, file, alt) => alt ? `Figure: ${alt}` : "").replace(/^\s*(•|-\s|\*\s)\s*/, "");
    if (line.trim()) out.push(line);
  }
  return out.map(clean).filter(Boolean).flatMap(pieces);
}

/* Everything that is read for a chapter. Each piece knows its section and topic, so reading can start at any of them */
export function chapterPieces(chapter) {
  const out = [], add = (sec, sub, text) => speechPieces(text).forEach(t => out.push({ sec, sub, text: t }));
  chapter.sections.forEach((s, i) => {
    const first = s.subsections[0].id;
    if (!i) add(s.id, first, `Chapter ${chapter.ch}: ${chapter.chTitle}`);
    add(s.id, first, `Section ${s.id}: ${s.title.trim()}`);
    s.subsections.forEach(x => { if (x.title !== "Introduction" && x.title.trim() !== s.title.trim()) add(s.id, x.id, x.title); add(s.id, x.id, x.content); });
  });
  return out;
}
