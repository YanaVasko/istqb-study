/* Turns the raw data of a course into what the screens need. */
const DEFAULT_POINTS = { K1: 1, K2: 1, K3: 2, K4: 3 };

/* Same order on every visit, but not the order in which the questions were written */
function seededShuffle(list, seedText) {
  let h = 2166136261;
  for (const c of seedText) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const next = () => { h = Math.imul(h ^ (h >>> 15), 2246822519); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  const r = [...list];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

const sectionOf = lo => lo.split("-")[1].split(".").slice(0, 2).join(".");

export function buildCourse(raw) {
  const POINTS = raw.points || DEFAULT_POINTS;
  const sections = raw.syllabus.flatMap(ch => ch.sections.map(s => ({ ...s, ch: ch.ch, course: raw.id, id: s.id, title: s.title.trim() })));
  const titleOf = Object.fromEntries(sections.map(s => [s.id, s.title]));
  const label = id => `${id} ${titleOf[id]}`;

  const sectionQuiz = Object.fromEntries(sections.map(s => [s.id, []]));
  const count = {};
  for (const q of raw.sectionQuestions) {
    const n = count[q.lo] = (count[q.lo] || 0) + 1, id = `sec-${q.lo}-${n}`, sec = sectionOf(q.lo);
    const opts = seededShuffle([...q.right, ...q.wrong], id);
    sectionQuiz[sec].push({ id, section: label(sec), lo: q.lo, k: q.k, pts: POINTS[q.k], q: q.q, opts, ans: q.right.map(r => opts.indexOf(r)).sort(), exp: q.exp });
  }

  const exams = raw.exams.map(e => ({
    ...e,
    points: e.questions.reduce((a, q) => a + q.pts, 0),
    questions: e.questions.map(q => ({ ...q, section: label(sectionOf(q.lo)), exp: raw.notes[q.id] })),
  }));

  const pool = {};
  [...Object.values(sectionQuiz).flat(), ...exams.flatMap(e => e.questions)].forEach(q => { pool[q.id] = q; });
  return { ...raw, sections, sectionQuiz, exams, pool };
}
