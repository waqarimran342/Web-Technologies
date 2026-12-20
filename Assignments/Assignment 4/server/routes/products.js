// routes/products.js
const express = require("express");
const Product = require("../models/Product");
const asyncHandler = require("../middleware/asyncHandler");

const router = express.Router();

// GET /api/products  ->  all products (optional ?category=men)
router.get("/", asyncHandler(async function (req, res) {
  const filter = req.query.category ? { category: req.query.category } : {};
  const products = await Product.find(filter, "-_id -__v").sort({ id: 1 });
  res.status(200).json(products);
}));

// GET /api/products/:id  ->  one product
router.get("/:id", asyncHandler(async function (req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: "Product id must be a number" });
  }

  const product = await Product.findOne({ id: id }, "-_id -__v");
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.status(200).json(product);
}));

module.exports = router;