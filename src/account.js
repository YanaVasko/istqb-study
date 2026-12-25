/* The learner's account: who is signed in, and keeping the progress on this device and in the account the same.
   root.sync remembers what both sides last agreed on: {uid, email, courses: {courseId: {rev, base}}}. It is saved together with
   the progress, so the two can never disagree. */
import { useCallback, useEffect, useRef, useState } from "react";
import { firebaseConfig } from "./firebaseConfig";
import { mergeProgress, stable } from "./sync.mjs";

export const hasAccounts = !!firebaseConfig && !window.claude && window.top === window.self;
let loading = null;
const cloud = () => loading ??= import("./cloud").catch(e => { loading = null; throw e; });

const MESSAGES = {
  "auth/email-already-in-use": "There is already an account with this email. Sign in instead.",
  "auth/invalid-credential": "The email or password is not right.",
  "auth/wrong-password": "The password is not right.",
  "auth/user-not-found": "The email or password is not right.",
  "auth/invalid-email": "Check the email address.",
  "auth/missing-email": "Enter your email address.",
  "auth/weak-password": "Choose a longer password.",
  "auth/password-does-not-meet-requirements": "Choose a longer password.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes, then try again.",
  "auth/user-disabled": "This account is switched off.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
};
export const messageFor = e => e?.name === "ChunkLoadError" ? "The app has been updated. Reload the page, then try again." : MESSAGES[e?.code] || "That didn’t work. Check your internet and try again.";

export function useAccount(root, setRoot) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("idle"); // idle, saving, saved, failed
  const rootRef = useRef(root), userRef = useRef(null), running = useRef(null), again = useRef(false), timer = useRef(0);
  rootRef.current = root;

  /* Join this device and the account, course by course */
  const syncOnce = useCallback(async uid => {
    const c = await cloud(), remote = await c.readAll(uid);
    const agreed = id => { const s = rootRef.current.sync; return s?.uid === uid ? s.courses[id] : undefined; };
    for (const id of new Set([...Object.keys(remote), ...Object.keys(rootRef.current.progress)])) {
      const theirs = remote[id], base = agreed(id)?.base, sent = rootRef.current.progress[id];
      if (!theirs && !sent) continue;
      const joined = theirs && agreed(id)?.rev === theirs.rev ? sent || theirs.data : mergeProgress(base, sent, theirs?.data);
      let rev = theirs?.rev || 0;
      if (!theirs || stable(joined) !== stable(theirs.data)) {
        if (!await c.save(uid, id, rev, joined)) { again.current = true; continue; }
        rev++;
      }
      if (userRef.current?.uid !== uid) return;
      setRoot(r => {
        if (r.sync && r.sync.uid !== uid) return r;
        // The learner may have gone on studying while this was being saved
        const now = r.progress[id], mine = stable(now) === stable(sent) ? joined : mergeProgress(sent, now, joined);
        return {...r, progress: {...r.progress, [id]: stable(mine) === stable(now) ? now : mine}, sync: {...r.sync, courses: {...r.sync?.courses, [id]: {rev, base: joined}}, uid}};
      });
      await new Promise(done => setTimeout(done)); // let the new state reach rootRef
    }
  }, [setRoot]);

  const sync = useCallback(() => {
    const u = userRef.current; if (!u) return Promise.resolve(true);
    if (running.current) { again.current = true; return running.current; }
    setStatus("saving");
    running.current = (async () => {
      try { let n = 0; do { again.current = false; await syncOnce(u.uid); } while (again.current && ++n < 5); setStatus("saved"); return true; }
      catch { setStatus("failed"); return false; }
      finally { running.current = null; }
    })();
    return running.current;
  }, [syncOnce]);

  const watch = useCallback(async () => {
    const c = await cloud();
    if (!watch.on) watch.on = c.watchUser(u => {
      userRef.current = u; setUser(u && {uid: u.uid, email: u.email});
      if (u) {
        // Progress that belongs to another account must not end up in this one
        setRoot(r => r.sync && r.sync.uid !== u.uid ? {...r, progress: {}, sync: {uid: u.uid, courses: {}}} : r.sync ? r : {...r, sync: {uid: u.uid, courses: {}}});
        setTimeout(sync);
      }
    });
    return c;
  }, [setRoot, sync]); // eslint-disable-line react-hooks/exhaustive-deps

  const signedInBefore = !!root.sync?.uid;
  useEffect(() => { if (hasAccounts && signedInBefore) watch().catch(() => setStatus("failed")); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* Save a few seconds after the last change, and look for changes from other devices when the learner comes back */
  const progress = root.progress;
  useEffect(() => {
    if (!user) return;
    const changed = Object.entries(progress).some(([id, p]) => stable(p) !== stable(rootRef.current.sync?.courses?.[id]?.base));
    if (!changed) return;
    timer.current = setTimeout(sync, 3000);
    return () => clearTimeout(timer.current);
  }, [progress, user, sync]);
  useEffect(() => {
    if (!user) return;
    let last = Date.now();
    const back = () => { if (document.visibilityState === "hidden" || Date.now() - last > 30000) { last = Date.now(); sync(); } };
    document.addEventListener("visibilitychange", back); window.addEventListener("online", sync);
    return () => { document.removeEventListener("visibilitychange", back); window.removeEventListener("online", sync); };
  }, [user, sync]);

  const forget = () => setRoot(r => { const {sync: _, ...rest} = r; return {...rest, progress: {}}; });
  return {
    user, status, waiting: signedInBefore && !user, sync,
    signIn: async (email, password) => { await (await watch()).signIn(email, password); },
    signUp: async (email, password) => { await (await watch()).signUp(email, password); },
    resetPassword: async email => (await cloud()).resetPassword(email),
    /* The progress stays in the account and leaves this device. Returns false if it could not be saved first. */
    signOut: async force => {
      clearTimeout(timer.current);
      if (!force && !await sync()) return false;
      await (await cloud()).leave(); forget(); setStatus("idle"); return true;
    },
    deleteAccount: async password => {
      clearTimeout(timer.current); await running.current;
      const u = userRef.current; userRef.current = null; // no saving while the data is being deleted
      try { await (await cloud()).deleteAccount(password); } catch (e) { userRef.current = u; throw e; }
      setRoot(r => { const {sync: _, ...rest} = r; return rest; }); setStatus("idle"); // the progress stays on this device
    },
  };
}
