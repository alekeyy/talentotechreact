import ItemList from "./ItemList"
import { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy, limit, startAfter } from "firebase/firestore";
import { Button, Spinner } from "react-bootstrap";
import { db } from "../../firebase/config";
import { useSearch } from "../../context/SearchContext.jsx";
import Seo from "../layout/Seo.jsx";
import Cargando from "../ui/Cargando.jsx";
import MensajeError from "../ui/MensajeError.jsx";

// Cuántos productos trae cada consulta (6 = dos filas de 3 en escritorio)
const PRODUCTOS_POR_PAGINA = 6;

// Consulta paginada: ordenada por nombre y, si hay cursor, desde el último doc cargado
const consultarPagina = (ultimoDoc) => {
    const productosDB = collection(db, "productos");
    const q = ultimoDoc
        ? query(productosDB, orderBy("nombre"), startAfter(ultimoDoc), limit(PRODUCTOS_POR_PAGINA))
        : query(productosDB, orderBy("nombre"), limit(PRODUCTOS_POR_PAGINA));
    return getDocs(q);
};

function ItemListContainer(){
        const [productos, setProductos] = useState([]);
        const [error, setError] = useState(null);
        const [cargando, setCargando] = useState(true);
        const [cargandoMas, setCargandoMas] = useState(false);
        // Referencia al último documento traído: es el "cursor" de la siguiente página
        const [ultimoVisible, setUltimoVisible] = useState(null);
        const [hayMas, setHayMas] = useState(true);
        const { busqueda, setBusqueda } = useSearch();

        // Guarda la página recibida: reemplaza (primera página) o agrega (cargar más)
        const guardarPagina = (resp, agregar) => {
            const productosData = resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
            setProductos(prev => agregar ? [...prev, ...productosData] : productosData);
            if (resp.docs.length > 0) {
                setUltimoVisible(resp.docs[resp.docs.length - 1]);
            }
            // Si vino la página completa, puede haber más
            setHayMas(resp.docs.length === PRODUCTOS_POR_PAGINA);
        };

        useEffect(() => {
            consultarPagina(null)
            .then((resp) => guardarPagina(resp, false))
            .catch(() => {
                setError('No se pudo cargar la información de los productos');
            })
            .finally(() => {
                setCargando(false);
            });
        }, []);

        const obtenerMasProductos = () => {
            if (!hayMas || cargandoMas) return;
            setCargandoMas(true);
            consultarPagina(ultimoVisible)
            .then((resp) => guardarPagina(resp, true))
            .catch(() => {
                setError('No se pudieron cargar más productos');
            })
            .finally(() => {
                setCargandoMas(false);
            });
        };

        // "Ver menos": nos quedamos solo con la primera página y volvemos arriba
        const verMenos = () => {
            setCargando(true);
            consultarPagina(null)
            .then((resp) => guardarPagina(resp, false))
            .catch(() => {
                setError('No se pudo cargar la información de los productos');
            })
            .finally(() => {
                setCargando(false);
                window.scrollTo(0, 0);
            });
        };

        // Filtramos ANTES de renderizar: por nombre o categoría, sin distinguir mayúsculas.
        // Ojo: el filtro trabaja sobre los productos ya cargados (como en la clase)
        const termino = busqueda.trim().toLowerCase();
        const productosFiltrados = productos.filter(prod =>
            prod.nombre.toLowerCase().includes(termino) ||
            prod.categoria?.toLowerCase().includes(termino)
        );

        if (cargando) {return <Cargando texto="Cargando productos..." />;}

        if (error) { return <MensajeError>{error}</MensajeError>; }

    return <>
        <Seo titulo="Productos" descripcion="Catálogo de placas de video: precios, stock y categorías." />
        <h2>Productos</h2>
        {termino && (
            <p className="text-muted" aria-live="polite">
                {productosFiltrados.length} resultado(s) para “{busqueda.trim()}” ·{" "}
                <button className="btn btn-ghost" onClick={() => setBusqueda("")}>Limpiar búsqueda</button>
            </p>
        )}
        {productosFiltrados.length === 0
            ? <p>No se encontraron productos que coincidan con la búsqueda.</p>
            : <ItemList productos={productosFiltrados} />}

        <nav className="d-flex flex-wrap justify-content-center align-items-center gap-2 mt-2" aria-label="Paginación de productos">
            {/* "Ver menos" solo aparece si hay más de una página cargada */}
            {productos.length > PRODUCTOS_POR_PAGINA && (
                <Button variant="secondary" onClick={verMenos}>Ver menos</Button>
            )}
            {hayMas ? (
                <Button variant="primary" onClick={obtenerMasProductos} disabled={cargandoMas}>
                    {cargandoMas
                        ? <><Spinner as="span" animation="border" size="sm" aria-hidden="true" /> Cargando...</>
                        : "Cargar más productos"}
                </Button>
            ) : (
                productos.length > PRODUCTOS_POR_PAGINA &&
                    <p className="text-muted m-0">No hay más productos para mostrar.</p>
            )}
        </nav>
    </>
}

export default ItemListContainer;
