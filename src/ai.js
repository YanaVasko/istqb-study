/* Ask AI. Inside Claude, questions go through the artifact page's `sample` capability and use the learner's own plan.
   On the website they go to the server function in api/ask.mjs. */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { tutorRules } from "./tutor.mjs";

const KEY = "istqb_chats_v1", MAX_CHATS = 30, MAX_MESSAGES = 40;
const AIContext = createContext(null);
export const AIProvider = AIContext.Provider;
export const useAI = () => useContext(AIContext);

const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const words = s => [...new Set(s.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) || [])];
const clip = (s, n) => s.length > n ? s.slice(0, n) + "…" : s;
const sectionText = s => `## ${s.id} ${s.title}\n` + s.subsections.map(x => `### ${x.title}\n${x.content}`).join("\n");

/* Without a chosen topic, send the two sections that share the most words with the question. */
function findSections(course, text) {
  const ws = words(text);
  return course.sections
    .map(s => { const title = (s.title + " " + s.subsections.map(x => x.title).join(" ")).toLowerCase(), body = sectionText(s).toLowerCase();
      return {s, n: ws.reduce((a, w) => a + (title.includes(w) ? 3 : 0) + (body.includes(w) ? 1 : 0), 0)}; })
    .filter(x => x.n > 0).sort((a, b) => b.n - a.n).slice(0, 2).map(x => x.s);
}

function progressText(course, st) {
  const missed = {};
  st.mistakes.forEach(id => { const s = course.pool[id]?.section; if (s) missed[s] = (missed[s] || 0) + 1; });
  const lines = course.sections.map(s => {
    const score = st.scores[`sec-${s.id}`]?.[0]?.pct, read = s.subsections.filter(x => st.read[`${s.id}|${x.id}`]).length;
    return `${s.id} ${s.title}: ${read}/${s.subsections.length} topics read, last section score ${score === undefined ? "none" : score + "%"}`;
  });
  const exams = course.exams.map(e => `${e.name}: ${st.scores[e.id]?.[0] ? st.scores[e.id][0].pct + "%" : "not taken"}`);
  const wrong = Object.entries(missed).map(([s, n]) => `${s}: ${n}`);
  return [...lines, ...exams, `Saved mistakes by section: ${wrong.join("; ") || "none"}`].join("\n");
}

function buildQuestion({course, st, chat}) {
  let history = chat.messages.filter(m => m.text && !m.error).slice(-9);
  while (history.length && history[0].role !== "user") history = history.slice(1);
  const asked = history.filter(m => m.role === "user").map(m => m.text).slice(-2).join(" ");
  const sections = chat.sec ? course.sections.filter(s => s.id === chat.sec) : findSections(course, asked);
  const notes = [
    `Sections in this course:\n${course.sections.map(s => `${s.id} ${s.title}`).join("\n")}`,
    `Learner's progress (use only when they ask what to study or how they are doing):\n${progressText(course, st)}`,
    sections.length ? `Study notes:\n${sections.map(s => clip(sectionText(s), 14000)).join("\n\n")}` : "",
    chat.context ? `The learner is asking about this:\n${clip(chat.context, 9000)}` : "",
  ].filter(Boolean).join("\n\n");
  return {course: `${course.name} (${course.code})`, notes, messages: history.map(m => ({role: m.role, content: m.text}))};
}

async function askInClaude(sample, q, signal, onText) {
  const messages = q.messages.map((m, i) => i ? m : {...m, content: `${tutorRules(q.course)}\n\n${q.notes}\n\n---\nLearner's question:\n${m.content}`});
  const r = await sample(messages, {cache: false, signal, onText: t => onText(t.text)});
  return {text: r.text, cut: !!r.truncated};
}

const API = "/api/ask", failed = code => Object.assign(new Error(code), {code});
async function askOnSite(q, signal, onText) {
  // Two questions in a row happen after a failed answer; the server expects question and answer in turn
  const messages = q.messages.filter((m, i, all) => m.role !== all[i + 1]?.role).map(m => m.role === "user" ? {...m, content: m.content.slice(0, 2000)} : m);
  const r = await fetch(API, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({...q, messages}), signal});
  if (!r.ok) throw failed((await r.json().catch(() => ({}))).error || (r.status === 429 ? "too_fast" : "failed"));
  const reader = r.body.getReader(), dec = new TextDecoder();
  let text = "", rest = "", end = null;
  for (;;) {
    const {done, value} = await reader.read();
    const lines = (rest + dec.decode(value, {stream: !done})).split("\n");
    rest = lines.pop();
    for (const line of lines) {
      const x = JSON.parse(line);
      if (x.t) { text += x.t; onText(text); }
      else if (x.error) throw failed(x.error);
      else end = x;
    }
    if (done) break;
  }
  if (!text) throw failed("failed");
  return {text, cut: !end || !!end.cut};
}

