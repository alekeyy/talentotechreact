import "./styles/gestion.css"
import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import FormContainer from "../form/FormContainer.jsx";

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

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

    // El formulario nos avisa cuando creó un producto y lo sumamos a la lista
    const agregarALista = (nuevoProducto) => {
        setProductos(prevProductos => [...prevProductos, nuevoProducto]);
    };

    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este producto?");
        if (!confirmacion) return;
        try {
            await deleteDoc(doc(db, "productos", id));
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
            <h2>Gestión de productos</h2>
            <FormContainer onProductoAgregado={agregarALista} />

            <hr className="hr" />
            <h3>Lista de productos</h3>
            {cargando && <p>Cargando productos, por favor espere...</p>}
            {error && <p>Error: {error}</p>}
            <ul className="gestion-list">
                {productos.map((prod) => (
                    <li key={prod.id} className="gestion-item">
                        <span>
                            <strong>{prod.nombre}</strong> · {prod.categoria} · ${prod.precio} · Stock: {prod.stock}
                        </span>
                        <button className="btn btn-ghost" onClick={() => handleDelete(prod.id)}>Eliminar</button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Gestion;
