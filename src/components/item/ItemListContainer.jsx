import ItemList from "./ItemList"
import { useState, useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase/config";


function ItemListContainer(){
        const [productos, setProductos] = useState([]);
        const [error, setError] = useState(null);
        const [cargando, setCargando] = useState(true);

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

        if (cargando) {return <p>Cargando productos, por favor espere...</p>;}

        if (error) { return <p>Error: {error}</p>; }

    return <>
        <h2>Productos</h2>
        <ItemList productos={productos} />
    </>
}

export default ItemListContainer;
