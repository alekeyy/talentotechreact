import "./styles/nav.css"
import { Link } from "react-router-dom";
import CartWidget from "../cart/CartWidget.jsx";

function Nav() {
    return (
        <nav className="site-nav">
            <ul className="site-nav-list">
                <li><Link to="/">Inicio</Link></li>
                <li><Link to="/productos">Productos</Link></li>
                <li><Link to="/alta">Gestión</Link></li>
                <li><Link to="/admin/cupones">Cupones</Link></li>
                <li><CartWidget /></li>
            </ul>
        </nav>
    );
}
export default Nav;
