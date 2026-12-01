import { createContext, useState } from "react";

const CartContext = createContext();

const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const isInCart = (productId) => {
        return cart.some((product) => product.id === productId);
    }

    const addItem = (item, quantity) => {
        if (isInCart(item.id)) {
            const cartUpdated = cart.map((product) => {
                if (product.id === item.id) {
                    return {
                        ...product,
                        quantity: Math.min(product.quantity + quantity, product.stock)
                    };
                }
                return product;
            });
            setCart(cartUpdated);
        } else {
            setCart([...cart, { ...item, quantity }]);
        }
    };

    const removeItem = (productId) => {
        setCart(cart.filter((product) => product.id !== productId));
    }

    const clear = () => {
        setCart([]);
    }

    const totalPrice = () => {
        return cart.reduce((acc, product) => acc + product.price * product.quantity, 0);
    }

    const totalProducts = () => {
        return cart.reduce((acc, product) => acc + product.quantity, 0);
    }

    return (
        <CartContext.Provider value={{ cart, addItem, removeItem, clear, isInCart, totalPrice, totalProducts }}>
            {children}
        </CartContext.Provider>
    )
}
// eslint-disable-next-line react-refresh/only-export-components
export { CartContext, CartProvider };