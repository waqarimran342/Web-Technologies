// routes/home.js: the home page
const express = require("express");

const router = express.Router();

// GET /  ->  home page
router.get("/", function (req, res) {
  res.render("index", { title: "Scents n Stories | Home", page: "home" });
});

module.exports = router;
