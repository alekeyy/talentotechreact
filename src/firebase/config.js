import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Las credenciales vienen del archivo .env (ver .env.example).
// Vite solo expone al navegador las variables que empiezan con VITE_
const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Si falta alguna variable (típico en el deploy cuando no se cargaron los secrets),
// lo avisamos con un mensaje claro en vez de una página en blanco sin explicación.
const variablesFaltantes = Object.entries(firebaseConfig)
    .filter(([, valor]) => !valor)
    .map(([clave]) => clave);
if (variablesFaltantes.length > 0) {
    console.error(
        `Faltan variables de entorno de Firebase: ${variablesFaltantes.join(", ")}. ` +
        "Revisá el archivo .env (o los secrets del repositorio en GitHub)."
    );
}

const app = initializeApp(firebaseConfig);

// Exportamos la base de datos para usarla desde cualquier componente
export const db = getFirestore(app);

// Servicio de autenticación (login, registro, sesión)
export const auth = getAuth(app);
