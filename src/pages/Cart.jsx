import "./styles/cart.css"
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

function Cart() {
    const { cart, clearCart, getCartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <section>
                <h2>Carrito de compras</h2>
                <p className="text-muted">Tu carrito está vacío.</p>
                <Link to="/productos" className="btn btn-primary">Ir a productos</Link>
            </section>
        );
    }

    return (
        <section>
            <h2>Carrito de compras</h2>
            <ul className="cart-list">
                {cart.map(item => (
                    <li key={item.id} className="cart-item">
                        <img className="cart-item-img" src={item.imagen} alt={item.nombre} />
                        <div>
                            <h4>{item.nombre}</h4>
                            <p className="text-muted">Cantidad: {item.cantidad} · Precio unitario: ${item.precio}</p>
                        </div>
                        <p className="cart-item-subtotal">${Number(item.precio) * item.cantidad}</p>
                    </li>
                ))}
            </ul>
            <hr className="hr" />
            <h3>Total a pagar: ${getCartTotal()}</h3>
            <button className="btn btn-secondary" onClick={clearCart}>Vaciar carrito</button>
        </section>
    );
}

export default Cart;
