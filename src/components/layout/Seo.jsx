import { Helmet } from "react-helmet-async";

const DESCRIPCION_POR_DEFECTO = "Placas de video nuevas y con garantía oficial. Envíos a todo el país.";

// Define el <title> y la <meta description> de cada página (React Helmet).
// Así cada ruta tiene su propio título en la pestaña y en los buscadores.
function Seo({ titulo, descripcion = DESCRIPCION_POR_DEFECTO }) {
    return (
        <Helmet>
            <title>{titulo ? `${titulo} | GPU Seller` : "GPU Seller | Placas de video"}</title>
            <meta name="description" content={descripcion} />
        </Helmet>
    );
}

export default Seo;
