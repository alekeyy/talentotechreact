import "./styles/items.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { FaPlus, FaMinus, FaCartPlus, FaStar, FaRegStar } from "react-icons/fa";

function ItemDetails({id, nombre, categoria, precio, stock, imagen}){
    const [contador, setContador] = useState(0);
    const [mensaje, setMensaje] = useState("");
    const [favorito, setFavorito] = useState(false);
    const { addToCart, isInCart, getCantidadActual } = useCarrito();
    // Lo que ya hay en el carrito vive en el contexto: no se pierde al navegar
    const cantidadActual = getCantidadActual(id);

    const aumentar = () => {
        // No se puede pedir más de lo que queda (contando lo que ya está en el carrito)
        if(contador + cantidadActual >= stock){
            setMensaje("No hay más stock disponible de este producto");
            return;
        }
        setContador(contador + 1);
        setMensaje("");
    }
    const restar = () => {
        if(contador < 1){
            setMensaje("No se puede pedir menos que cero productos");
        } else {
            setContador(contador - 1);
        }
    }
    const addFavorito = () => {
        setFavorito(!favorito)
    }
    const comprar = () => {
        if(contador < 1){
            setMensaje("Elegí al menos una unidad para agregar al carrito");
            return;
        }
        addToCart({id, nombre, categoria, precio, stock, imagen}, contador);
        setMensaje("");
        toast.success(`Agregaste ${contador} unidad(es) de ${nombre} al carrito`);
        setContador(0);
    }

    return <>
        <div className="product product-detail">
            <img className="img-thumbnail product-img" src={imagen} alt={nombre}></img>
            <div>
                <h3 className="product-title">{nombre} {favorito && <FaStar className="product-fav-icon" aria-label="Favorito" />}</h3>
                <span className="tag tag-accent-2">{categoria}</span>
                <p className="product-text">Articulo a partir de ${precio}</p>
                <p className="product-text text-muted">Stock disponible: {stock}</p>
                <p className="product-text" aria-live="polite">Contador: {contador}</p>
                {isInCart(id) && (
                    <p className="product-text text-muted">
                        Ya tenés {cantidadActual} en el carrito · <Link to="/carrito">Ver carrito</Link>
                    </p>
                )}
                {mensaje && <p className="product-aviso" role="alert">{mensaje}</p>}
                <div className="product-actions">
                    <button className="btn btn-secondary" onClick={() => aumentar()} aria-label="Sumar una unidad"><FaPlus aria-hidden="true" /></button>
                    <button className="btn btn-secondary" onClick={() => restar()} aria-label="Restar una unidad"><FaMinus aria-hidden="true" /></button>
                    <button className="btn btn-primary" onClick={() => comprar()}><FaCartPlus aria-hidden="true" /> Agregar {contador} al carrito</button>
                    <button className="btn btn-ghost" onClick={() => addFavorito()} aria-pressed={favorito}>
                        {favorito ? <FaStar aria-hidden="true" /> : <FaRegStar aria-hidden="true" />} {favorito == false ? "Añadir a" : "Quitar de"} favoritos
                    </button>
                </div>
            </div>
        </div>
    </>
}

export default ItemDetails
