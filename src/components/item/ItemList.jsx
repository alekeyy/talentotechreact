import { Row, Col } from "react-bootstrap";
import Item from "./Item.jsx"

// Grilla responsiva: 1 columna en celulares, 2 en tablets y 3 en escritorio
const ItemList = ({productos}) => {
    return (
        <Row>
            {productos.map(producto => (
                <Col key={producto.id} xs={12} md={6} lg={4} className="mb-4">
                    <Item {...producto} />
                </Col>
            ))}
        </Row>
    )
}

export default ItemList
