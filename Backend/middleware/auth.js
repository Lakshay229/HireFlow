import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "hireflow_secret_key_2026";

export const verifyToken = (req, res, next) => {
    // Check Authorization header first, then cookies
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : req.cookies?.token;

    if (!token) {
        return res.status(401).json({ message: "Access denied. No token provided." });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(401).json({ message: "Invalid or expired token." });
    }
};

export { JWT_SECRET };
