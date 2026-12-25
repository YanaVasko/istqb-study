/* Everything that talks to Firebase. Loaded only when someone signs in, so other visitors never contact it. */
import { initializeApp } from "firebase/app";
import { initializeAuth, connectAuthEmulator, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, signOut, deleteUser, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, collection, doc, getDocs, deleteDoc, runTransaction, serverTimestamp } from "firebase/firestore/lite";
import { firebaseConfig, emulator } from "./firebaseConfig";

const app = initializeApp(firebaseConfig);
const auth = initializeAuth(app, {persistence: [indexedDBLocalPersistence, browserLocalPersistence]});
const db = getFirestore(app);
if (emulator) { connectAuthEmulator(auth, "http://127.0.0.1:9099", {disableWarnings: true}); connectFirestoreEmulator(db, "127.0.0.1", 8180); }

const courses = uid => collection(db, "users", uid, "courses");
export const watchUser = f => onAuthStateChanged(auth, f);
export const signUp = async (email, password) => {
  const {user} = await createUserWithEmailAndPassword(auth, email, password);
  await sendEmailVerification(user).catch(() => { /* the account works without it */ });
};
export const signIn = (email, password) => signInWithEmailAndPassword(auth, email, password);
export const resetPassword = email => sendPasswordResetEmail(auth, email);
export const leave = () => signOut(auth);

export async function readAll(uid) {
  const all = await getDocs(courses(uid));
  return Object.fromEntries(all.docs.map(d => [d.id, {rev: d.data().rev, data: JSON.parse(d.data().data)}]));
}
/* Saves only if nobody else has saved since `rev`. Returns false when another device was first. */
export const save = (uid, id, rev, data) => runTransaction(db, async t => {
  const ref = doc(courses(uid), id), now = await t.get(ref);
  if ((now.exists() ? now.data().rev : 0) !== rev) return false;
  t.set(ref, {rev: rev + 1, data: JSON.stringify(data), at: serverTimestamp()});
  return true;
});
export async function deleteAccount(password) {
  const user = auth.currentUser;
  await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
  const all = await getDocs(courses(user.uid));
  await Promise.all(all.docs.map(d => deleteDoc(d.ref)));
  await deleteUser(user);
}
