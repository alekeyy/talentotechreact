import { Spinner } from "react-bootstrap";

// Indicador de carga: reemplaza los textos "Cargando..." por un Spinner
function Cargando({ texto = "Cargando...", alto = "40vh" }) {
    return (
        <div className="d-flex flex-column justify-content-center align-items-center gap-2" style={{ minHeight: alto }}>
            <Spinner animation="border" role="status" className="text-primary">
                <span className="visually-hidden">{texto}</span>
            </Spinner>
            <span className="text-muted small" aria-hidden="true">{texto}</span>
        </div>
    );
}

export default Cargando;
