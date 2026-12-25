/* The Firebase project that holds the accounts. These values are public by design: firestore.rules protects the data.
   While this is null, the app has no sign-in. */
const CONFIG = null;

const fromEnv = process.env.REACT_APP_FIREBASE_CONFIG;
export const firebaseConfig = fromEnv ? JSON.parse(fromEnv) : CONFIG;
export const emulator = process.env.REACT_APP_FIREBASE_EMULATOR === "1";
