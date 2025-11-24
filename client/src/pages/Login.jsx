import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { FaComments } from "react-icons/fa";

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/auth/login", {
                email,
                password,
            });

            localStorage.setItem("chatlyToken", res.data.token);
            setMessage("");
            navigate("/chat");
        } catch (err) {
            setMessage(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="login-page">
            {/* top-left logo */}
            <div className="login-logo">
                <FaComments className="login-logo-icon" />
                <span className="login-logo-text">Chatly</span>
            </div>

            {/* center card */}
            <div className="login-card">
                <div className="login-left">
                    <h2 className="login-title">Welcome back!</h2>
                    <p className="login-subtitle">
                        We&apos;re excited to see you again.
                    </p>

                    <form className="login-form" onSubmit={handleLogin}>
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
                            Log In
                        </button>

                        <p className="login-register">
                            Need an account?{" "}
                            <Link to="/register" className="login-register-link">
                                Register
                            </Link>
                        </p>
                    </form>
                </div>

                <div className="login-right">
                    <div className="login-right-card">
                        <FaComments className="login-right-icon" />
                        <h3>Chat instantly</h3>
                        <p>
                            Join the Chatly global room and talk with friends in real time.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
