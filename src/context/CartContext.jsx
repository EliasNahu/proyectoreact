import {createContext , useState} from "react";

const CartContext = createContext();  

const CartProvider = ( {children} ) => {
    const [cart , setCart] = useState([]);


    const addItem = (newProduct) => {
        if(isInCart(newProduct.id)){
            const cartUpdated = cart.map((product) => {
                if(product.id === newProduct.id){
                   return {...product, quantity: product.quantity + newProduct.quantity};
                }
                return product;
        });
            setCart(cartUpdated);
        } else {
            setCart([...cart, newProduct]);
        }
    };

    const isInCart = (productId) => {
        return cart.some((product) => product.id === productId);
    }


    const removeItem = (productId) => {
        const productFiltered = cart.filter((product) => product.id !== productId);
        setCart(productFiltered);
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

    console.log('Carrito de compras:', cart);

    return (
        <CartContext.Provider value={{ cart , addItem , removeItem, clear , isInCart , totalPrice , totalProducts }}> 
            {children}
        </CartContext.Provider>
    )
}

export {CartContext, CartProvider};