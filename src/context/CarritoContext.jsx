import { useState, useContext, createContext } from "react";

// Estado global del carrito (Context API)
// eslint-disable-next-line react-refresh/only-export-components
export const CarritoContext = createContext();

// Hook personalizado: evita escribir useContext(CarritoContext) en cada componente
// eslint-disable-next-line react-refresh/only-export-components
export const useCarrito = () => {
    const context = useContext(CarritoContext);
    if (!context) {
        throw new Error("useCarrito debe ser usado dentro de un CarritoProvider");
    }
    return context;
};

export const CarritoProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Si el producto ya está en el carrito suma la cantidad, si no lo agrega.
    // Usamos la forma funcional de setCart para trabajar siempre con el estado más reciente.
    const addToCart = (producto, cantidad) => {
        setCart(prevCart => {
            const itemEnCarrito = prevCart.find(item => item.id === producto.id);
            if (itemEnCarrito) {
                return prevCart.map(item =>
                    item.id === producto.id
                        ? { ...item, cantidad: item.cantidad + cantidad }
                        : item
                );
            }
            return [...prevCart, { ...producto, cantidad }];
        });
    };

    // Suma una unidad, sin pasarse del stock disponible
    const incrementarCantidad = (productId) => {
        setCart(prevCart => prevCart.map(item =>
            item.id === productId && item.cantidad < item.stock
                ? { ...item, cantidad: item.cantidad + 1 }
                : item
        ));
    };

    // Resta una unidad; el mínimo es 1 (para sacarlo del todo está "Eliminar")
    const decrementarCantidad = (productId) => {
        setCart(prevCart => prevCart.map(item =>
            item.id === productId && item.cantidad > 1
                ? { ...item, cantidad: item.cantidad - 1 }
                : item
        ));
    };

    const clearCart = () => {
        setCart([]);
    };

    // Elimina un producto puntual del carrito
    const removeItem = (productId) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    // true si el producto ya está en el carrito
    const isInCart = (productId) => {
        return cart.some(item => item.id === productId);
    };

    // Cuántas unidades de un producto hay en el carrito (0 si no está)
    const getCantidadActual = (productId) => {
        const item = cart.find(item => item.id === productId);
        return item ? item.cantidad : 0;
    };

    // Total de unidades, para el contador del Nav
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.cantidad, 0);
    };

    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + Number(item.precio) * item.cantidad, 0);
    };

    return (
        <CarritoContext.Provider
            value={{
                cart,
                addToCart,
                incrementarCantidad,
                decrementarCantidad,
                removeItem,
                isInCart,
                getCantidadActual,
                clearCart,
                getCartQuantity,
                getCartTotal
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
};
