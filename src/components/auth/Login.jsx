import "../form/styles/form.css"
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import Seo from "../layout/Seo.jsx";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Si llegamos desde una ruta protegida, volvemos ahí después del login
    const destino = location.state?.from ?? "/";

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(null);
        setEnviando(true);
        try {
            await login(email, password);
            navigate(destino, { replace: true });
        } catch (error) {
            console.error("Error en el login:", error.code);
            setError(error.code === "auth/invalid-credential"
                ? "Email o contraseña incorrectos."
                : "No se pudo iniciar sesión. Intentá de nuevo.");
        } finally {
            setEnviando(false);
        }
    };

    return (
        <section>
            <Seo titulo="Iniciar sesión" />
            <form className="form-card" onSubmit={handleLogin}>
                <h2>Iniciar sesión</h2>
                <div className="form-group">
                    <label htmlFor="email">Correo electrónico</label>
                    <input className="input" id="email" type="email" value={email}
                        onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Contraseña</label>
                    <input className="input" id="password" type="password" value={password}
                        onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                </div>
                {error && <p className="form-error">{error}</p>}
                <div className="form-actions">
                    <button className="btn btn-primary" type="submit" disabled={enviando}>
                        {enviando ? "Ingresando..." : "Ingresar"}
                    </button>
                </div>
                <p className="text-muted">¿No tenés una cuenta? <Link to="/registro">Registrate acá</Link></p>
            </form>
        </section>
    );
}

export default Login;
