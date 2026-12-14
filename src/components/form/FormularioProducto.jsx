import "./styles/form.css"

// Componente de presentación: solo dibuja el formulario.
// Los datos y las funciones llegan por props desde FormContainer.
// modoEdicion cambia los textos y muestra la imagen actual del producto.
function FormularioProducto({ datosForm, manejarCambio, manejarCambioImagen, manejarEnvio, enviando, modoEdicion, cancelarEdicion, inputImagenKey }) {
    return (
        <form className="form-card" onSubmit={manejarEnvio}>
            <h3>{modoEdicion ? 'Editar producto' : 'Agregar nuevo producto'}</h3>

            <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <input className="input" id="nombre" name="nombre" type="text"
                    value={datosForm.nombre} onChange={manejarCambio}
                    required maxLength={60} />
            </div>

            <div className="form-group">
                <label htmlFor="categoria">Categoría</label>
                <input className="input" id="categoria" name="categoria" type="text"
                    value={datosForm.categoria} onChange={manejarCambio}
                    required maxLength={30} />
            </div>

            <div className="form-row">
                <div className="form-group">
                    <label htmlFor="precio">Precio</label>
                    <input className="input" id="precio" name="precio" type="number"
                        value={datosForm.precio} onChange={manejarCambio}
                        required min={1} step="any" />
                </div>
                <div className="form-group">
                    <label htmlFor="stock">Stock</label>
                    <input className="input" id="stock" name="stock" type="number"
                        value={datosForm.stock} onChange={manejarCambio}
                        required min={0} step={1} />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="imagen">{modoEdicion ? 'Imagen (opcional: elegí una para reemplazarla)' : 'Imagen'}</label>
                <input className="input" id="imagen" name="imagen" type="file" accept="image/*"
                    key={inputImagenKey} onChange={manejarCambioImagen} required={!modoEdicion} />
                {modoEdicion && datosForm.imagen && (
                    <div className="form-preview">
                        <p className="text-muted">Imagen actual:</p>
                        <img src={datosForm.imagen} alt="Vista previa" />
                    </div>
                )}
            </div>

            <div className="form-actions">
                <button className="btn btn-primary" type="submit" disabled={enviando}>
                    {enviando ? 'Guardando...' : modoEdicion ? 'Actualizar producto' : 'Guardar producto'}
                </button>
                {modoEdicion && (
                    <button className="btn btn-secondary" type="button" onClick={cancelarEdicion}>
                        Cancelar edición
                    </button>
                )}
            </div>
        </form>
    );
}

export default FormularioProducto;
