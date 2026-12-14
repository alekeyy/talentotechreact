import { createContext, useState, useContext, useEffect } from "react";
import {
    onAuthStateChanged,
    signOut,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

// Hook personalizado: la "llave" para leer el usuario y las funciones de sesión
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    const login = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password);
    };

    const logout = () => {
        return signOut(auth);
    };

    useEffect(() => {
        // onAuthStateChanged es el "oyente" de Firebase: avisa cada vez que
        // alguien inicia o cierra sesión (y al cargar la página)
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                // El rol vive en Firestore: usuarios/<uid> con { rol: "admin" }
                let rol = "user";
                try {
                    const userDocSnap = await getDoc(doc(db, "usuarios", currentUser.uid));
                    if (userDocSnap.exists() && userDocSnap.data().rol === "admin") {
                        rol = "admin";
                    }
                } catch (error) {
                    console.error("No se pudo leer el rol del usuario:", error);
                }
                // Guardamos solo los datos que usamos
                setUser({ uid: currentUser.uid, email: currentUser.email, rol });
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        // Limpiamos el oyente cuando el componente se desmonta
        return () => unsubscribe();
    }, []);

    const value = { user, loading, signup, login, logout };

    // No renderizamos la app hasta saber si hay sesión, así no hay "parpadeos"
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
