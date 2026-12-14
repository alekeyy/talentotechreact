import styled from "styled-components";

// Lista del panel de gestión con estilos encapsulados (styled-components).
// Mobile-first: en el celular cada fila es una columna; desde 600px, info y botones en línea.
export const ListaGestion = styled.ul`
    display: flex;
    flex-direction: column;
    max-width: 760px;
    margin: 0;
    padding: 0;
    list-style: none;
`;

// $activo es una "transient prop": la usa el estilo pero no llega al <li> del DOM
export const ProductoItem = styled.li`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-2);
    padding: 12px 16px;
    border-bottom: 1px solid var(--color-divider);
    background-color: ${({ $activo }) => ($activo ? "var(--color-accent-100)" : "transparent")};
    transition: background-color 0.2s ease;

    &:hover {
        background-color: ${({ $activo }) =>
            $activo ? "var(--color-accent-100)" : "color-mix(in srgb, var(--color-text) 5%, transparent)"};
    }

    @media (min-width: 600px) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
    }
`;

export const ProductoInfo = styled.span`
    flex-grow: 1;
    font-size: 15px;
`;

export const AccionesItem = styled.div`
    display: flex;
    flex-shrink: 0;
    gap: var(--space-2);
`;
