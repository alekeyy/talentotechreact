import { useState, useEffect } from 'react'
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore'
import { toast } from 'react-toastify'
import { db } from '../../firebase/config'
import FormularioProducto from './FormularioProducto.jsx'

const estadoInicialForm = { nombre: '', categoria: '', precio: '', stock: '', imagen: '' };

// Sube la imagen a ImgBB y devuelve su URL pública
const subirImagen = async (archivo) => {
    const apiKey = import.meta.env.VITE_IMGBB_API_KEY;
    if (!apiKey) {
        throw new Error('Falta configurar VITE_IMGBB_API_KEY en el archivo .env');
    }
    const formData = new FormData();
    formData.append('image', archivo);

    const respuesta = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
        method: 'POST',
        body: formData,
    });
    const imgbbData = await respuesta.json();
    if (!imgbbData.success) {
        throw new Error('La subida de la imagen a ImgBB falló');
    }
    return imgbbData.data.url;
};

// Validación manual: devuelve un mensaje de error, o null si todo está bien
const validarProducto = (datos, hayImagen) => {
    if (datos.nombre.trim() === '') return 'El nombre no puede estar vacío.';
    if (datos.categoria.trim() === '') return 'La categoría no puede estar vacía.';
    const precio = Number(datos.precio);
    if (datos.precio === '' || isNaN(precio) || precio <= 0) return 'El precio debe ser un número mayor a cero.';
    const stock = Number(datos.stock);
    if (datos.stock === '' || !Number.isInteger(stock) || stock < 0) return 'El stock debe ser un número entero, cero o mayor.';
    if (!hayImagen) return 'Elegí una imagen para el producto.';
    return null;
};

// productoAEditar: null para crear, o el producto que se está editando
function FormContainer({ productoAEditar, onProductoGuardado, onCancelarEdicion }) {
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [imagenFile, setImagenFile] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [inputImagenKey, setInputImagenKey] = useState(0);

    // Cada vez que cambia productoAEditar, poblamos (o limpiamos) el formulario
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- patrón pedido en la clase 11
        setDatosForm(productoAEditar ?? estadoInicialForm);
        setImagenFile(null);
        setInputImagenKey(k => k + 1); // vacía el input de archivo
    }, [productoAEditar]);

    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({ ...datosForm, [name]: value });
    };

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();

        const errorValidacion = validarProducto(datosForm, imagenFile || datosForm.imagen);
        if (errorValidacion) {
            toast.warn(errorValidacion);
            return; // Detiene el envío: no se contacta a Firebase
        }

        setEnviando(true);
        try {
            // Si no se eligió una imagen nueva, mantenemos la actual
            const urlImagen = imagenFile ? await subirImagen(imagenFile) : datosForm.imagen;

            // eslint-disable-next-line no-unused-vars -- sacamos el id: no se guarda como campo
            const { id, ...datos } = datosForm;
            const productoFinal = {
                ...datos,
                nombre: datos.nombre.trim(),
                categoria: datos.categoria.trim(),
                precio: Number(datos.precio),
                stock: Number(datos.stock),
                imagen: urlImagen,
            };

            if (productoAEditar) {
                // Update: referencia al documento existente + updateDoc
                await updateDoc(doc(db, 'productos', productoAEditar.id), productoFinal);
                onProductoGuardado({ ...productoFinal, id: productoAEditar.id }, true);
                toast.success('Producto actualizado con éxito.');
            } else {
                // Create: addDoc genera un ID automático
                const docRef = await addDoc(collection(db, 'productos'), productoFinal);
                onProductoGuardado({ ...productoFinal, id: docRef.id }, false);
                setDatosForm(estadoInicialForm);
                setImagenFile(null);
                setInputImagenKey(k => k + 1);
                toast.success('Producto guardado con éxito.');
            }
        } catch (error) {
            console.error('Error en el proceso de envío:', error);
            toast.error(`No se pudo guardar el producto: ${error.message}`);
        } finally {
            setEnviando(false);
        }
    };

    return (
        <FormularioProducto
            datosForm={datosForm}
            manejarCambio={manejarCambio}
            manejarCambioImagen={manejarCambioImagen}
            manejarEnvio={manejarEnvio}
            enviando={enviando}
            modoEdicion={!!productoAEditar}
            cancelarEdicion={onCancelarEdicion}
            inputImagenKey={inputImagenKey}
        />
    );
}

export default FormContainer
