import { initializeApp } from "firebase/app";

import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
    authDomain: "interview-ai-11.firebaseapp.com",
    projectId: "interview-ai-11",
    storageBucket: "interview-ai-11.firebasestorage.app",
    messagingSenderId: "585965210564",
    appId: "1:585965210564:web:70d11cb46ad86e55f3f291"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {
    auth,
    provider
}