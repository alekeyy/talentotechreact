import Header from "./Header"
import Footer from "./Footer"
import { useEffect, Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom"
import { ToastContainer } from "react-toastify";
import Cargando from "../ui/Cargando.jsx";
import "./styles/index.css"
import "./styles/bootstrap-theme.css"

const Layout = () => {
    const { pathname } = useLocation();

    // Al cambiar de página volvemos arriba (si no, se conserva el scroll de la anterior)
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <>
            <Header />
            <main className="site-main">
                {/* Mientras se descarga una página (React.lazy) mostramos el spinner;
                    el header y el footer quedan visibles */}
                <Suspense fallback={<Cargando />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
            {/* Un solo contenedor para todas las notificaciones de la app */}
            <ToastContainer position="bottom-right" autoClose={3000} newestOnTop />
        </>
    )
}

export default Layout
