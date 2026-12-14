import "./styles/items.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";

function ItemDetails({id, nombre, categoria, precio, stock, imagen}){
    const [contador, setContador] = useState(0);
    const [mensaje, setMensaje] = useState("");
    const [favorito, setFavorito] = useState(false);
    const { addToCart, isInCart, getCantidadActual } = useCart();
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
        setMensaje(`Agregaste ${contador} unidad(es) de ${nombre} al carrito`);
        setContador(0);
    }

    return <>
        <div className="product product-detail">
            <img className="img-thumbnail product-img" src={imagen} alt={nombre}></img>
            <div>
                <h3 className="product-title">{nombre} {favorito == false ? "☆" : "★"}</h3>
                <span className="tag tag-accent-2">{categoria}</span>
                <p className="product-text">Articulo a partir de ${precio}</p>
                <p className="product-text text-muted">Stock disponible: {stock}</p>
                <p className="product-text">Contador: {contador}</p>
                {isInCart(id) && (
                    <p className="product-text text-muted">
                        Ya tenés {cantidadActual} en el carrito · <Link to="/carrito">Ver carrito</Link>
                    </p>
                )}
                <p>{mensaje}</p>
                <div className="product-actions">
                    <button className="btn btn-secondary" onClick={() => aumentar()}>+</button>
                    <button className="btn btn-secondary" onClick={() => restar()}>-</button>
                    <button className="btn btn-primary" onClick={() => comprar()}>Agregar {contador} al carrito</button>
                    <button className="btn btn-ghost" onClick={() => addFavorito()}>{favorito == false ? "Añadir a" : "Quitar de"} favoritos</button>
                </div>
            </div>
        </div>
    </>
}

export default ItemDetails
