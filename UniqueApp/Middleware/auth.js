const jwt = require("jsonwebtoken");
const User = require("../Models/Users");
const JWT_SECRET = "yourSecretKey";

// ✅ Auth middleware
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1]; // "Bearer <token>"
    if (!token) return res.status(401).json({ message: "No token provided" });

    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password"); // attach user
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ Admin only
const adminMiddleware = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied, Admins only!" });
  }
  next();
};

module.exports = { authMiddleware, adminMiddleware };
