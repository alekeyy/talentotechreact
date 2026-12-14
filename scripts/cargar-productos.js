// Agrega productos a Firestore iniciando sesión como administrador.
// Uso: npm run cargar-productos            (usa scripts/data/productos-extra.json)
//      npm run cargar-productos -- otro.json
//
// Con las reglas publicadas solo un admin puede escribir en "productos", así que el
// script pide tu email y contraseña de la app. La contraseña se escribe oculta en la
// terminal y no se guarda en ningún lado.
// No duplica: si ya existe un producto con el mismo nombre, lo saltea.
import { readFile } from "node:fs/promises";
import readline from "node:readline";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { getFirestore, collection, getDocs, addDoc } from "firebase/firestore";

const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const db = getFirestore(app);

// Pregunta por consola; con oculto=true no muestra lo que se escribe
const preguntar = (texto, oculto = false) => new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (oculto) {
        rl._writeToOutput = (s) => {
            if (s.includes(texto)) rl.output.write(s);
        };
    }
    rl.question(texto, (respuesta) => {
        rl.close();
        if (oculto) process.stdout.write("\n");
        resolve(respuesta.trim());
    });
});

const archivo = process.argv[2] ?? "./data/productos-extra.json";

try {
    const productos = JSON.parse(await readFile(new URL(archivo, import.meta.url), "utf-8"));

    const email = await preguntar("Email del administrador: ");
    const password = await preguntar("Contraseña: ", true);
    await signInWithEmailAndPassword(auth, email, password);
    console.log("Sesión iniciada.");

    const productosDB = collection(db, "productos");
    const existentes = await getDocs(productosDB);
    const nombres = new Set(existentes.docs.map((d) => d.data().nombre));

    let cargados = 0;
    for (const producto of productos) {
        if (nombres.has(producto.nombre)) {
            console.log(`  = ${producto.nombre} (ya existe, se saltea)`);
            continue;
        }
        await addDoc(productosDB, producto);
        console.log(`  + ${producto.nombre}`);
        cargados++;
    }
    console.log(`Listo: ${cargados} producto(s) nuevo(s). Total en Firestore: ${existentes.size + cargados}.`);
} catch (error) {
    if (error.code === "auth/invalid-credential") {
        console.error("Email o contraseña incorrectos.");
    } else if (error.code === "permission-denied") {
        console.error("Firestore rechazó la escritura: ¿la cuenta tiene rol \"admin\" en usuarios/<UID>?");
    } else {
        console.error("Error:", error.code ?? error.message);
    }
    process.exitCode = 1;
} finally {
    await signOut(auth).catch(() => {});
    process.exit();
}
