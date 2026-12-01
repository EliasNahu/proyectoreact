import {FaShoppingCart} from 'react-icons/fa'
import {Link} from 'react-router-dom'
import { useContext } from 'react'
import { CartContext } from '../context/CartContext'

const CartWidget = () => {

    const { totalProducts } = useContext(CartContext);

    return (
        <Link to="/cart" className="cart-widget">
            <FaShoppingCart />
            <p className="notification cart-widget" >{totalProducts()}</p>
        </Link>
    )
}
export default CartWidget