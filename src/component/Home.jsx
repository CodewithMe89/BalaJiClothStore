import { NavLink } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import { categories } from "../data.js";
import "../Css/Home.css";

const CategoryCard = ({ category }) => {
    const { categoryName, imageURL } = category;

    return (
        <NavLink
            to={`/products/${encodeURIComponent(categoryName)}`}
            className="category-card"
        >
            <div className="category-media">
                <img src={imageURL} alt={categoryName} loading="lazy" />
            </div>
            <h3>{categoryName}</h3>
        </NavLink>
    );
};

const Home = () => {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-banner">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="BalaJi Cloth Collection"
                    />
                    <div className="hero-overlay">
                        <span className="hero-tag">New Season Arrivals</span>
                        <h2>Timeless Style for Every Occasion</h2>
                        <NavLink to="/products" className="hero-cta">
                            Shop Collection <FaArrowRight />
                        </NavLink>
                    </div>
                </div>
            </section>

            <section className="categories-section">
                <h2 className="category-head">Popular Categories</h2>
                <div className="categories-container">
                    {categories.map((category) => (
                        <CategoryCard
                            key={category.categoryName}
                            category={category}
                        />
                    ))}
                </div>
            </section>
        </main>
    );
};

export default Home;