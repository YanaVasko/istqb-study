/* Installing the website as an app, and its offline copy. Neither is used when the app runs inside Claude. */
import { useEffect, useState } from "react";

const inClaude = () => window.top !== window.self || !!window.claude;
const installed = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
const ua = window.navigator.userAgent;
export const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && window.navigator.maxTouchPoints > 1);
const isMacSafari = !isIOS && /Macintosh/.test(ua) && /Version\/[\d.]+ .*Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua);

/* The browser offers installation once, early on, so keep the offer until the learner asks for it */
let offer = null;
const listeners = new Set(), tell = () => listeners.forEach(f => f());
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); offer = e; tell(); });
window.addEventListener("appinstalled", () => { offer = null; tell(); });

export function startOffline() {
  if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator) || inClaude()) return;
  window.addEventListener("load", () => navigator.serviceWorker.register(`${process.env.PUBLIC_URL}/sw.js`).catch(() => { /* the app also works without it */ }));
}

/* What this browser can do: {ask} opens its install window, {steps} explains how to do it by hand, null means no option to show */
export function useInstall() {
  const [, update] = useState(0);
  useEffect(() => { const f = () => update(n => n + 1); listeners.add(f); return () => listeners.delete(f); }, []);
  if (inClaude() || installed()) return null;
  if (offer) return {ask: async () => { const o = offer; offer = null; await o.prompt(); await o.userChoice; tell(); }};
  if (isIOS) return {steps: ["Tap the Share button in your browser", "Choose “Add to Home Screen”", "Tap “Add”"]};
  if (isMacSafari) return {steps: ["Open the File menu in Safari", "Choose “Add to Dock”", "Click “Add”"]};
  return null;
}
