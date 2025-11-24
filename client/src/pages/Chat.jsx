import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { useNavigate } from "react-router-dom";
import ConfirmLogoutModal from "../components/ConfirmLogoutModal";

export default function Chat() {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const [user, setUser] = useState(null);
    const [showLogoutModal, setShowLogoutModal] = useState(false);

    const socketRef = useRef(null);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    const token = localStorage.getItem("chatlyToken");

    // helper to scroll to the latest message
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // load user + messages, then connect socket
    useEffect(() => {
        const setup = async () => {
            try {
                // get current user
                const meRes = await axios.get("http://localhost:5000/auth/me", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUser(meRes.data.user);

                // get last messages
                const msgRes = await axios.get("http://localhost:5000/messages", {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setMessages(msgRes.data);

                // connect socket
                const s = io("http://localhost:5000", {
                    auth: { token },
                });

                s.on("new_message", (msg) => {
                    setMessages((prev) => [...prev, msg]);
                });

                socketRef.current = s;
            } catch (err) {
                console.error("Failed to setup chat", err);
            }
        };

        if (token) {
            setup();
        }

        return () => {
            socketRef.current?.disconnect();
        };
    }, [token]);

    // always scroll when messages change
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        if (!socketRef.current) return;

        socketRef.current.emit("send_message", input.trim());
        setInput("");
    };

    const handleLogoutClick = () => {
        setShowLogoutModal(true);
    };

    const confirmLogout = () => {
        localStorage.removeItem("chatlyToken");
        navigate("/login");
    };

    const cancelLogout = () => {
        setShowLogoutModal(false);
    };

    return (
        <div style={{ maxWidth: "600px", margin: "0 auto", padding: "1rem" }}>
            {/* header with title + user + logout button */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "0.5rem",
                }}
            >
                <div>
                    <h2 style={{ margin: 0 }}>Chatly – Global Room</h2>
                    <p style={{ margin: 0, fontSize: "0.85rem", opacity: 0.8 }}>
                        {user ? `Logged in as: ${user.email}` : "Loading user..."}
                    </p>
                </div>
                <button onClick={handleLogoutClick}>Logout</button>
            </div>

            {/* messages box */}
            <div
                style={{
                    border: "1px solid #444",
                    borderRadius: "8px",
                    padding: "0.5rem",
                    height: "400px",
                    overflowY: "auto",
                    marginBottom: "0.5rem",
                }}
            >
                {messages.map((m) => {
                    const isOwn = user && m.username === user.email;

                    return (
                        <div
                            key={m._id || Math.random()}
                            className={`message-row ${isOwn ? "own" : ""}`}
                        >
                            <div className="message-bubble">
                                <div className="message-meta">
                                    <span className="message-username">{m.username}</span>
                                    {m.createdAt && (
                                        <span className="message-time">
                                            {new Date(m.createdAt).toLocaleTimeString([], {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            })}
                                        </span>
                                    )}
                                </div>
                                <div className="message-text">{m.text}</div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* input form */}
            <form onSubmit={handleSend} style={{ display: "flex", gap: "0.5rem" }}>
                <input
                    style={{ flex: 1 }}
                    type="text"
                    placeholder="Type a message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit">Send</button>
            </form>

            {/* logout confirmation modal */}
            {showLogoutModal && (
                <ConfirmLogoutModal
                    onConfirm={confirmLogout}
                    onCancel={cancelLogout}
                />
            )}
        </div>
    );
}
