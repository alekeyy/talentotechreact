import PeopleList from "./PeopleList.jsx"
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";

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

        if (cargando) {return <p>Cargando equipo, por favor espere...</p>;}

        if (error) { return <p>Error: {error}</p>; }

    return <PeopleList personas={personas} />
}

export default PeopleListContainer;
