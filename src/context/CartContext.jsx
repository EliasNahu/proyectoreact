import {createContext , useState} from "react";

const CartContext = createContext();  

const CartProvider = ( {children} ) => {

    const [cart , setCart] = useState([]);

    const addProductInCart = (newProduct) => {
        setCart([...cart, newProduct]);
    };
    console.log('Carrito de compras:', cart);

    return (
        <CartContext.Provider value={{setCart, addProductInCart}}> 
            {children}
        </CartContext.Provider>
    )
}

export {CartContext, CartProvider};