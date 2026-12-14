import "./styles/items.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";
import { FaRegStar, FaStar } from "react-icons/fa";

function Item({id, nombre, categoria, precio, imagen}){
    const [favorito, setFavorito] = useState(false);

    const addFavorito = () => {
        setFavorito(!favorito)
    }

    return (
        <Card className="h-100 product-card">
            <Card.Img variant="top" src={imagen} alt={nombre} className="product-card-img" />
            <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2">
                    <Card.Title as="h3" className="product-title">{nombre}</Card.Title>
                    <button
                        className="product-fav"
                        onClick={addFavorito}
                        aria-label={favorito ? `Quitar ${nombre} de favoritos` : `Agregar ${nombre} a favoritos`}
                        aria-pressed={favorito}
                    >
                        {favorito ? <FaStar /> : <FaRegStar />}
                    </button>
                </div>
                {categoria && <span className="tag tag-accent-2 align-self-start mb-2">{categoria}</span>}
                <Card.Text className="product-text">Articulo a partir de ${precio}</Card.Text>
                <Button as={Link} to={`/producto/${id}`} variant="primary" className="mt-auto align-self-start">
                    Ver más
                </Button>
            </Card.Body>
        </Card>
    )
}

export default Item
