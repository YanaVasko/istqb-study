/* Joins the progress on this device with the progress in the account. Three versions are compared: the one both sides last
   agreed on (base), this device's (mine) and the account's (theirs). So answers from two devices add up, and what was
   removed on one device, such as a mistake now answered right, doesn't come back from the other. */
export const stable = x => JSON.stringify(x, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map(n => [n, v[n]])) : v) ?? "null";
const same = (a, b) => stable(a) === stable(b);

/* One value: the side that changed wins, and `both` decides when both did */
const pick = (base, mine, theirs, both) => same(mine, theirs) || same(theirs, base) ? mine : same(mine, base) ? theirs : both(mine, theirs);
function mergeMap(base = {}, mine = {}, theirs = {}, both) {
  const out = {};
  for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) {
    const v = pick(base[k], mine[k], theirs[k], (a, b) => a === undefined ? b : b === undefined ? a : both(a, b));
    if (v !== undefined) out[k] = v;
  }
  return out;
}
const asMap = list => Object.fromEntries((list || []).map(x => [x, true]));
/* Attempts are newest first; the date has no time, so keep each side's order within a day */
const joinScores = (a, b) => { const seen = new Set(a.map(stable)); return [...a, ...b.filter(x => !seen.has(stable(x)))].sort((x, y) => (y.date || "").localeCompare(x.date || "")).slice(0, 10); };
const joinNotes = (a, b) => a.includes(b) ? a : b.includes(a) ? b : `${a}\n\n${b}`;
const laterStreak = (a, b) => (a.last || "") === (b.last || "") ? (a.count >= b.count ? a : b) : (a.last || "") > (b.last || "") ? a : b;

export function mergeProgress(base, mine, theirs) {
  base = base || {}; mine = mine || {}; theirs = theirs || {};
  const map = (k, both) => mergeMap(base[k], mine[k], theirs[k], both);
  return {
    ...theirs, ...mine,
    mistakes: Object.keys(mergeMap(asMap(base.mistakes), asMap(mine.mistakes), asMap(theirs.mistakes), a => a)),
    read: map("read", a => a),
    scores: map("scores", joinScores),
    daily: map("daily", Math.max),
    notes: map("notes", joinNotes),
    bookmark: pick(base.bookmark ?? null, mine.bookmark ?? null, theirs.bookmark ?? null, a => a),
    examDate: pick(base.examDate ?? null, mine.examDate ?? null, theirs.examDate ?? null, a => a),
    examReminded: pick(base.examReminded ?? "", mine.examReminded ?? "", theirs.examReminded ?? "", a => a),
    streak: pick(base.streak, mine.streak, theirs.streak, (a, b) => !a ? b : !b ? a : laterStreak(a, b)),
  };
}
