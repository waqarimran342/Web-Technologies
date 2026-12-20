// routes/auth.js: register and login
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { JWT_SECRET } = require("../middleware/auth");
const asyncHandler = require("../middleware/asyncHandler");
const { EMAIL_REGEX } = require("../validators");

const router = express.Router();

// make a token that is valid for 1 day
function makeToken(user) {
  return jwt.sign(
    { id: user._id, name: user.name, email: user.email },
    JWT_SECRET,
    { expiresIn: "1d" }
  );
}

// POST /api/auth/register
router.post("/register", asyncHandler(async function (req, res) {
  const name = String(req.body.name || "").trim();
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (name.length < 2) {
    return res.status(400).json({ error: "Name must be at least 2 characters" });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ error: "Enter a valid email address" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password must be at least 6 characters" });
  }

  const existing = await User.findOne({ email: email });
  if (existing) {
    return res.status(409).json({ error: "This email is already registered" });
  }

  const passwordHash = await bcrypt.hash(password, 10);   // never store the real password
  const user = await User.create({ name: name, email: email, passwordHash: passwordHash });

  res.status(201).json({
    message: "Account created",
    token: makeToken(user),
    user: { name: user.name, email: user.email }
  });
}));

// POST /api/auth/login
router.post("/login", asyncHandler(async function (req, res) {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const user = await User.findOne({ email: email });
  // same message for "no such user" and "wrong password", so nobody can guess emails
  const ok = user && await bcrypt.compare(password, user.passwordHash);

  if (!ok) {
    return res.status(401).json({ error: "Wrong email or password" });
  }

  res.status(200).json({
    message: "Logged in",
    token: makeToken(user),
    user: { name: user.name, email: user.email }
  });
}));

module.exports = router;