import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/AuthContext.jsx";
import { useCarrito } from "../context/CarritoContext.jsx";
import { useSearch } from "../context/SearchContext.jsx";

// Custom hook: cerrar sesión limpia el estado global (carrito y búsqueda) y vuelve al inicio.
// Lo usan el Nav y la página de perfil, así la lógica vive en un solo lugar.
function useCerrarSesion() {
    const { logout } = useAuth();
    const { clearCart } = useCarrito();
    const { setBusqueda } = useSearch();
    const navigate = useNavigate();

    return async () => {
        await logout();
        clearCart();
        setBusqueda("");
        navigate("/");
        toast.info("Cerraste sesión.");
    };
}

export default useCerrarSesion;
