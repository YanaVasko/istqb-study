/* Reads a chapter of the syllabus aloud with the voice of the browser. Free, and without audio files. */
import { useSyncExternalStore } from "react";
import { chapterPieces } from "./speechText.mjs";
import { isIOS } from "./install";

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

/* An iPhone in silent mode mutes web pages, but not music. Asking for a "playback" session and playing a moment of silence
   makes it treat the reading like music. This has to happen while the learner taps the button */
let silent = null;
function asMusic(on) {
  if (!isIOS) return;
  try { if (navigator.audioSession) navigator.audioSession.type = on ? "playback" : "auto"; } catch { /* older iPhones */ }
  if (!on) return;
  if (!silent) { // a sound file of 0.05 seconds: 8000 samples a second, 8 bits, all of them silence
    const n = 400, le = (v, size) => String.fromCharCode(...Array.from({length: size}, (_, i) => (v >> (8 * i)) & 255));
    silent = new Audio("data:audio/wav;base64," + btoa("RIFF" + le(36 + n, 4) + "WAVEfmt " + le(16, 4) + le(1, 2) + le(1, 2) + le(8000, 4) + le(8000, 4) + le(1, 2) + le(8, 2) + "data" + le(n, 4) + "\x80".repeat(n)));
  }
  silent.play().catch(() => { /* reading may still work */ });
}

/* The syllabus is in English, also when the device is not. On a Mac the first English voices are joke voices, so ask for a good one by name */
const GOOD = [/^Google (US|UK) English/, /^Microsoft .*(Natural|Online)/, /^(Samantha|Daniel|Karen|Moira)\b/, /^Microsoft /];
function pickVoice() {
  const all = synth.getVoices(), english = all.filter(v => /^en([-_]|$)/i.test(v.lang));
  const usable = navigator.onLine ? english : english.filter(v => v.localService);
  const own = all.filter(v => v.default); // Safari marks every voice as the default one, which says nothing
  return (own.length === 1 && usable.find(v => v.default)) || GOOD.map(name => usable.find(v => name.test(v.name))).find(Boolean) || null;
}

/* Some phones stay silent without an error. If a voice does not start in time, try once without choosing one, then tell the learner */
const PATIENCE = 6000;
let waiting = 0, anyVoice = false;

function silence() { current = null; clearTimeout(waiting); if (synth.speaking || synth.pending) synth.cancel(); }

function speak() {
  silence();
  const piece = pieces[at];
  if (!piece) { set(OFF); asMusic(false); return; }
  const u = new window.SpeechSynthesisUtterance(piece.text), voice = anyVoice ? null : pickVoice();
  if (voice) u.voice = voice;
  u.lang = voice ? voice.lang.replace("_", "-") : "en-US";
  u.onstart = u.onboundary = () => { if (u === current) clearTimeout(waiting); };
  u.onend = () => { if (u === current) { at++; speak(); } };
  u.onerror = e => { if (u === current) { current = null; clearTimeout(waiting); set({...state, status: e.error === "interrupted" || e.error === "canceled" ? "paused" : "failed"}); } };
  current = u;
  if (state.status !== "playing" || state.sec !== piece.sec || state.sub !== piece.sub) set({...state, status: "playing", sec: piece.sec, sub: piece.sub});
  synth.speak(u);
  waiting = setTimeout(() => {
    if (u !== current || document.hidden) return;
    if (voice) { anyVoice = true; speak(); } else { silence(); set({...state, status: "failed"}); }
  }, PATIENCE);
}

/* Starts a chapter, at one of its topics or at the beginning */
export function listenTo(course, chapter, sec, sub) {
  pieces = chapterPieces(chapter);
  at = sec ? Math.max(0, pieces.findIndex(p => p.sec === sec && p.sub === sub)) : 0;
  state = {status: "off", course: course.id, ch: chapter.ch};
  asMusic(true);
  speak();
}
/* The browser's own pause does not work on Android, so stop, and later read the same sentence again */
export function pauseListening() { if (state.status === "playing") { silence(); set({...state, status: "paused"}); } }
export function resumeListening() { if (state.status === "paused" || state.status === "failed") { asMusic(true); speak(); } }
export function stopListening() { if (state.status !== "off") { silence(); set(OFF); asMusic(false); } }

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
