import { useState, useContext, createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

// Hook personalizado: evita escribir useContext(CartContext) en cada componente
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe ser usado dentro de un CartProvider");
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    // Si el producto ya está en el carrito suma la cantidad, si no lo agrega
    const addToCart = (producto, cantidad) => {
        const itemEnCarrito = cart.find(item => item.id === producto.id);
        if (itemEnCarrito) {
            setCart(cart.map(item =>
                item.id === producto.id
                    ? { ...item, cantidad: item.cantidad + cantidad }
                    : item
            ));
        } else {
            setCart(prevCart => [...prevCart, { ...producto, cantidad }]);
        }
    };

    const clearCart = () => {
        setCart([]);
    };

    // Total de unidades, para el contador del Nav
    const getCartQuantity = () => {
        return cart.reduce((acc, item) => acc + item.cantidad, 0);
    };

    const getCartTotal = () => {
        return cart.reduce((acc, item) => acc + Number(item.precio) * item.cantidad, 0);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, clearCart, getCartQuantity, getCartTotal }}>
            {children}
        </CartContext.Provider>
    );
};
