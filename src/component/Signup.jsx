import { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../constant.js';

function Signup({ onSignupSuccess, switchToLogin }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        gender: '',
    });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSignUpSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;

        setError('');
        setSubmitting(true);

        try {
            const response = await axios.post(
                `${API_URL}/auth/signup`,
                {
                    ...formData,
                    firstName: formData.firstName.trim(),
                    lastName: formData.lastName.trim(),
                    email: formData.email.trim(),
                },
                { withCredentials: true }
            );
            onSignupSuccess(response.data.newUser);
        } catch (err) {
            setError(
                err.response?.data?.err ||
                    err.response?.data?.message ||
                    'Signup failed'
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSignUpSubmit}>
            <h2>Sign Up</h2>
            {error && <p className="error-text">{error}</p>}
            <input
                type="text"
                name="firstName"
                placeholder="First Name"
                required
                value={formData.firstName}
                onChange={handleChange}
            />
            <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                required
                value={formData.lastName}
                onChange={handleChange}
            />
            <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
            />
            <input
                type="password"
                name="password"
                placeholder="Password"
                required
                value={formData.password}
                onChange={handleChange}
            />
            <div className="gender">
                {['male', 'female', 'others'].map((option) => (
                    <label key={option}>
                        <input
                            type="radio"
                            name="gender"
                            value={option}
                            checked={formData.gender === option}
                            onChange={handleChange}
                        />
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                    </label>
                ))}
            </div>
            <button type="submit" disabled={submitting}>
                {submitting ? 'Creating Account...' : 'Sign Up'}
            </button>
            <button
                type="button"
                className="switch-form"
                onClick={switchToLogin}
            >
                Already have an account? Sign In
            </button>
        </form>
    );
}

export default Signup;