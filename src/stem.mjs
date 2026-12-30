/* Finds the actual question in the text of a section question, so that only this part is shown in bold.
   Returns one list per line, with the parts of the line as {t, ask}. */
const LIST_ITEM = /^\s*(\d+[.)]|[A-Za-z]{1,4}[.)]|[•–-])\s/;
const TASK = /^(Match|Decide|Give|Select|Choose)\b/;

/* No lookbehind in the pattern: Safari before 16.4 cannot load a file that has one */
const sentences = l => l.replace(/([.!?]["”’)]*\s+)(?=["“‘(]?[A-Z0-9])/g, (all, end, i) => /\b(e\.g|i\.e|vs|etc|No|Fig)$/.test(l.slice(0, i)) ? all : end + "\n").split("\n");

export function stemLines(text) {
  const lines = String(text || "").split("\n").map(l => (l.startsWith("|") ? [l] : sentences(l)).map(t => ({t, ask:false})));
  const all = lines.filter(([p]) => p.t.trim() && !p.t.startsWith("|")).flat();
  const free = lines.filter(([p]) => p.t.trim() && !p.t.startsWith("|") && !LIST_ITEM.test(p.t)).flat(); // a list can hold questions that are only context
  const found = [free.filter(p => /\?\s*$/.test(p.t)), free.filter(p => p.t.includes("?")), free.filter(p => TASK.test(p.t)), all.slice(-1)].find(x => x.length) || [];
  found.forEach(p => { p.ask = true; });
  return lines;
}
