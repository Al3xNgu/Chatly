import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaComments } from "react-icons/fa";

export default function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:5000/auth/register", {
                username,
                email,
                password,
            });

            setMessage("");
            navigate("/login");
        } catch (err) {
            setMessage(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="register-page">
            {/* top-left logo (same as login) */}
            <div className="login-logo">
                <FaComments className="login-logo-icon" />
                <span className="login-logo-text">Chatly</span>
            </div>

            <div className="register-card">
                <h2 className="register-title">Create an account</h2>

                <form className="login-form" onSubmit={handleRegister}>
                    <label className="login-label">
                        Email
                        <input
                            className="login-input"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                        />
                    </label>

                    <label className="login-label">
                        Username
                        <input
                            className="login-input"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Your display name"
                        />
                    </label>

                    <label className="login-label">
                        Password
                        <input
                            className="login-input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </label>

                    {message && <div className="login-error">Error: {message}</div>}

                    <button type="submit" className="login-button">
                        Create Account
                    </button>

                    <p className="register-login">
                        Already have an account?{" "}
                        <Link to="/login" className="register-login-link">
                            Log in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
