import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { FaShoppingCart } from "react-icons/fa";

function CartWidget() {
    const { getCartQuantity } = useCarrito();
    const totalItems = getCartQuantity();

    return (
        <Link to="/carrito" className="site-nav-cart" aria-label={`Carrito: ${totalItems} productos`}>
            <FaShoppingCart aria-hidden="true" /> Carrito
            {totalItems > 0 && <span className="site-nav-cart-count">{totalItems}</span>}
        </Link>
    );
}

export default CartWidget;
