import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Cargando from "../ui/Cargando.jsx";

// Envuelve una ruta y solo la muestra si hay sesión (y, si se indica, el rol correcto).
// Ejemplo: <ProtectedRoute rolesPermitidos={['admin']}><Gestion /></ProtectedRoute>
function ProtectedRoute({ children, rolesPermitidos }) {
    const { user, loading } = useAuth();
    const location = useLocation();

    // Mientras Firebase verifica la sesión no redirigimos (evita expulsar al recargar)
    if (loading) {
        return <Cargando texto="Verificando sesión..." />;
    }

    // Sin sesión: al login, recordando a dónde quería ir
    if (!user) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    // Con sesión pero sin el rol necesario: al inicio
    if (rolesPermitidos && !rolesPermitidos.includes(user.rol)) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
}

export default ProtectedRoute;
