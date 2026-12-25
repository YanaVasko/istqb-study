/* The Firebase project that holds the accounts. These values are public by design: firestore.rules protects the data.
   When this is null, the app has no sign-in. */
const CONFIG = {
  apiKey: "AIzaSyCJxXHWiMdikSvrH7uVCwfIV8y4DUSg6ns",
  authDomain: "istqb-tool.firebaseapp.com",
  projectId: "istqb-tool",
  messagingSenderId: "5136652961",
  appId: "1:5136652961:web:116d0c287a5531c26a2ee0",
};

const fromEnv = process.env.REACT_APP_FIREBASE_CONFIG;
export const firebaseConfig = fromEnv ? JSON.parse(fromEnv) : CONFIG;
export const emulator = process.env.REACT_APP_FIREBASE_EMULATOR === "1";
