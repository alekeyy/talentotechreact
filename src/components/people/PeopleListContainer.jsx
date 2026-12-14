import PeopleList from "./PeopleList.jsx"
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";
import Cargando from "../ui/Cargando.jsx";
import MensajeError from "../ui/MensajeError.jsx";

function PeopleListContainer(){
        const [personas, setPersonas] = useState([]);
        const [error, setError] = useState(null);
        const [cargando, setCargando] = useState(true);

        useEffect(() => {
            const equipoDB = collection(db, "equipo");
            getDocs(equipoDB)
            .then((resp) => {
                setPersonas(
                    resp.docs.map((doc) => ({ ...doc.data(), id: doc.id }))
                );
            })
            .catch(() => {
                setError('No se pudo cargar la información del equipo');
            })
            .finally(() => {
                setCargando(false);
            });
        }, []);

        if (cargando) {return <Cargando texto="Cargando equipo..." alto="120px" />;}

        if (error) { return <MensajeError>{error}</MensajeError>; }

    return <PeopleList personas={personas} />
}

export default PeopleListContainer;
