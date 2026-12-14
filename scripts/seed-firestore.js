// Carga masiva de datos iniciales a Firestore.
// Uso: npm run seed   (lee las credenciales del archivo .env)
//
// Si una colección ya tiene documentos no la toca, así se puede correr
// varias veces sin duplicar datos.
//
// IMPORTANTE: solo funciona con Firestore en modo de prueba. Con las reglas de
// firestore.rules publicadas, solo un admin logueado puede escribir.
import { readFile } from "node:fs/promises";
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, addDoc, limit, query } from "firebase/firestore";

const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
});
const db = getFirestore(app);

const cargarColeccion = async (nombreColeccion, archivo) => {
    const coleccion = collection(db, nombreColeccion);
    const existentes = await getDocs(query(coleccion, limit(1)));
    if (!existentes.empty) {
        console.log(`"${nombreColeccion}" ya tiene datos, se omite.`);
        return;
    }

    const datos = JSON.parse(await readFile(new URL(archivo, import.meta.url), "utf-8"));
    for (const dato of datos) {
        // addDoc genera un ID automático, igual que "ID automático" en la consola
        await addDoc(coleccion, dato);
    }
    console.log(`"${nombreColeccion}": ${datos.length} documentos cargados.`);
};

try {
    await cargarColeccion("productos", "./data/productos.json");
    await cargarColeccion("equipo", "./data/equipo.json");
    process.exit(0);
} catch (error) {
    console.error("Error al cargar los datos:", error.message);
    process.exit(1);
}
