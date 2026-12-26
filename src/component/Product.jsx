import { useParams } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { useDispatch } from "react-redux";
import { categories } from "../data.js";
import { addProductData } from "./slice/ProductSlice";
import ProductCard from "./ProductCard";
import ShimmerCard from "./ShimmerCard";
import { API_URL } from "../constant.js";

const ITEMS_PER_PAGE = 12;

const Product = () => {
    const { categoryName } = useParams();
    const dispatch = useDispatch();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [searchInput, setSearchInput] = useState("");
    const [gender, setGender] = useState("");
    const [rating, setRating] = useState(0);
    const [selectedCategories, setSelectedCategories] = useState([]);

    // Reset pagination and sidebar category filters when route category changes
    useEffect(() => {
        setPage(1);
        setSelectedCategories([]);
    }, [categoryName]);

    // Fetch paginated products (filtered by route category on the server)
    useEffect(() => {
        const controller = new AbortController();

        const fetchProducts = async () => {
            setLoading(true);
            setError("");

            try {
                const params = new URLSearchParams({
                    page: String(page),
                    limit: String(ITEMS_PER_PAGE),
                });

                if (selectedCategories.length > 0) {
                    params.append("category", selectedCategories.join(","));
                }else if(categoryName){
                    params.append("category", categoryName)
                }

                const res = await fetch(`${API_URL}/product?${params.toString()}`, {
                    signal: controller.signal,
                });

                if (!res.ok) {
                    throw new Error(`Failed to fetch products (${res.status})`);
                }

                const data = await res.json();
                const list = Array.isArray(data.productData) ? data.productData : [];

                setProducts(list);
                dispatch(addProductData(list));
                setTotalPages(data.pagination?.totalPages || 1);
            } catch (err) {
                if (err.name === "AbortError") return;
                console.error("Error fetching products:", err);
                setError("Could not load products. Please try again.");
                setProducts([]);
                setTotalPages(1);
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        fetchProducts();

        return () => controller.abort();
    }, [page, categoryName, selectedCategories, dispatch]);

    // Client-side filter derived cleanly from current page products
    const filteredProducts = useMemo(() => {
        const query = searchInput.trim().toLowerCase();

        return products.filter((product) => {
            const name = (product.productName || "").toLowerCase();
            const description = (product.description || "").toLowerCase();
            const category = product.category || "";

            const searchMatch =
                !query || name.includes(query) || description.includes(query);
            const genderMatch = !gender || product.gender === gender;
            const ratingMatch = Number(product.ratings ?? 0) >= rating;
            const categoryMatch =
                selectedCategories.length === 0 ||
                selectedCategories.includes(category);

            return searchMatch && genderMatch && ratingMatch && categoryMatch;
        });
    }, [products, searchInput, gender, rating, selectedCategories]);

    const handleCategoryChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((item) => item !== category)
                : [...prev, category]
        );
    };

    const handleClearFilters = () => {
        setSearchInput("");
        setGender("");
        setRating(0);
        setSelectedCategories([]);
    };

    const handlePageChange = (nextPage) => {
        setPage(nextPage);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const headingTitle = categoryName || "All Products";

    return (
        <>
            <section className="header">
                <h2>{headingTitle}</h2>
                <input
                    type="search"
                    placeholder="Search products..."
                    aria-label="Search products"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
            </section>

            <section className="products-layout">
                <aside className="filters">
                    <h2 className="filter-head">Filters</h2>

                    <div className="filter-group">
                        <h3 className="filter-head">Gender</h3>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="male"
                                checked={gender === "male"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Male
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="female"
                                checked={gender === "female"}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Female
                        </label>
                    </div>

                    <div className="filter-group">
                        <h3 className="filter-head">Minimum Rating</h3>
                        <p>{rating.toFixed(1)}</p>
                        <input
                            type="range"
                            min="0"
                            max="5"
                            step="0.1"
                            aria-label="Minimum rating"
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                        />
                    </div>

                    <div className="filter-group">
                        <h3 className="filter-head">Category</h3>
                        {categories.map(({ categoryName: name }) => (
                            <label key={name}>
                                <input
                                    type="checkbox"
                                    value={name}
                                    checked={selectedCategories.includes(name)}
                                    onChange={() => handleCategoryChange(name)}
                                />
                                {name}
                            </label>
                        ))}
                    </div>

                    <button type="button" onClick={handleClearFilters}>
                        Clear Filters
                    </button>
                </aside>

                <main className="products">
                    {loading ? (
                        Array.from({ length: 8 }).map((_, index) => (
                            <ShimmerCard key={index} />
                        ))
                    ) : error ? (
                        <p className="error-text">{error}</p>
                    ) : filteredProducts.length > 0 ? (
                        filteredProducts.map((product) => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    ) : (
                        <h2>No Product Found</h2>
                    )}
                </main>

                {!loading && !error && totalPages > 1 && (
                    <nav className="pagination" aria-label="Pagination">
                        <button
                            type="button"
                            disabled={page === 1}
                            onClick={() => handlePageChange(Math.max(page - 1, 1))}
                        >
                            Prev
                        </button>
                        <span>
                            Page {page} of {totalPages}
                        </span>
                        <button
                            type="button"
                            disabled={page >= totalPages}
                            onClick={() => handlePageChange(Math.min(page + 1, totalPages))}
                        >
                            Next
                        </button>
                    </nav>
                )}
            </section>
        </>
    );
};

export default Product;