import {FaShoppingCart} from 'react-icons/fa'
import {Link} from 'react-router-dom'

const CartWidget = () => {

    return (
        <Link to="/cart" className="cart-widget">
            <FaShoppingCart />
            <p className="notification cart-widget" >{1}</p>
        </Link>
    )
}
export default CartWidget