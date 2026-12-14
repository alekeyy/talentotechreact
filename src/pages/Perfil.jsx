import { useAuth } from "../context/AuthContext.jsx";
import Seo from "../components/layout/Seo.jsx";
import useCerrarSesion from "../hooks/useCerrarSesion.js";

function Perfil() {
    const { user } = useAuth();
    const cerrarSesion = useCerrarSesion(); // limpia carrito y búsqueda, y vuelve al inicio

    return (
        <section>
            <Seo titulo="Mi perfil" />
            <h2>Mi perfil</h2>
            <p>¡Hola de nuevo, {user.email}!</p>
            <p className="text-muted">
                Tipo de cuenta: {user.rol === "admin" ? "Administrador" : "Cliente"}
            </p>
            <button className="btn btn-secondary" onClick={cerrarSesion}>Cerrar sesión</button>
        </section>
    );
}

export default Perfil;
