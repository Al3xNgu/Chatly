import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import jwt from "jsonwebtoken";
import { Message } from "./models/Message.js";


dotenv.config();
connectDB();

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// routes
app.use("/auth", authRoutes);
app.use("/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;

// Create HTTP server + Socket.IO
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// Socket auth: read token from client
io.use((socket, next) => {
  const token = socket.handshake.auth?.token;
  if (!token) return next(new Error("No token"));

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.user = { id: decoded.id, email: decoded.email };
    next();
  } catch (err) {
    next(new Error("Invalid token"));
  }
});

// Socket events
io.on("connection", (socket) => {
  console.log("User connected:", socket.user?.email);

  socket.on("send_message", async (text) => {
    if (!text || !text.trim()) return;

    try {
      const msg = await Message.create({
        userId: socket.user.id,
        username: socket.user.email, // or later: username field
        text: text.trim(),
      });

      const safeMsg = {
        _id: msg._id,
        userId: msg.userId,
        username: msg.username,
        text: msg.text,
        createdAt: msg.createdAt,
      };

      // broadcast to everyone in the global room
      io.emit("new_message", safeMsg);
    } catch (err) {
      console.error("Failed to save message", err);
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.user?.email);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server + Socket.IO listening on port ${PORT}`);
});
