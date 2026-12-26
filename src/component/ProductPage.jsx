import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addItem } from "./slice/CartSlice";
import {
    FaArrowLeft,
    FaTag,
    FaTruck,
    FaUndoAlt,
    FaCreditCard,
    FaStar,
    FaCheck,
} from "react-icons/fa";
import ProductPageShimmer from "./ProductPageShimmer";
import { API_URL } from "../constant.js";
import "../Css/ProductPage.css";

function ProductPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const products = useSelector((state) => state.product);
    const { productName } = useParams();

    const [selectedSize, setSelectedSize] = useState("");
    const [addingToCart, setAddingToCart] = useState(false);
    const [cartError, setCartError] = useState("");
    const [showSuccess, setShowSuccess] = useState(false);

    if (!Array.isArray(products) || products.length === 0) {
        return <ProductPageShimmer />;
    }

    const decodedName = decodeURIComponent(productName || "");
    const product = products.find((item) => item.productName === decodedName);

    if (!product) {
        return (
            <div className="product-not-found">
                <h2>Product Not Found</h2>
                <button
                    type="button"
                    onClick={() => navigate("/products")}
                    className="back-btn"
                >
                    <FaArrowLeft /> Back to Products
                </button>
            </div>
        );
    }

    const price = Number(product.price) || 0;
    const discountPercentage = Number(product.discountPercentage) || 0;
    const discountedPrice = Math.round(
        price - (price * discountPercentage) / 100
    );

    const sizes = Array.isArray(product.sizes) ? product.sizes : [];
    const features = Array.isArray(product.features) ? product.features : [];
    const details = Array.isArray(product.details) ? product.details : [];
    const reviews = Array.isArray(product.reviews) ? product.reviews : [];

    const handleCartSubmit = async () => {
        if (!selectedSize || addingToCart) return;

        setAddingToCart(true);
        setCartError("");

        const payload = {
            selectedSize,
            productDetails: product._id,
            quantity: 1,
        };

        try {
            const response = await fetch(`${API_URL}/cart`, {
                method: "POST",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (response.status === 401) {
                setCartError("Please sign in to add items to your cart.");
                return;
            }

            if (!response.ok) {
                throw new Error("Failed to update cart");
            }

            const result = await response.json();
            if (result?.newCartItem) {
                dispatch(addItem(result.newCartItem));
                setShowSuccess(true);
                setTimeout(() => setShowSuccess(false), 2500);
            }
        } catch (err) {
            console.error(err);
            setCartError("Could not add item to cart. Please try again.");
        } finally {
            setAddingToCart(false);
        }
    };

    return (
        <div className="product-page-wrapper">
            <div className="product-page-topbar">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="back-btn"
                >
                    <FaArrowLeft /> Back
                </button>
            </div>

            <section className="product-page">
                <div className="product-image">
                    <img src={product.imgURL} alt={product.productName} />
                </div>

                <div className="product-details">
                    <div className="product-header">
                        {product.brand && (
                            <p className="brand">{product.brand}</p>
                        )}
                        <h1>{product.productName}</h1>
                        <div className="rating">
                            <FaStar /> {Number(product.ratings ?? 0).toFixed(1)}
                            <span>/ 5</span>
                        </div>
                    </div>

                    <div className="price-block">
                        <div className="price">
                            <span className="discount-price">
                                ₹{discountedPrice}
                            </span>
                            {discountPercentage > 0 && (
                                <>
                                    <span className="mrp">₹{price}</span>
                                    <span className="off">
                                        {discountPercentage}% OFF
                                    </span>
                                </>
                            )}
                        </div>
                        <p className="tax">Inclusive of all taxes</p>
                    </div>

                    <div className="offers-grid">
                        <div className="offer-item">
                            <FaTag className="offer-icon" />
                            <span>Bank Offer – 10% Instant Discount</span>
                        </div>
                        <div className="offer-item">
                            <FaTruck className="offer-icon" />
                            <span>Free Delivery Available</span>
                        </div>
                        {product.exchangePolicy && (
                            <div className="offer-item">
                                <FaUndoAlt className="offer-icon" />
                                <span>{product.exchangePolicy}</span>
                            </div>
                        )}
                        <div className="offer-item">
                            <FaCreditCard className="offer-icon" />
                            <span>EMI starting from ₹299/month</span>
                        </div>
                    </div>

                    <hr className="divider" />

                    <div className="size-section">
                        <div className="size-header">
                            <h3>Select Size</h3>
                            {!selectedSize && (
                                <span className="size-hint">
                                    Please choose a size to continue
                                </span>
                            )}
                        </div>

                        <div className="sizes">
                            {sizes.map((size) => (
                                <button
                                    type="button"
                                    key={size}
                                    className={
                                        selectedSize === size
                                            ? "active-size"
                                            : ""
                                    }
                                    onClick={() => {
                                        setSelectedSize(size);
                                        setCartError("");
                                    }}
                                >
                                    <span>{size}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {cartError && <p className="cart-error">{cartError}</p>}

                    <div className="buttons">
                        <button
                            type="button"
                            className="cart"
                            disabled={!selectedSize || addingToCart}
                            onClick={handleCartSubmit}
                        >
                            {addingToCart ? "Adding..." : "Add to Cart"}
                        </button>
                        <button
                            type="button"
                            className="buy"
                            disabled={!selectedSize}
                        >
                            Buy Now
                        </button>
                    </div>
                </div>
            </section>

            <section className="product-info-panel">
                <div className="info-section">
                    <h2>Description</h2>
                    <p>{product.description}</p>
                </div>

                {features.length > 0 && (
                    <div className="info-section">
                        <h2>Key Features</h2>
                        <ul className="feature-list">
                            {features.map((feature) => (
                                <li key={feature}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {details.length > 0 && (
                    <div className="info-section">
                        <h2>Product Details</h2>
                        <ul className="detail-list">
                            {details.map((detail) => (
                                <li key={detail}>{detail}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {product.exchangePolicy && (
                    <div className="info-section">
                        <h2>Exchange Policy</h2>
                        <p>{product.exchangePolicy}</p>
                    </div>
                )}

                <div className="info-section">
                    <h2>Customer Reviews ({reviews.length})</h2>
                    {reviews.length === 0 ? (
                        <div className="no-review">
                            <FaStar className="no-review-icon" />
                            <p>No reviews yet. Be the first to review!</p>
                        </div>
                    ) : (
                        <div className="reviews-list">
                            {reviews.map((review, index) => (
                                <div className="review-card" key={index}>
                                    {review}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {showSuccess && (
                <div className="cart-success" role="status">
                    <div className="success-icon">
                        <FaCheck />
                    </div>
                    <div className="success-content">
                        <h4>Added to Cart</h4>
                        <p>{product.productName} has been added successfully.</p>
                    </div>
                    <div className="success-progress" />
                </div>
            )}
        </div>
    );
}

export default ProductPage;