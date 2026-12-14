import "./styles/nav.css"
import { Link, useNavigate } from "react-router-dom";
import CartWidget from "../cart/CartWidget.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

function Nav() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const cerrarSesion = async () => {
        await logout();
        navigate("/");
    };

    return (
        <nav className="site-nav">
            <ul className="site-nav-list">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/productos">Productos</Link></li>
                {user ? (
                    <>
                        {/* Gestión y Cupones solo para administradores */}
                        {user.rol === "admin" && (
                            <>
                                <li><Link to="/alta">Gestión</Link></li>
                                <li><Link to="/admin/cupones">Cupones</Link></li>
                            </>
                        )}
                        <li><Link to="/perfil">Mi perfil</Link></li>
                        <li><button className="site-nav-button" onClick={cerrarSesion}>Cerrar sesión</button></li>
                    </>
                ) : (
                    <li><Link to="/login">Login</Link></li>
                )}
                <li><CartWidget /></li>
            </ul>
        </nav>
    );
}
export default Nav;
