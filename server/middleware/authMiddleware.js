import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization || "";

        // Expect: "Bearer tokenhere"
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // attach to request for later use
        req.user = { id: decoded.id, email: decoded.email };

        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};
