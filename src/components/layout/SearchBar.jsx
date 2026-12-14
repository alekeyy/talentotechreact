import { useNavigate, useLocation } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { useSearch } from "../../context/SearchContext.jsx";

// Input controlado: cada tecla actualiza el término de búsqueda global
function SearchBar() {
    const { busqueda, setBusqueda } = useSearch();
    const navigate = useNavigate();
    const location = useLocation();

    const manejarCambio = (e) => {
        setBusqueda(e.target.value);
        // Si buscás desde otra página, te llevamos al listado para ver los resultados
        if (location.pathname !== "/productos") {
            navigate("/productos");
        }
    };

    return (
        <div className="site-header-search" role="search">
            <FaSearch className="site-header-search-icon" aria-hidden="true" />
            <input
                className="input"
                type="search"
                placeholder="Buscar productos..."
                aria-label="Buscar productos por nombre o categoría"
                value={busqueda}
                onChange={manejarCambio}
            />
        </div>
    );
}

export default SearchBar;
