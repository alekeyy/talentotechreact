import { Alert } from "react-bootstrap";
import { FaExclamationTriangle } from "react-icons/fa";

// Mensaje de error visible (y anunciado por lectores de pantalla con role="alert")
function MensajeError({ children }) {
    return (
        <Alert variant="danger" className="d-flex align-items-center gap-2" role="alert">
            <FaExclamationTriangle aria-hidden="true" /> {children}
        </Alert>
    );
}

export default MensajeError;
