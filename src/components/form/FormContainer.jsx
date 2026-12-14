import { useState } from 'react'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import FormularioProducto from './FormularioProducto.jsx'

const estadoInicialForm = { nombre: '', categoria: '', precio: '', stock: '' };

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

function FormContainer({ onProductoAgregado }) {
    const [datosForm, setDatosForm] = useState(estadoInicialForm);
    const [imagenFile, setImagenFile] = useState(null);
    const [enviando, setEnviando] = useState(false);

    // Un solo manejador para todos los inputs de texto: usa el atributo name
    const manejarCambio = (evento) => {
        const { name, value } = evento.target;
        setDatosForm({ ...datosForm, [name]: value });
    };

    const manejarCambioImagen = (evento) => {
        setImagenFile(evento.target.files[0]);
    };

    const manejarEnvio = async (evento) => {
        evento.preventDefault();
        const formulario = evento.target;
        setEnviando(true);
        try {
            const urlImagen = await subirImagen(imagenFile);
            const productoCompleto = {
                ...datosForm,
                precio: Number(datosForm.precio),
                stock: Number(datosForm.stock),
                imagen: urlImagen,
            };

            // addDoc crea el documento con un ID automático y nos devuelve su referencia
            const docRef = await addDoc(collection(db, 'productos'), productoCompleto);
            onProductoAgregado({ ...productoCompleto, id: docRef.id });

            // Reseteamos el formulario solo si todo salió bien
            setDatosForm(estadoInicialForm);
            setImagenFile(null);
            formulario.reset();
            alert('Producto guardado con éxito.');
        } catch (error) {
            console.error('Error en el proceso de envío:', error);
            alert(`No se pudo guardar el producto: ${error.message}`);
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
        />
    );
}

export default FormContainer
