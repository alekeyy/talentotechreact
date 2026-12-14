import "./styles/gestion.css"
import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormContainer from "../form/FormContainer.jsx";
import { BotonEditar, BotonEliminar } from "./BotonesAccion.jsx";
import { FaEdit, FaTrash } from "react-icons/fa";
import Seo from "../layout/Seo.jsx";

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    // null = el formulario crea; un producto = el formulario edita ese producto
    const [productoAEditar, setProductoAEditar] = useState(null);

    // Leemos los productos una sola vez al montar el componente.
    // (El material usa [productos] como dependencia: eso genera un bucle infinito)
    useEffect(() => {
        getDocs(collection(db, "productos"))
        .then((resp) => {
            setProductos(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        })
        .catch(() => {
            setError("No se pudieron cargar los productos");
        })
        .finally(() => {
            setCargando(false);
        });
    }, []);

    // El formulario nos avisa cuando guardó: si fue edición reemplazamos, si no agregamos
    const actualizarLista = (productoGuardado, fueEdicion) => {
        if (fueEdicion) {
            setProductos(prevProductos => prevProductos.map(prod =>
                prod.id === productoGuardado.id ? productoGuardado : prod
            ));
            setProductoAEditar(null);
        } else {
            setProductos(prevProductos => [...prevProductos, productoGuardado]);
        }
    };

    const handleEditClick = (producto) => {
        setProductoAEditar(producto);
        window.scrollTo({ top: 0, behavior: "smooth" }); // llevamos al usuario al formulario
    };

    const cancelarEdicion = () => {
        setProductoAEditar(null);
    };

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (!confirmacion) return;
        try {
            await deleteDoc(doc(db, "productos", id));
            if (productoAEditar?.id === id) setProductoAEditar(null);
            // Actualizamos el estado local para que la UI refleje el cambio al instante
            setProductos(productos.filter(prod => prod.id !== id));
            alert("Producto eliminado.");
        } catch (error) {
            console.error("Error al eliminar:", error);
            alert("No se pudo eliminar el producto.");
        }
    };

    return (
        <section className="gestion">
            <Seo titulo="Gestión de productos" />
            <h2>Gestión de productos</h2>
            <FormContainer
                productoAEditar={productoAEditar}
                onProductoGuardado={actualizarLista}
                onCancelarEdicion={cancelarEdicion}
            />

            <hr className="hr" />
            <h3>Lista de productos</h3>
            {cargando && <p>Cargando productos, por favor espere...</p>}
            {error && <p>Error: {error}</p>}
            <ul className="gestion-list">
                {productos.map((prod) => (
                    <li key={prod.id} className={`gestion-item ${productoAEditar?.id === prod.id ? "gestion-item-activo" : ""}`}>
                        <span>
                            <strong>{prod.nombre}</strong> · {prod.categoria} · ${prod.precio} · Stock: {prod.stock}
                        </span>
                        <div className="gestion-item-acciones">
                            <BotonEditar onClick={() => handleEditClick(prod)} aria-label={`Editar ${prod.nombre}`}>
                                <FaEdit /> Editar
                            </BotonEditar>
                            <BotonEliminar onClick={() => handleDelete(prod.id)} aria-label={`Eliminar ${prod.nombre}`}>
                                <FaTrash /> Eliminar
                            </BotonEliminar>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Gestion;
