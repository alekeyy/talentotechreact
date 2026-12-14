import "../form/styles/form.css"
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Seo from "../layout/Seo.jsx";

function Registro() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [emailEnUso, setEmailEnUso] = useState(false);
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setEmailEnUso(false);
        if (password.length < 6) {
            setError("La contraseña debe tener al menos 6 caracteres.");
            return;
        }
        setEnviando(true);
        try {
            // Firebase inicia la sesión automáticamente al crear el usuario
            await signup(email, password);
            navigate("/");
        } catch (error) {
            if (error.code === "auth/email-already-in-use") {
                // En vez de un window.confirm, ofrecemos el login dentro del formulario
                setEmailEnUso(true);
            } else {
                console.error("Error en el registro:", error.code);
                setError("Ocurrió un error al registrar el usuario. Verifique los datos e intente nuevamente.");
            }
        } finally {
            setEnviando(false);
        }
    };

    return (
        <section>
            <Seo titulo="Crear cuenta" />
            <form className="form-card" onSubmit={handleSubmit}>
                <h2>Crear una nueva cuenta</h2>
                <div className="form-group">
                    <label htmlFor="email">Correo electrónico</label>
                    <input className="input" id="email" type="email" value={email}
                        onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Contraseña</label>
                    <input className="input" id="password" type="password" value={password}
                        onChange={(e) => setPassword(e.target.value)} required minLength={6}
                        placeholder="Mínimo 6 caracteres" autoComplete="new-password" />
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
                {emailEnUso && (
                    <p className="form-error" role="alert">
                        Este correo electrónico ya está registrado. <Link to="/login">¿Querés iniciar sesión?</Link>
                    </p>
                )}
                <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={enviando}>
                        {enviando ? "Registrando..." : "Registrarse"}
                    </button>
                </div>
                <p className="text-muted">¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link></p>
            </form>
        </section>
    );
}

export default Registro;
