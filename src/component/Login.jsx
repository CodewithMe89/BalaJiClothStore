import { useState } from 'react';
import axios from 'axios';
import { API_URL } from '../constant.js';

function Login({ onLoginSuccess, switchToSignup }) {
    const [loginEmail, setLoginEmail] = useState('');
    const [loginPassword, setLoginPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSignIn = async (e) => {
        e.preventDefault();
        if (submitting) return;

        setError('');
        setSubmitting(true);

        try {
            const response = await axios.post(
                `${API_URL}/auth/signin`,
                { email: loginEmail.trim(), password: loginPassword },
                { withCredentials: true }
            );
            onLoginSuccess(response.data.user);
        } catch (err) {
            setError(err.response?.data?.err || 'Login failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form className="form" onSubmit={handleSignIn}>
            <h2>Sign In</h2>
            {error && <p className="error-text">{error}</p>}
            <input
                type="email"
                placeholder="Email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
            />
            <button type="submit" disabled={submitting}>
                {submitting ? 'Signing in...' : 'Sign In'}
            </button>
            <button
                type="button"
                className="switch-form"
                onClick={switchToSignup}
            >
                Don't have an account? Sign Up
            </button>
        </form>
    );
}

export default Login;