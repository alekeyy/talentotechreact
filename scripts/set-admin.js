// Le asigna el rol "admin" a un usuario de Firebase Authentication.
// Uso: npm run set-admin -- <UID>
// (El UID está en la consola de Firebase > Authentication > Users)
//
// Crea el documento usuarios/<UID> con { rol: "admin" }, igual que
// hacerlo a mano desde la consola como indica la clase 12.
//
// IMPORTANTE: solo funciona con Firestore en modo de prueba. Con las reglas de
// firestore.rules publicadas nadie puede asignarse un rol desde afuera: en ese
// caso creá el documento a mano en la consola (colección usuarios, ID = UID,
// campo rol = "admin").
import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc } from "firebase/firestore";

const uid = process.argv[2];
if (!uid) {
    console.error("Falta el UID. Uso: npm run set-admin -- <UID>");
    process.exit(1);
}

const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
});
const db = getFirestore(app);

try {
    await setDoc(doc(db, "usuarios", uid), { rol: "admin" }, { merge: true });
    console.log(`Listo: usuarios/${uid} tiene rol "admin".`);
    process.exit(0);
} catch (error) {
    console.error("No se pudo asignar el rol:", error.message);
    process.exit(1);
}
