import "./styles/gestion.css"
import "../form/styles/form.css"
import { useState, useEffect } from "react";
import { collection, getDocs, addDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase/config";
import { BotonEliminar } from "./BotonesAccion.jsx";
import { FaTrash, FaPlus } from "react-icons/fa";
import Seo from "../layout/Seo.jsx";

const estadoInicialCupon = { codigo: "", descuento: "" };

function GestionCupones() {
    const [cupones, setCupones] = useState([]);
    const [datosCupon, setDatosCupon] = useState(estadoInicialCupon);
    const [error, setError] = useState(null);
    const [cargando, setCargando] = useState(true);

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
            alert("Ingresá un código y un descuento entero entre 1 y 100.");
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
        } catch (error) {
            console.error("Error al crear el cupón:", error);
            alert("No se pudo crear el cupón.");
        }
    };

    // Delete: doc() arma la referencia y deleteDoc() la borra
    const handleDelete = async (id) => {
        const confirmacion = window.confirm("¿Está seguro de que desea eliminar este cupón?");
        if (!confirmacion) return;
        try {
            await deleteDoc(doc(db, "cupones", id));
            setCupones(cupones.filter(cupon => cupon.id !== id));
        } catch (error) {
            console.error("Error al eliminar el cupón:", error);
            alert("No se pudo eliminar el cupón.");
        }
    };

    return (
        <section className="gestion">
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
                    <button className="btn btn-primary" type="submit"><FaPlus /> Crear cupón</button>
                </div>
            </form>

            <hr className="hr" />
            <h3>Cupones vigentes</h3>
            {cargando && <p>Cargando cupones, por favor espere...</p>}
            {error && <p>Error: {error}</p>}
            {!cargando && !error && cupones.length === 0 && (
                <p className="text-muted">Todavía no hay cupones cargados.</p>
            )}
            <ul className="gestion-list">
                {cupones.map((cupon) => (
                    <li key={cupon.id} className="gestion-item">
                        <span><strong>{cupon.codigo}</strong> · {cupon.descuento}% de descuento</span>
                        <BotonEliminar onClick={() => handleDelete(cupon.id)} aria-label={`Eliminar cupón ${cupon.codigo}`}>
                            <FaTrash /> Eliminar
                        </BotonEliminar>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default GestionCupones;
