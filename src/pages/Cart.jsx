import "./styles/cart.css"
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useCart } from "../context/CartContext.jsx";
import { FaTrash, FaCheck } from "react-icons/fa";
import Seo from "../components/layout/Seo.jsx";

function Cart() {
    const { cart, clearCart, removeItem, getCartTotal } = useCart();

    const finalizarCompra = () => {
        toast.success("¡Gracias por tu compra!");
        clearCart();
    }

    // Carrito vacío: mensaje y botón para volver a comprar
    if (cart.length === 0) {
        return (
            <section>
                <Seo titulo="Carrito" />
                <h2>El carrito está vacío</h2>
                <p className="text-muted">Agregá productos para continuar la compra.</p>
                <Link to="/productos" className="btn btn-primary">Ver productos</Link>
            </section>
        );
    }

    return (
        <section>
            <Seo titulo="Carrito" />
            <h2>Carrito de compras</h2>
            <ul className="cart-list">
                {cart.map(item => (
                    <li key={item.id} className="cart-item">
                        <img className="cart-item-img" src={item.imagen} alt={item.nombre} loading="lazy" />
                        <div>
                            <h4>{item.nombre}</h4>
                            <p className="text-muted">Cantidad: {item.cantidad} · Precio unitario: ${item.precio}</p>
                        </div>
                        <p className="cart-item-subtotal">${Number(item.precio) * item.cantidad}</p>
                        <button className="btn btn-ghost" onClick={() => removeItem(item.id)} aria-label={`Eliminar ${item.nombre} del carrito`}><FaTrash aria-hidden="true" /> Eliminar</button>
                    </li>
                ))}
            </ul>
            <hr className="hr" />
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <div className="cart-actions">
                <button className="btn btn-secondary" onClick={clearCart}>Vaciar carrito</button>
                <Link to="/" className="btn btn-primary" onClick={finalizarCompra}><FaCheck aria-hidden="true" /> Finalizar compra</Link>
            </div>
        </section>
    );
}

export default Cart;
