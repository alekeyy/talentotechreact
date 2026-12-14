import ItemDetails from "./ItemDetails"
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import Seo from "../layout/Seo.jsx";
import Cargando from "../ui/Cargando.jsx";
import MensajeError from "../ui/MensajeError.jsx";


function ItemDetailContainer(){
        const { id } = useParams();
        const [producto, setProducto] = useState(null);
        const [error, setError] = useState(null);
        const [cargando, setCargando] = useState(true);

        useEffect(() => {
            // doc() apunta a un único documento por su ID
            const docRef = doc(db, "productos", id);
            getDoc(docRef)
            .then((resp) => {
                if (!resp.exists()) {
                throw new Error('El producto no existe');
                }
                setProducto({ ...resp.data(), id: resp.id });
            })
            .catch((error) => {
                setError(error.message === 'El producto no existe'
                    ? error.message
                    : 'No se pudo cargar la información del producto');
            })
            .finally(() => {
                setCargando(false);
            });
        }, [id]);

        if (cargando) {return <Cargando texto="Cargando producto..." />;}

        if (error) {
            return <>
                <MensajeError>{error}</MensajeError>
                <Link to="/productos" className="btn btn-ghost">← Volver a productos</Link>
            </>;
        }

    return <>
        {/* Título y descripción dinámicos según el producto */}
        <Seo
            titulo={producto.nombre}
            descripcion={`${producto.nombre} (${producto.categoria}) a $${producto.precio}. Detalles, stock y precio en GPU Seller.`}
        />
        <Link to="/productos" className="btn btn-ghost">← Volver a productos</Link>
        <ItemDetails {...producto} />
    </>
}

export default ItemDetailContainer;
