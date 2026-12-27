/* Reads a chapter of the syllabus aloud with the voice of the browser. Free, and without audio files. */
import { useSyncExternalStore } from "react";
import { chapterPieces } from "./speechText.mjs";

const synth = window.speechSynthesis;
export const canListen = !!synth && typeof window.SpeechSynthesisUtterance === "function";

/* What the screens see. status: "off", "playing", "paused" or "failed" */
const OFF = {status: "off"};
let state = OFF, pieces = [], at = 0;
let current = null; // the utterance being read. Events of older ones are ignored
const listeners = new Set();
const set = next => { state = next; listeners.forEach(f => f()); keepAwake(); };

/* A phone that locks its screen stops reading, so keep the screen on while it reads */
let lock = null, asking = false;
async function keepAwake() {
  if (state.status !== "playing") { lock?.release().catch(() => {}); lock = null; return; }
  if (asking || (lock && !lock.released) || !navigator.wakeLock || document.hidden) return;
  asking = true;
  try { lock = await navigator.wakeLock.request("screen"); } catch { /* reading also works without it */ }
  asking = false;
  if (state.status !== "playing") keepAwake();
}

/* The syllabus is in English, also when the device is not. On a Mac the first English voices are joke voices, so ask for a good one by name */
const GOOD = [/^Google (US|UK) English/, /^Microsoft .*(Natural|Online)/, /^(Samantha|Daniel|Karen|Moira)\b/, /^Microsoft /];
function pickVoice() {
  const all = synth.getVoices(), english = all.filter(v => /^en\b/i.test(v.lang));
  const usable = navigator.onLine ? english : english.filter(v => v.localService);
  return usable.find(v => v.default) || GOOD.map(name => usable.find(v => name.test(v.name))).find(Boolean) || null;
}

function silence() { current = null; if (synth.speaking || synth.pending) synth.cancel(); }

function speak() {
  silence();
  const piece = pieces[at];
  if (!piece) { set(OFF); return; }
  const u = new window.SpeechSynthesisUtterance(piece.text), voice = pickVoice();
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang : "en-US";
  u.onend = () => { if (u === current) { at++; speak(); } };
  u.onerror = e => { if (u === current) { current = null; set({...state, status: e.error === "interrupted" || e.error === "canceled" ? "paused" : "failed"}); } };
  current = u;
  if (state.status !== "playing" || state.sec !== piece.sec || state.sub !== piece.sub) set({...state, status: "playing", sec: piece.sec, sub: piece.sub});
  synth.speak(u);
}

/* Starts a chapter, at one of its topics or at the beginning */
export function listenTo(course, chapter, sec, sub) {
  pieces = chapterPieces(chapter);
  at = sec ? Math.max(0, pieces.findIndex(p => p.sec === sec && p.sub === sub)) : 0;
  state = {status: "off", course: course.id, ch: chapter.ch};
  speak();
}
/* The browser's own pause does not work on Android, so stop, and later read the same sentence again */
export function pauseListening() { if (state.status === "playing") { silence(); set({...state, status: "paused"}); } }
export function resumeListening() { if (state.status === "paused" || state.status === "failed") speak(); }
export function stopListening() { if (state.status !== "off") { silence(); set(OFF); } }

if (canListen) {
  synth.getVoices(); // some browsers load the list only after the first request
  window.addEventListener("pagehide", pauseListening); // otherwise some browsers go on reading after the page is closed
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || state.status !== "playing") return;
    if (!synth.speaking && !synth.pending) speak(); // the phone stopped it in the background
    else keepAwake();
  });
}

const subscribe = f => { listeners.add(f); return () => listeners.delete(f); };
export const useListening = () => useSyncExternalStore(subscribe, () => state);
