import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuración de nuestro proyecto Firebase
const firebaseConfig = {
    apiKey: "AIzaSyB0YrY1gehyH-sYlffM8APGFPU7shdkNUQ",
    authDomain: "murointeractivoitla-93e34.firebaseapp.com",
    projectId: "murointeractivoitla-93e34",
    storageBucket: "murointeractivoitla-93e34.firebasestorage.app",
    messagingSenderId: "580347912089",
    appId: "1:580347912089:web:b5459ec5f0e06dc8a03d08"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Authentication
export const auth = getAuth(app);

// Inicializar Firestore
export const db = getFirestore(app);