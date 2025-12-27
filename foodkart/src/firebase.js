import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAZKwHAWpUOq8z-rrASPOuK-bVysOzTiyY",
    authDomain: "ecom-web-app-ab5a2.firebaseapp.com",
    projectId: "ecom-web-app-ab5a2",
    storageBucket: "ecom-web-app-ab5a2.firebasestorage.app",
    messagingSenderId: "914682680772",
    appId: "1:914682680772:web:7b81ab58b3b157a45a8091",
    measurementId: "G-EH5B2MESZR"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
