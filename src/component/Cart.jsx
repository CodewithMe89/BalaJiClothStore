import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import {
    removeItem,
    increaseCartQuantity,
    decreaseCartQuantity,
} from './slice/CartSlice';
import CartItem from './CartItem';
import PriceSummary from './PriceSummary';
import { API_URL } from '../constant.js';
import '../Css/Cart.css';

const Cart = () => {
    const cartItems = useSelector((state) => state.cart);
    const dispatch = useDispatch();

    const updateQuantity = async (_id, action) => {
        try {
            const response = await fetch(`${API_URL}/cart/${_id}`, {
                method: 'PUT',
                credentials: 'include',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action }),
            });
            if (!response.ok) {
                throw new Error(`Failed to ${action} quantity`);
            }
            if (action === 'increment') {
                dispatch(increaseCartQuantity(_id));
            } else {
                dispatch(decreaseCartQuantity(_id));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleRemove = async (_id) => {
        try {
            const response = await fetch(`${API_URL}/cart/${_id}`, {
                method: 'DELETE',
                credentials: 'include',
            });
            if (!response.ok) {
                throw new Error('Failed to delete cart item');
            }
            dispatch(removeItem(_id));
        } catch (err) {
            console.error(err);
        }
    };

    const totalPrice = cartItems.reduce((total, item) => {
        const price = Number(item?.productDetails?.price ?? 0);
        return total + price * (item?.quantity ?? 1);
    }, 0);

    const totalDiscount = cartItems.reduce((total, item) => {
        const price = Number(item?.productDetails?.price ?? 0);
        const discountPct = Number(
            item?.productDetails?.discountPercentage ?? 0
        );
        const discount = (price * discountPct) / 100;
        return total + discount * (item?.quantity ?? 1);
    }, 0);

    const finalPrice = totalPrice - totalDiscount;

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
        return (
            <section className="empty-cart">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
                    alt="Empty Cart"
                />
                <h2>Your Cart is Empty</h2>
                <p>Looks like you haven't added anything yet.</p>
                <Link to="/products" className="empty-cart-btn">
                    Browse Products
                </Link>
            </section>
        );
    }

    return (
        <section className="cart-page">
            <div className="cart-left">
                <div className="cart-heading">
                    <h2>Shopping Cart</h2>
                    <span>
                        {cartItems.length}{' '}
                        {cartItems.length === 1 ? 'Item' : 'Items'}
                    </span>
                </div>
                {cartItems.map((item) => (
                    <CartItem
                        key={item._id}
                        item={item}
                        onIncrease={() => updateQuantity(item._id, 'increment')}
                        onDecrease={() => updateQuantity(item._id, 'decrement')}
                        onRemove={() => handleRemove(item._id)}
                    />
                ))}
            </div>
            <div className="cart-right">
                <PriceSummary
                    totalPrice={Math.round(totalPrice)}
                    totalDiscount={Math.round(totalDiscount)}
                    finalPrice={Math.round(finalPrice)}
                    totalItems={cartItems.length}
                />
            </div>
        </section>
    );
};

export default Cart;