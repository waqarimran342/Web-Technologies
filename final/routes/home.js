// routes/home.js: the home page
const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// GET /  ->  home page with all the products from the database
router.get("/", async function (req, res) {
  const products = await Product.find();
  res.render("index", { title: "Scents n Stories | Home", page: "home", products: products });
});

module.exports = router;
