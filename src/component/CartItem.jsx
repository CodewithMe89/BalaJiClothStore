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
    const discountPrice = Math.round(
        price - (price * discountPercentage) / 100
    );
    const quantity = Number(item?.quantity ?? 1);

    return (
        <article className="cart-card">
            <div className="cart-image">
                <img
                    src={product.imgURL}
                    alt={product.productName || 'Product'}
                    loading="lazy"
                />
            </div>

            <div className="cart-info">
                <h3>{product.productName || 'Product'}</h3>

                {product.brand && <p className="brand">{product.brand}</p>}

                <div className="rating">
                    ★ {Number(product.ratings ?? 0).toFixed(1)}
                </div>

                {item?.selectedSize && (
                    <p className="size">Size: {item.selectedSize}</p>
                )}

                <div className="price">
                    <span className="discount-price">₹{discountPrice}</span>
                    {discountPercentage > 0 && (
                        <>
                            <span className="mrp">₹{price}</span>
                            <span className="off">
                                {discountPercentage}% OFF
                            </span>
                        </>
                    )}
                </div>

                <div className="quantity" aria-label="Quantity selector">
                    <button
                        type="button"
                        onClick={onDecrease}
                        disabled={quantity <= 1}
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>
                    <span>{quantity}</span>
                    <button
                        type="button"
                        onClick={onIncrease}
                        aria-label="Increase quantity"
                    >
                        +
                    </button>
                </div>

                <div className="cart-actions">
                    <button type="button" onClick={onRemove}>
                        <FaTrash />
                        Remove
                    </button>
                    <button type="button">
                        <FaHeart />
                        Save
                    </button>
                </div>
            </div>
        </article>
    );
}

export default CartItem;