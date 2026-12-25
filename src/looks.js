/* Two styles to choose from. Open the app with ?look=graphite or ?look=emerald */
const tones = (look, dark, list) => Object.entries(list).map(([tone, v]) => { const r = `:root[data-look=${look}]${dark ? "[data-theme=dark]" : ""}`; return `${r}[data-tone=${tone}],${r} [data-tone=${tone}]{${v}}`; }).join("\n");
const G = `:root[data-look=graphite]`, E = `:root[data-look=emerald]`;

const GRAPHITE = `
${G}{--rk:.42;--font:"Hanken Grotesk",-apple-system,"Segoe UI",sans-serif;--disp:"Hanken Grotesk",-apple-system,"Segoe UI",sans-serif;
  --bg:#F5F6F7;--card:#FFFFFF;--card2:#E9EBEE;--ink:#14171C;--ink2:#4D5560;--ink3:#626B77;--sep:rgba(20,23,28,.12);--lift:0 0 0 1px rgba(20,23,28,.09);
  --band:#F5F6F7;--band-ink:#14171C;--band-soft:rgba(20,23,28,.12);--btn:#14171C;--btn-ink:#FFFFFF;--tab:#FFFFFF;--brand:#1F5FA8;--brand-soft:#E6EDF6;--cover:#ECEEF1}
${G}[data-theme=dark]{--bg:#101215;--card:#181B1F;--card2:#262A30;--ink:#F2F4F6;--ink2:#B1B8C1;--ink3:#8D96A1;--sep:rgba(220,228,240,.14);--lift:0 0 0 1px rgba(220,228,240,.12);
  --band:#101215;--band-ink:#F2F4F6;--band-soft:rgba(220,228,240,.16);--btn:#F2F4F6;--btn-ink:#101215;--tab:#101215;--brand:#8FBCF2;--brand-ink:#101215;--brand-soft:#1D2C3E;--cover:#1E2227}
${tones("graphite", 0, {
  coral:"--bg:#F5F6F7;--band:#F5F6F7;--line:#B4472E;--brand:#A63F27;--brand-soft:#F6E9E5", sky:"--bg:#F5F6F7;--band:#F5F6F7;--line:#1F5FA8;--brand:#1F5FA8;--brand-soft:#E6EDF6",
  violet:"--bg:#F5F6F7;--band:#F5F6F7;--line:#5B45B0;--brand:#5B45B0;--brand-soft:#ECE9F7", teal:"--bg:#F5F6F7;--band:#F5F6F7;--line:#0E7566;--brand:#0C6B5E;--brand-soft:#E1F0ED",
  rose:"--bg:#F5F6F7;--band:#F5F6F7;--line:#A33A68;--brand:#9A3560;--brand-soft:#F6E7ED"})}
${tones("graphite", 1, {
  coral:"--bg:#101215;--band:#101215;--line:#F0957D;--brand:#F0957D;--brand-soft:#3A221C", sky:"--bg:#101215;--band:#101215;--line:#8FBCF2;--brand:#8FBCF2;--brand-soft:#1D2C3E",
  violet:"--bg:#101215;--band:#101215;--line:#B7A8F2;--brand:#B7A8F2;--brand-soft:#2A2542", teal:"--bg:#101215;--band:#101215;--line:#66CDBC;--brand:#66CDBC;--brand-soft:#17322E",
  rose:"--bg:#101215;--band:#101215;--line:#EE9ABD;--brand:#EE9ABD;--brand-soft:#3B2130"})}
${G} .backdrop{display:none}
${G} .band{border-bottom:1px solid var(--sep);box-shadow:0 0 0 100vmax var(--band),0 1px 0 100vmax var(--sep);padding-top:calc(26px + env(safe-area-inset-top));padding-bottom:22px;margin-bottom:12px}
${G} .band h1{font-weight:650;font-size:30px;letter-spacing:-.025em}${G} .band .kick{color:var(--ink2)}
${G} .band-art{display:none}
${G} .quick button{box-shadow:var(--lift);border-radius:10px;padding:14px}${G} .quick svg{color:var(--brand)}
${G} .tabbar button i{border-radius:8px}${G} .tabbar button[aria-current] i{background:var(--brand-soft);color:var(--brand)}
${G} .corner button{border-radius:10px}${G} .hello{border-radius:10px}
${G} .home .cards button{border-radius:12px}${G} .home .cover{background:var(--cover);color:var(--line)}
${G} .home header h1{font-weight:650;letter-spacing:-.03em}
${G} .words button,${G} .chips button,${G} .tools button{border-radius:8px}${G} .ask{border-radius:12px;box-shadow:var(--lift)}${G} .ask button{border-radius:9px}
${G} .field input{border-radius:10px}${G} .sheet,${G} .calc,${G} .formula{border-radius:14px}${G} .keys button,${G} .calc output,${G} .note{border-radius:8px}
${G} .dots i,${G} .travel circle{background:var(--brand)}
${G} .intro h1{font-weight:650;letter-spacing:-.04em}
${G} .inside{background:none;box-shadow:none;padding:0}
${G} .inside .tile{width:24px;height:24px;background:none;color:var(--ink)}
${G} .inside li{font-weight:550;padding:15px 0;border-top:1px solid var(--sep)}${G} .inside ul{gap:0;border-bottom:1px solid var(--sep)}
@media (min-width:900px){
  ${G} .welcome{max-width:1160px;display:grid;grid-template-columns:minmax(0,1fr) 440px;grid-template-rows:auto auto;gap:36px 88px;align-content:center}
  ${G} .intro{text-align:left}${G} .intro h1{font-size:66px;line-height:1}${G} .intro p{margin:20px 0 0;font-size:20px}${G} .intro .go{justify-content:flex-start;margin-top:28px}
  ${G} .inside{display:contents}${G} .inside ul{grid-column:1;display:grid;grid-template-columns:1fr 1fr;column-gap:32px;border-bottom:0;animation:rise .8s .6s cubic-bezier(.2,.8,.2,1) both}
  ${G} .map{grid-column:2;grid-row:1/3;align-self:center}${G} .map>button{width:440px}
  ${G} .tabbar button{border-radius:8px}${G} .tabbar button[aria-current]{background:var(--brand-soft);color:var(--brand)}${G} .tabbar button[aria-current] i{background:none}
  ${G} .band h1{font-size:36px}
}`;

const EMERALD = `
${E}{--rk:.2;--font:"Hanken Grotesk",-apple-system,"Segoe UI",sans-serif;--disp:"Bodoni Moda","Didot","Bodoni MT",Georgia,serif;
  --bg:#EFF2F0;--card:#FFFFFF;--card2:#E1E7E3;--ink:#12231E;--ink2:#47584F;--ink3:#5C6B64;--sep:rgba(18,35,30,.15);--lift:0 1px 2px rgba(18,35,30,.06),0 10px 28px rgba(18,35,30,.08);
  --band:#0F3B30;--band-ink:#F3F2EA;--band-soft:rgba(243,242,234,.25);--btn:#0F3B30;--btn-ink:#F3F2EA;--tab:#FFFFFF;--brand:#17594A;--brand-soft:#E0ECE7;--metal:#D8B56A;--night:#0C2F27}
${E}[data-theme=dark]{--bg:#0A1613;--card:#12231E;--card2:#1D332C;--ink:#F1F3EE;--ink2:#B5C3BC;--ink3:#8FA198;--sep:rgba(216,226,220,.16);--lift:0 0 0 1px rgba(216,226,220,.08);
  --band:#0F3B30;--btn:#D8B56A;--btn-ink:#12231E;--tab:#0A1613;--brand:#DDBD78;--brand-ink:#12231E;--brand-soft:#2E2F1F;--night:#081511}
${tones("emerald", 0, {coral:"--bg:#EFF2F0;--band:#5E1F2D;--line:#D8B56A", sky:"--bg:#EFF2F0;--band:#1B3557;--line:#D8B56A", violet:"--bg:#EFF2F0;--band:#3E2B58;--line:#D8B56A", teal:"--bg:#EFF2F0;--band:#0F3B30;--line:#D8B56A", rose:"--bg:#EFF2F0;--band:#5A3C17;--line:#D8B56A"})}
${tones("emerald", 1, {coral:"--bg:#0A1613;--band:#5E1F2D;--line:#D8B56A", sky:"--bg:#0A1613;--band:#1B3557;--line:#D8B56A", violet:"--bg:#0A1613;--band:#3E2B58;--line:#D8B56A", teal:"--bg:#0A1613;--band:#0F3B30;--line:#D8B56A", rose:"--bg:#0A1613;--band:#5A3C17;--line:#D8B56A"})}
${E}[data-tone=home]{background:var(--night)}
${E} .backdrop{display:none}${E}[data-tone=home] .backdrop{display:block;color:var(--metal);opacity:.2}${E}[data-tone=home] .backdrop :is(path,circle){stroke-width:1.2}
${E}[data-tone=home] .backdrop.travel{opacity:.9}${E} .travel circle{fill:var(--metal);r:4px}
${E} .band h1{font-weight:500;font-size:29px;letter-spacing:-.005em}${E} .band{padding-top:calc(26px + env(safe-area-inset-top));padding-bottom:24px}
${E} .band-art{display:none}${E} .hero>div:first-child>div:last-child>div{background:var(--metal)!important}
${E} .quick button{border-radius:4px;padding:14px}${E} .quick svg{color:var(--brand)}
${E} .home header h1,${E} .intro h1{color:#F3F2EA;font-weight:500;letter-spacing:-.01em}${E} .home header p,${E} .intro p{color:#C3D0C9!important}
${E} .to-welcome{color:var(--metal)}
${E} .corner button{background:none;color:#F3F2EA;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(216,181,106,.5)}
${E} .intro .go button{background:var(--metal)!important;color:#12231E!important}${E} .intro .go button+button{background:none!important;color:#F3F2EA!important;box-shadow:inset 0 0 0 1px rgba(216,181,106,.6)}
${E} .home .cards button,${E} .inside,${E} .sheet,${E} .calc,${E} .formula{border-radius:6px}${E} .home .cover{color:var(--metal)}
${E} .inside li{font-family:var(--font);font-weight:600}${E} .inside .tile{border-radius:50%;background:none;box-shadow:inset 0 0 0 1px var(--metal)}
${E} .tabbar button i{border-radius:4px}${E} .words button,${E} .chips button,${E} .tools button,${E} .ask,${E} .ask button,${E} .field input,${E} .keys button,${E} .calc output,${E} .note,${E} .hello{border-radius:4px}
${E} .hello{background:#F3F2EA;color:#12231E}
@media (max-width:419px){${E} .intro h1{font-size:36px}}
@media (min-width:900px){
  ${E} .intro h1{font-size:64px}${E} .home header h1{font-size:48px}${E} .band h1{font-size:38px}${E} .app-name{font-weight:600;font-size:22px}
  ${E} .tabbar button{border-radius:4px}${E} .tabbar button[aria-current] i{background:none}
}`;
// One colour for all chapters, instead of a different one for each
const CHAPTERS = `:root[data-look],:root[data-look][data-tone]{--bar:var(--brand);${[1,2,3,4,5,6,7].map(n=>`--c${n}:var(--brand);--c${n}s:var(--brand-soft)`).join(";")}}
${E} :is(.band,.intro,.home header) h1{font-variation-settings:"opsz" 24}${E} .band h1{font-weight:600}`;
export const LOOKS = CHAPTERS + GRAPHITE + EMERALD;
