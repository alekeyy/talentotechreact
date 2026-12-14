import { Link } from "react-router-dom";
import Seo from "../components/layout/Seo.jsx";

function Home() {
    return (
        <section>
            <Seo />
            <h1>Bienvenido a GPU Seller</h1>
            <p className="text-muted">Encontrá la placa de video ideal para jugar, diseñar o trabajar.</p>
            <Link to="/productos" className="btn btn-primary">Ver productos</Link>
        </section>
    );
}

export default Home;
