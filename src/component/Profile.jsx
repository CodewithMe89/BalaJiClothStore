import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import Login from './Login';
import Signup from './Signup';
import Toast from './Toast';
import { setUser, clearUser } from './slice/UserSlice.js';
import { API_URL } from '../constant.js';
import '../Css/LoginSignupForm.css';

function Profile() {
    const user = useSelector((state) => state.user);
    const dispatch = useDispatch();

    const [isLogin, setIsLogin] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [toast, setToast] = useState({ message: '', type: 'success' });

    const [editData, setEditData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        gender: '',
    });
    const [error, setError] = useState('');

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast({ message: '', type: 'success' }), 3000);
    };

    const startEditing = () => {
        setEditData({
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email || '',
            password: '',
            gender: user.gender || '',
        });
        setError('');
        setIsEditing(true);
    };

    const handleEditChange = (e) => {
        setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.patch(
                `${API_URL}/auth/profile`,
                editData,
                { withCredentials: true }
            );
            dispatch(setUser(response.data.updatedProfile));
            setIsEditing(false);
            setError('');
            showToast('Profile updated successfully!');
        } catch (err) {
            const msg = err.response?.data?.err || 'Update failed';
            setError(msg);
            showToast(msg, 'error');
        }
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                `${API_URL}/auth/logout`,
                {},
                { withCredentials: true }
            );
            dispatch(clearUser());
            showToast('Logged out successfully!');
        } catch (err) {
            showToast('Logout failed', 'error');
        }
    };

    const handleLoginSuccess = (userData) => {
        dispatch(setUser(userData));
        showToast('Logged in successfully!');
    };

    const handleSignupSuccess = (userData) => {
        dispatch(setUser(userData));
        showToast('Account created successfully!');
    };

    return (
        <div className="container">
            <Toast message={toast.message} type={toast.type} />
            {user ? (
                <div className="user-data">
                    {!isEditing ? (
                        <>
                            <div className="profile-avatar">
                                {user.firstName?.[0]}
                                {user.lastName?.[0]}
                            </div>
                            <h2>
                                Welcome, {user.firstName} {user.lastName}
                            </h2>
                            <p data-label="Email">{user.email}</p>
                            <p data-label="Gender">{user.gender}</p>
                            <button type="button" onClick={startEditing}>
                                Edit Profile
                            </button>
                            <button type="button" onClick={handleLogout}>
                                Logout
                            </button>
                        </>
                    ) : (
                        <form className="form" onSubmit={handleUpdate}>
                            <h2>Edit Profile</h2>
                            {error && <p className="error-text">{error}</p>}
                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                required
                                value={editData.firstName}
                                onChange={handleEditChange}
                            />
                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                required
                                value={editData.lastName}
                                onChange={handleEditChange}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                required
                                value={editData.email}
                                onChange={handleEditChange}
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="New Password (optional)"
                                value={editData.password}
                                onChange={handleEditChange}
                            />
                            <div className="gender">
                                {['male', 'female', 'others'].map((option) => (
                                    <label key={option}>
                                        <input
                                            type="radio"
                                            name="gender"
                                            value={option}
                                            checked={editData.gender === option}
                                            onChange={handleEditChange}
                                        />
                                        {option.charAt(0).toUpperCase() +
                                            option.slice(1)}
                                    </label>
                                ))}
                            </div>
                            <button type="submit">Save Changes</button>
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                            >
                                Cancel
                            </button>
                        </form>
                    )}
                </div>
            ) : (
                <div className="form-container">
                    <div className="form-toggle">
                        <button
                            type="button"
                            className={isLogin ? 'active' : ''}
                            onClick={() => setIsLogin(true)}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            className={!isLogin ? 'active' : ''}
                            onClick={() => setIsLogin(false)}
                        >
                            Sign Up
                        </button>
                    </div>
                    {isLogin ? (
                        <Login
                            onLoginSuccess={handleLoginSuccess}
                            switchToSignup={() => setIsLogin(false)}
                        />
                    ) : (
                        <Signup
                            onSignupSuccess={handleSignupSuccess}
                            switchToLogin={() => setIsLogin(true)}
                        />
                    )}
                </div>
            )}
        </div>
    );
}

export default Profile;