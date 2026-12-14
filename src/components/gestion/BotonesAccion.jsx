import styled from "styled-components";

// Botón base con estilos encapsulados: solo afectan a este componente
export const BotonAccion = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 12px;
    white-space: nowrap;
    border: 1px solid var(--color-divider);
    border-radius: 999px;
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: 13px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-sm);
    }

    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
        transform: none;
    }
`;

// Variantes: heredan del botón base y cambian solo los colores (principio DRY)
export const BotonEditar = styled(BotonAccion)`
    border-color: var(--color-accent-2);
    color: var(--color-accent-2-700);

    &:hover {
        background-color: var(--color-accent-2);
        color: var(--color-bg);
    }
`;

export const BotonEliminar = styled(BotonAccion)`
    border-color: var(--color-accent);
    color: var(--color-accent-700);

    &:hover {
        background-color: var(--color-accent);
        color: var(--color-bg);
    }
`;
