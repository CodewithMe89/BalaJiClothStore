import { useEffect } from 'react';
import Nav from './component/Nav.jsx';
import { Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { API_URL } from './constant.js';
import { addProductData } from './component/slice/ProductSlice';
import { addAllItem } from './component/slice/CartSlice';
import { setUser, clearUser } from './component/slice/UserSlice.js';
import SupportChatbot from './component/SupportChatBot.jsx'

function App() {
    const dispatch = useDispatch();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get(`${API_URL}/auth/profile`, {
                    withCredentials: true,
                });
                dispatch(setUser(response.data.profile));
            } catch (err) {
                dispatch(clearUser());
                console.error(err)
            }
        };

        const fetchCartData = async () => {
            try {
                const result = await fetch(`${API_URL}/cart`, {
                    credentials: 'include',
                });
                if (!result.ok) return; // logged out (401) — skip
                const data = await result.json();
                dispatch(addAllItem(data.cartItem || []));
            } catch (err) {
                console.error(err);
            }
        };

        const fetchProductData = async () => {
            try {
                const result = await fetch(`${API_URL}/product`);
                const data = await result.json();
                dispatch(addProductData(data.productData || []));
            } catch (err) {
                console.error(err);
            }
        };

        checkAuth();
        fetchProductData();
        fetchCartData();
    }, [dispatch]);

    return (
        <>
            <Nav />
            <Outlet />
            <SupportChatbot />
        </>
    );
}

export default App;