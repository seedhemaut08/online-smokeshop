const jwt = require("jsonwebtoken");
const User = require("../models/User");

module.exports = async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // ❌ No Authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ msg: "Authorization token missing" });
    }

    // ✅ Extract token
    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ msg: "Token missing" });
    }

    // ✅ Verify token
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ msg: "Invalid or expired token" });
    }

    // ❌ Token without user id
    if (!decoded?.id) {
      return res.status(401).json({ msg: "Invalid token payload" });
    }

    // ✅ Fetch user
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ msg: "User not found" });
    }

    // ❌ Blocked user
    if (user.isBlocked === true) {
      return res.status(403).json({ msg: "Account is blocked" });
    }

    /**
     * ✅ Attach minimal but useful data
     * SINGLE SOURCE OF TRUTH
     */
    req.user = {
      id: user._id,
      userType: user.userType,
      email: user.email,
    };

    next();
  } catch (err) {
    console.error("AUTH MIDDLEWARE ERROR:", err);
    return res.status(500).json({ msg: "Authentication failed" });
  }
};