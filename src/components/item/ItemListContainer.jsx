import ItemList from "./ItemList"
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useSearch } from "../../context/SearchContext.jsx";
import Seo from "../layout/Seo.jsx";


function ItemListContainer(){
        const [productos, setProductos] = useState([]);
        const [error, setError] = useState(null);
        const [cargando, setCargando] = useState(true);
        const { busqueda, setBusqueda } = useSearch();

        useEffect(() => {
            // collection() crea la referencia; getDocs() hace la petición
            const productosDB = collection(db, "productos");
            getDocs(productosDB)
            .then((resp) => {
                setProductos(
                    resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
                );
            })
            .catch(() => {
                setError('No se pudo cargar la información de los productos');
            })
            .finally(() => {
                setCargando(false);
            });
        }, []);

        // Filtramos ANTES de renderizar: por nombre o categoría, sin distinguir mayúsculas
        const termino = busqueda.trim().toLowerCase();
        const productosFiltrados = productos.filter(prod =>
            prod.nombre.toLowerCase().includes(termino) ||
            prod.categoria?.toLowerCase().includes(termino)
        );

        if (cargando) {return <p>Cargando productos, por favor espere...</p>;}

        if (error) { return <p>Error: {error}</p>; }

    return <>
        <Seo titulo="Productos" descripcion="Catálogo de placas de video: precios, stock y categorías." />
        <h2>Productos</h2>
        {termino && (
            <p className="text-muted">
                {productosFiltrados.length} resultado(s) para “{busqueda.trim()}” ·{" "}
                <button className="btn btn-ghost" onClick={() => setBusqueda("")}>Limpiar búsqueda</button>
            </p>
        )}
        {productosFiltrados.length === 0
            ? <p>No se encontraron productos que coincidan con la búsqueda.</p>
            : <ItemList productos={productosFiltrados} />}
    </>
}

export default ItemListContainer;
