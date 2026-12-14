import "./styles/form.css"

// Componente de presentación: solo dibuja el formulario.
// Los datos y las funciones llegan por props desde FormContainer.
function FormularioProducto({ datosForm, manejarCambio, manejarCambioImagen, manejarEnvio, enviando }) {
    return (
        <form className="form-card" onSubmit={manejarEnvio}>
            <h3>Agregar nuevo producto</h3>

            <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input className="input" id="nombre" name="nombre" type="text"
                    value={datosForm.nombre} onChange={manejarCambio} required />
            </div>

            <div className="form-group">
                <label htmlFor="categoria">Categoría</label>
                <input className="input" id="categoria" name="categoria" type="text"
                    value={datosForm.categoria} onChange={manejarCambio} required />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="precio">Precio</label>
                    <input className="input" id="precio" name="precio" type="number"
                        value={datosForm.precio} onChange={manejarCambio} required />
                </div>
                <div className="form-group">
                    <label htmlFor="stock">Stock</label>
                    <input className="input" id="stock" name="stock" type="number"
                        value={datosForm.stock} onChange={manejarCambio} required />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="imagen">Imagen</label>
                <input className="input" id="imagen" name="imagen" type="file" accept="image/*"
                    onChange={manejarCambioImagen} required />
            </div>

            <button className="btn btn-primary" type="submit" disabled={enviando}>
                {enviando ? "Guardando..." : "Guardar producto"}
            </button>
        </form>
    );
}

export default FormularioProducto;
