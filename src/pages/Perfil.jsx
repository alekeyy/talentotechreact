import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Seo from "../components/layout/Seo.jsx";

function Perfil() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const cerrarSesion = async () => {
        await logout();
        navigate("/"); // después de cerrar sesión volvemos al inicio
    };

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
