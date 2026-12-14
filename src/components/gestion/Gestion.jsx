import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "../../firebase/config";
import FormContainer from "../form/FormContainer.jsx";
import { BotonEditar, BotonEliminar } from "./BotonesAccion.jsx";
import { ListaGestion, ProductoItem, ProductoInfo, AccionesItem } from "./ListaGestion.jsx";
import { FaEdit, FaTrash } from "react-icons/fa";
import Seo from "../layout/Seo.jsx";
import Cargando from "../ui/Cargando.jsx";
import MensajeError from "../ui/MensajeError.jsx";
import ConfirmModal from "../ui/ConfirmModal.jsx";

function Gestion() {
    const [productos, setProductos] = useState([]);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    // null = el formulario crea; un producto = el formulario edita ese producto
    const [productoAEditar, setProductoAEditar] = useState(null);
    // Producto que espera confirmación en el modal (null = modal cerrado)
    const [productoAEliminar, setProductoAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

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

    // Se ejecuta cuando el usuario confirma en el modal
    const confirmarEliminacion = async () => {
        const { id, nombre } = productoAEliminar;
        setEliminando(true);
        try {
            await deleteDoc(doc(db, "productos", id));
            if (productoAEditar?.id === id) setProductoAEditar(null);
            // Actualizamos el estado local para que la UI refleje el cambio al instante
            setProductos(prevProductos => prevProductos.filter(prod => prod.id !== id));
            toast.success(`"${nombre}" fue eliminado.`);
        } catch (error) {
            console.error("Error al eliminar:", error);
            toast.error("No se pudo eliminar el producto.");
        } finally {
            setEliminando(false);
            setProductoAEliminar(null);
        }
    };

    return (
        <section>
            <Seo titulo="Gestión de productos" />
            <h2>Gestión de productos</h2>
            <FormContainer
                productoAEditar={productoAEditar}
                onProductoGuardado={actualizarLista}
                onCancelarEdicion={cancelarEdicion}
            />

            <hr className="hr" />
            <h3>Lista de productos</h3>
            {cargando && <Cargando texto="Cargando productos..." alto="120px" />}
            {error && <MensajeError>{error}</MensajeError>}
            <ListaGestion>
                {productos.map((prod) => (
                    <ProductoItem key={prod.id} $activo={productoAEditar?.id === prod.id}>
                        <ProductoInfo>
                            <strong>{prod.nombre}</strong> · {prod.categoria} · ${prod.precio} · Stock: {prod.stock}
                        </ProductoInfo>
                        <AccionesItem>
                            <BotonEditar onClick={() => handleEditClick(prod)} aria-label={`Editar ${prod.nombre}`}>
                                <FaEdit aria-hidden="true" /> Editar
                            </BotonEditar>
                            <BotonEliminar onClick={() => setProductoAEliminar(prod)} aria-label={`Eliminar ${prod.nombre}`}>
                                <FaTrash aria-hidden="true" /> Eliminar
                            </BotonEliminar>
                        </AccionesItem>
                    </ProductoItem>
                ))}
            </ListaGestion>

            <ConfirmModal
                show={productoAEliminar !== null}
                titulo="Eliminar producto"
                mensaje={`¿Seguro que querés eliminar "${productoAEliminar?.nombre ?? ""}"? Esta acción no se puede deshacer.`}
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setProductoAEliminar(null)}
                procesando={eliminando}
            />
        </section>
    );
}

export default Gestion;
