import { FaTrash } from 'react-icons/fa';
import { FaHeart } from 'react-icons/fa6';
import '../Css/Cart.css';

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
    const product =
        typeof item?.productDetails === 'object' && item.productDetails !== null
            ? item.productDetails
            : {};

    const price = Number(product.price ?? 0);
    const discountPercentage = Number(product.discountPercentage ?? 0);
    const discountPrice = price - (price * discountPercentage) / 100;

    return (
        <div className="cart-card">
            <div className="cart-image">
                <img
                    src={product.imgURL}
                    alt={product.productName || 'Product'}
                />
            </div>

            <div className="cart-info">
                <h3>{product.productName || 'Product'}</h3>

                <p className="brand">{product.brand}</p>

                <div className="rating">⭐ {product.ratings ?? 0}</div>

                <p className="size">Size : {item.selectedSize}</p>

                <div className="price">
                    <span className="discount-price">
                        ₹{Math.round(discountPrice)}
                    </span>

                    <span className="mrp">₹{price}</span>

                    <span className="off">{discountPercentage}% OFF</span>
                </div>

                <div className="quantity">
                    <button onClick={onDecrease}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={onIncrease}>+</button>
                </div>

                <div className="cart-actions">
                    <button onClick={onRemove}>
                        <FaTrash />
                        Remove
                    </button>
                    <button>
                        <FaHeart />
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartItem;