import { Link } from "react-router-dom";
import Seo from "../components/layout/Seo.jsx";
import PeopleListContainer from "../components/people/PeopleListContainer.jsx";

function Home() {
    return (
        <>
            <section>
                <Seo />
                <h1>Bienvenido a GPU Seller</h1>
                <p className="text-muted">Encontrá la placa de video ideal para jugar, diseñar o trabajar.</p>
                <Link to="/productos" className="btn btn-primary">Ver productos</Link>
            </section>

            {/* El equipo vive en la portada: antes estaba en el footer y se consultaba en cada página */}
            <section className="equipo" aria-labelledby="titulo-equipo">
                <h2 id="titulo-equipo">Nuestro equipo</h2>
                <p className="text-muted equipo-intro">Las personas detrás de GPU Seller, listas para ayudarte a elegir.</p>
                <PeopleListContainer />
            </section>
        </>
    );
}

export default Home;
