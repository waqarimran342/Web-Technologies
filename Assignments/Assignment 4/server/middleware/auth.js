// middleware/auth.js: custom middleware that protects routes.
// The browser sends:  Authorization: Bearer <token>
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev-secret-change-me";

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const parts = header.split(" ");                       // ["Bearer", "<token>"]
  const token = parts[0] === "Bearer" ? parts[1] : null;

  if (!token) {
    return res.status(401).json({ error: "Please log in first (token missing)" });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);       // throws if wrong or expired
    req.user = { id: payload.id, name: payload.name, email: payload.email };
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token, please log in again" });
  }
}

module.exports = { requireAuth, JWT_SECRET };