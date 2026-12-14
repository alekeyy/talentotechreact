import "./styles/people.css"
import { Row, Col } from "react-bootstrap";
import People from "./People.jsx"

// Orden por jerarquía: dirección primero y el resto por nombre
const PRIORIDAD_ROL = { CEO: 0, CTO: 1 };
const ordenarPorJerarquia = (a, b) =>
    (PRIORIDAD_ROL[a.rol] ?? 2) - (PRIORIDAD_ROL[b.rol] ?? 2) || a.nombre.localeCompare(b.nombre);

// Grilla: 1 por fila en celulares, 2 en tablets y 4 en escritorio
const PeopleList = ({personas}) => {
    return (
        <Row className="g-3">
            {[...personas].sort(ordenarPorJerarquia).map(persona => (
                <Col key={persona.id} xs={12} sm={6} lg={3}>
                    <People {...persona} />
                </Col>
            ))}
        </Row>
    )
}

export default PeopleList
