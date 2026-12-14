// Comprueba las reglas de Firestore desde afuera, como un visitante sin sesión.
// Uso: npm run check-rules
//
// No modifica datos: las escrituras de prueba deberían ser rechazadas.
// Si alguna se aceptara, el script borra lo que creó y avisa del problema.
import { initializeApp } from "firebase/app";
import {
    getFirestore, collection, getDocs, addDoc, deleteDoc, doc, setDoc, limit, query, setLogLevel
} from "firebase/firestore";

// Los rechazos son el resultado esperado: evitamos que Firebase los imprima como errores
setLogLevel("silent");

const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
});
const db = getFirestore(app);

let fallas = 0;

const comprobar = async (descripcion, operacion, debePermitirse) => {
    let permitido = true;
    let resultado;
    try {
        resultado = await operacion();
    } catch (error) {
        if (error.code !== "permission-denied") throw error;
        permitido = false;
    }
    const ok = permitido === debePermitirse;
    if (!ok) fallas++;
    console.log(`${ok ? "OK   " : "FALLA"} ${descripcion}: ${permitido ? "permitido" : "rechazado"}`);
    return resultado;
};

try {
    await comprobar("Leer productos", () => getDocs(query(collection(db, "productos"), limit(1))), true);
    await comprobar("Leer equipo", () => getDocs(query(collection(db, "equipo"), limit(1))), true);
    await comprobar("Leer cupones", () => getDocs(query(collection(db, "cupones"), limit(1))), false);
    await comprobar("Leer usuarios", () => getDocs(query(collection(db, "usuarios"), limit(1))), false);

    const productoCreado = await comprobar("Crear producto sin sesión", () => addDoc(collection(db, "productos"), {
        nombre: "Prueba de reglas", categoria: "Test", precio: 1, stock: 0, imagen: "x"
    }), false);
    if (productoCreado) await deleteDoc(productoCreado);

    const refRol = doc(db, "usuarios", "prueba-de-reglas");
    const rolAsignado = await comprobar("Asignarse rol admin", () => setDoc(refRol, { rol: "admin" }).then(() => true), false);
    if (rolAsignado) await deleteDoc(refRol);

    console.log(fallas === 0 ? "\nLas reglas funcionan como se espera." : `\n${fallas} comprobación(es) fallaron.`);
    process.exit(fallas === 0 ? 0 : 1);
} catch (error) {
    console.error("Error inesperado:", error.code ?? error.message);
    process.exit(1);
}
