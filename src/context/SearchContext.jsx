import { createContext, useState, useContext } from "react";

// Búsqueda global: el header escribe el término y el listado de productos lo usa
const SearchContext = createContext();

export function SearchProvider({ children }) {
    const [busqueda, setBusqueda] = useState("");

    return (
        <SearchContext.Provider value={{ busqueda, setBusqueda }}>
            {children}
        </SearchContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSearch() {
    const context = useContext(SearchContext);
    if (!context) {
        throw new Error("useSearch debe ser usado dentro de un SearchProvider");
    }
    return context;
}
