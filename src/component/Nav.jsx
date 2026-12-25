import { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { NavLink, useNavigate } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import axios from 'axios'
import { clearUser } from './slice/UserSlice'
import { API_URL } from '../constant.js'

const Nav = () => {
    const cartItems = useSelector(store => store.cart)
    const user = useSelector(store => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [openMenu, setOpenMenu] = useState(false);
    const menuRef = useRef(null);

    //close dropdown menu clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpenMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        try {
            await axios.post(`${API_URL}/auth/logout`, {}, { withCredentials: true });
            dispatch(clearUser());
            setOpenMenu(false);
            navigate('/profile')
        } catch (err) {
            console.error('Logout failed ', err);
        }
    }
    return (
        <header className="wrapper">
            <NavLink to="/" className="logo">
                <h1>BalaJi Cloth</h1>
            </NavLink>
            <nav className="menu">
                <NavLink
                    to="/products"
                    className={({ isActive }) => isActive ? "active" : ""}>
                    Products
                </NavLink>

                <NavLink
                    to="/cart"
                    className={({ isActive }) => `cart-link ${isActive ? "active" : ""}`}>
                    <FaShoppingCart />
                    {cartItems.length > 0 && (
                        <span className="cart-count">
                            {cartItems.length}
                        </span>
                    )}
                </NavLink>

                {!user ? (
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => (isActive ? "active" : "")}
                    >
                        Profile
                    </NavLink>
                ) : (
                    <div className="user-menu-wrapper" ref={menuRef}>
                        <button
                            type="button"
                            className="nav-avatar-btn"
                            onClick={() => setOpenMenu((prev) => !prev)}
                        >
                            {user.firstName?.[0]}
                            {user.lastName?.[0]}
                        </button>

                        {openMenu && (
                            <div className="user-dropdown">
                                <div className='user-dropdown-header'>
                                    <strong>
                                        {user.firstName} {user.lastName}
                                    </strong>
                                    <span>{user.email}</span>
                                </div>
                                <hr />
                                <NavLink
                                    to="/profile"
                                    onClick={() => setOpenMenu(false)}
                                >
                                    View / Edit Profile
                                </NavLink>
                                <button
                                    type='button'
                                    onClick={handleLogout}
                                    className='logout-btn'
                                >
                                    Logout
                                </button>

                            </div>
                        )}
                    </div>
                )}
            </nav>
        </header >
    )
}

export default Nav