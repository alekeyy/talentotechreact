import "./styles/items.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { FaRegStar, FaStar, FaCartPlus } from "react-icons/fa";
import { toast } from "react-toastify";
import { useCarrito } from "../../context/CarritoContext.jsx";

function Item({id, nombre, categoria, precio, stock, imagen}){
    const [favorito, setFavorito] = useState(false);
    const { addToCart, getCantidadActual } = useCarrito();
    // Sin stock restante (contando lo que ya está en el carrito) no se puede agregar
    const sinStock = getCantidadActual(id) >= stock;

    const addFavorito = () => {
        setFavorito(!favorito)
    }

    // Agregado rápido desde el catálogo: suma de a una unidad
    const agregarAlCarrito = () => {
        addToCart({id, nombre, categoria, precio, stock, imagen}, 1);
        toast.success(`Agregaste ${nombre} al carrito`);
    }

    return (
        <Card className="h-100 product-card">
            {/* loading="lazy": la imagen se descarga recién cuando está por verse */}
            <Card.Img variant="top" src={imagen} alt={nombre} className="product-card-img" loading="lazy" decoding="async" />
            <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2">
                    <Card.Title as="h3" className="product-title">{nombre}</Card.Title>
                    <button
                        className="product-fav"
                        onClick={addFavorito}
                        aria-label={favorito ? `Quitar ${nombre} de favoritos` : `Agregar ${nombre} a favoritos`}
                        aria-pressed={favorito}
                    >
                        {favorito ? <FaStar aria-hidden="true" /> : <FaRegStar aria-hidden="true" />}
                    </button>
                </div>
                {categoria && <span className="tag tag-accent-2 align-self-start mb-2">{categoria}</span>}
                <Card.Text className="product-text">Articulo a partir de ${precio}</Card.Text>
                <div className="mt-auto d-flex flex-wrap gap-2">
                    <Button as={Link} to={`/producto/${id}`} variant="secondary">
                        Ver más
                    </Button>
                    <Button variant="primary" onClick={agregarAlCarrito} disabled={sinStock}
                        aria-label={sinStock ? `${nombre} sin stock disponible` : `Agregar ${nombre} al carrito`}>
                        <FaCartPlus aria-hidden="true" /> {sinStock ? "Sin stock" : "Agregar"}
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default Item