const ERRORS = {
  not_granted: "The app needs your permission to use Claude. Ask again and choose Allow.",
  rate_limited: "You've reached the Claude usage limit for now. Try again a little later.",
  not_ready: "AI help isn't switched on yet. Please come back soon.",
  daily_limit: "You've asked as many questions as you can today. Come back tomorrow.",
  too_fast: "That was a lot of questions in a short time. Wait a few minutes, then ask again.",
  busy: "AI help is very busy right now. Try again a little later.",
  declined: "AI can't answer this question. Try asking it another way.",
};
export const aiCanRun = () => typeof window.claude?.use === "function";

/* Where answers come from: "claude", "site", or null while AI help is switched off */
let siteReady = null;
const checkSite = () => siteReady ??= fetch(API).then(r => r.json()).then(x => x.ready === true).catch(() => { siteReady = null; return false; });
export function useAISource() {
  const [source, setSource] = useState(aiCanRun() ? "claude" : null);
  useEffect(() => {
    if (aiCanRun()) { setSource("claude"); return; }
    let live = true; checkSite().then(ok => live && ok && setSource("site"));
    return () => { live = false; };
  }, []);
  return source;
}

/* Lives in App, so an answer keeps arriving while the learner moves around. */
export function useChats(course, st) {
  const [chats, setChats] = useState(load);
  const [busy, setBusy] = useState(null); // {id, phase}
  const chatsRef = useRef(chats), stopRef = useRef(null);
  const save = next => { chatsRef.current = next; setChats(next); };
  useEffect(() => { if (busy) return; try { localStorage.setItem(KEY, JSON.stringify(chats)); } catch { /* storage may be blocked */ } }, [chats, busy]);

  const setLast = (id, patch) => {
    const c = chatsRef.current[id]; if (!c) return;
    save({...chatsRef.current, [id]: {...c, messages: c.messages.map((m, i) => i === c.messages.length - 1 ? {...m, ...patch} : m)}});
  };
  const ask = async (about, text) => {
    if (stopRef.current) return;
    const {id} = about, ctrl = new AbortController(); stopRef.current = ctrl;
    const old = chatsRef.current[id] || {id, courseId: course.id, title: about.title || clip(text, 80), sec: about.sec, context: about.context, messages: []};
    const chat = {...old, at: Date.now(), messages: [...old.messages, {role: "user", text}].slice(-MAX_MESSAGES)};
    const all = {...chatsRef.current, [id]: {...chat, messages: [...chat.messages, {role: "assistant", text: ""}]}};
    save(Object.fromEntries(Object.entries(all).sort((a, b) => b[1].at - a[1].at).slice(0, MAX_CHATS)));
    setBusy({id});
    let partial = "";
    try {
      const sample = await window.claude?.use?.("sample");
      if (ctrl.signal.aborted) throw failed("aborted");
      const q = buildQuestion({course, st, chat}), show = t => { partial = t; setLast(id, {text: t}); };
      setLast(id, sample ? await askInClaude(sample, q, ctrl.signal, show) : await askOnSite(q, ctrl.signal, show));
    } catch (e) {
      const got = e?.text || partial;
      if (ctrl.signal.aborted) setLast(id, got ? {text: got, cut: true} : {text: "Stopped.", error: true});
      else if (got) setLast(id, {text: got, cut: true});
      else setLast(id, {text: ERRORS[e?.code] || "The answer didn't arrive. Check your connection and ask again.", error: true});
    } finally { stopRef.current = null; setBusy(null); }
  };
  const remove = ids => {
    if (ids.includes(busy?.id)) stopRef.current?.abort();
    save(Object.fromEntries(Object.entries(chatsRef.current).filter(([id]) => !ids.includes(id))));
  };
  return {chats, busy, ask, remove, stop: () => stopRef.current?.abort()};
}

/* Chats of all courses share one store, so ids carry the course. The first course keeps its old ids. */
export const topicAbout = (sec, item) => ({id: `t-${sec.course === "ctal-tm-v3" ? "" : sec.course + "-"}${sec.id}-${item.key}`, title: item.title, sec: sec.id, context: `Topic "${item.title}" in section ${sec.id} ${sec.title}:\n${item.body}`});
export const questionAbout = q => ({
  id: `q-${q.id}`, title: clip(q.q.replace(/\[\[img:[^\]]+\]\]/g, "").split("\n").filter(Boolean)[0] || "Question", 90), sec: /^\d\.\d/.exec(q.section || "")?.[0],
  context: ["Exam practice question, already answered by the learner:", q.scenario, q.q, ...q.opts.map((o, i) => `${"ABCDE"[i]}) ${o}`), `Correct: ${q.ans.map(i => "ABCDE"[i]).join(", ")}`, q.official && `Official ISTQB rationale: ${q.official}`, q.exp && `Study note: ${q.exp}`,
    /\[\[img:/.test(q.q) && "The question includes a figure you cannot see. Say so if the answer depends on it."].filter(Boolean).join("\n"),
});
