import { Link } from "react-router-dom";
import "../Css/Product.css";

function ProductCard({ product }) {
    const {
        productName = "Product",
        imgURL,
        brand = "",
        price = 0,
        discountPercentage = 0,
        ratings,
    } = product || {};

    const numericPrice = Number(price) || 0;
    const numericDiscount = Number(discountPercentage) || 0;
    const discountedPrice = Math.round(
        numericPrice - (numericPrice * numericDiscount) / 100
    );

    return (
        <Link
            to={`/products/product/${encodeURIComponent(productName)}`}
            className="product-link"
        >
            <article className="product-card">
                <div className="product-card-media">
                    <img
                        src={imgURL}
                        alt={productName}
                        loading="lazy"
                    />
                    {numericDiscount > 0 && (
                        <span className="discount-badge">
                            {numericDiscount}% OFF
                        </span>
                    )}
                    {ratings !== undefined && ratings !== null && (
                        <span className="rating-pill">
                            ★ {Number(ratings).toFixed(1)}
                        </span>
                    )}
                </div>

                <div className="product-card-info">
                    {brand && <p className="product-card-brand">{brand}</p>}
                    <h3 className="product-card-title" title={productName}>
                        {productName}
                    </h3>

                    <div className="price-info">
                        <span className="price-current">₹{discountedPrice}</span>
                        {numericDiscount > 0 && (
                            <>
                                <span className="price-mrp">₹{numericPrice}</span>
                                <span className="price-off">
                                    ({numericDiscount}% off)
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </article>
        </Link>
    );
}

export default ProductCard;