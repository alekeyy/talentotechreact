import "../form/styles/form.css"
import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { db } from "../../firebase/config";
import { BotonEliminar } from "./BotonesAccion.jsx";
import { FaTrash, FaPlus } from "react-icons/fa";
import { ListaGestion, ProductoItem, ProductoInfo } from "./ListaGestion.jsx";
import Seo from "../layout/Seo.jsx";
import Cargando from "../ui/Cargando.jsx";
import MensajeError from "../ui/MensajeError.jsx";
import ConfirmModal from "../ui/ConfirmModal.jsx";

const estadoInicialCupon = { codigo: "", descuento: "" };

function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [datosCupon, setDatosCupon] = useState(estadoInicialCupon);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [cuponAEliminar, setCuponAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

    useEffect(() => {
        getDocs(collection(db, "cupones"))
        .then((resp) => {
            setCupones(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        })
        .catch(() => {
            setError("No se pudieron cargar los cupones");
        })
        .finally(() => {
            setCargando(false);
        });
    }, []);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosCupon({ ...datosCupon, [name]: value });
    };

    // Create: addDoc agrega el cupón a la colección "cupones"
    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        const descuento = Number(datosCupon.descuento);
        if (datosCupon.codigo.trim() === "" || !Number.isInteger(descuento) || descuento < 1 || descuento > 100) {
            toast.warn("Ingresá un código y un descuento entero entre 1 y 100.");
            return;
        }
        const nuevoCupon = {
            codigo: datosCupon.codigo.trim().toUpperCase(),
            descuento: Number(datosCupon.descuento),
        };
        try {
            const docRef = await addDoc(collection(db, "cupones"), nuevoCupon);
            setCupones([...cupones, { ...nuevoCupon, id: docRef.id }]);
            setDatosCupon(estadoInicialCupon);
            toast.success(`Cupón ${nuevoCupon.codigo} creado.`);
        } catch (error) {
            console.error("Error al crear el cupón:", error);
            toast.error("No se pudo crear el cupón.");
        }
    };

    // Delete (tras confirmar en el modal): doc() arma la referencia y deleteDoc() la borra
    const confirmarEliminacion = async () => {
        const { id, codigo } = cuponAEliminar;
        setEliminando(true);
        try {
            await deleteDoc(doc(db, "cupones", id));
            setCupones(prevCupones => prevCupones.filter(cupon => cupon.id !== id));
            toast.success(`Cupón ${codigo} eliminado.`);
        } catch (error) {
            console.error("Error al eliminar el cupón:", error);
            toast.error("No se pudo eliminar el cupón.");
        } finally {
            setEliminando(false);
            setCuponAEliminar(null);
        }
    };

    return (
        <section>
            <Seo titulo="Cupones" />
            <h2>Cupones de descuento</h2>

            <form className="form-card" onSubmit={manejarEnvio}>
                <h3>Nuevo cupón</h3>
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="codigo">Código</label>
                        <input className="input" id="codigo" name="codigo" type="text"
                            value={datosCupon.codigo} onChange={manejarCambio} required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="descuento">Descuento (%)</label>
                        <input className="input" id="descuento" name="descuento" type="number"
                            value={datosCupon.descuento} onChange={manejarCambio}
                            required min={1} max={100} step={1} />
                    </div>
                </div>
                <div className="form-actions">
                    <button className="btn btn-primary" type="submit"><FaPlus aria-hidden="true" /> Crear cupón</button>
                </div>
            </form>

            <hr className="hr" />
            <h3>Cupones vigentes</h3>
            {cargando && <Cargando texto="Cargando cupones..." alto="120px" />}
            {error && <MensajeError>{error}</MensajeError>}
            {!cargando && !error && cupones.length === 0 && (
                <p className="text-muted">Todavía no hay cupones cargados.</p>
            )}
            <ListaGestion>
                {cupones.map((cupon) => (
                    <ProductoItem key={cupon.id}>
                        <ProductoInfo><strong>{cupon.codigo}</strong> · {cupon.descuento}% de descuento</ProductoInfo>
                        <BotonEliminar onClick={() => setCuponAEliminar(cupon)} aria-label={`Eliminar cupón ${cupon.codigo}`}>
                            <FaTrash aria-hidden="true" /> Eliminar
                        </BotonEliminar>
                    </ProductoItem>
                ))}
            </ListaGestion>

            <ConfirmModal
                show={cuponAEliminar !== null}
                titulo="Eliminar cupón"
                mensaje={`¿Seguro que querés eliminar el cupón ${cuponAEliminar?.codigo ?? ""}? Esta acción no se puede deshacer.`}
                onConfirmar={confirmarEliminacion}
                onCancelar={() => setCuponAEliminar(null)}
                procesando={eliminando}
            />
        </section>
    );
}

export default GestionCupones;
