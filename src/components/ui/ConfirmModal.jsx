import { Modal, Button } from "react-bootstrap";

// Modal de confirmación para acciones destructivas (reemplaza window.confirm)
function ConfirmModal({ show, titulo, mensaje, textoConfirmar = "Eliminar", onConfirmar, onCancelar, procesando = false }) {
    return (
        <Modal show={show} onHide={onCancelar} centered>
            <Modal.Header closeButton>
                <Modal.Title as="h4">{titulo}</Modal.Title>
            </Modal.Header>
            <Modal.Body>{mensaje}</Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onCancelar} disabled={procesando}>Cancelar</Button>
                <Button variant="primary" onClick={onConfirmar} disabled={procesando}>
                    {procesando ? "Eliminando..." : textoConfirmar}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default ConfirmModal;
