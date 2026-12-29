// routes/products.js: the product page
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

// GET /products/:id  ->  one product
router.get("/:id", async function (req, res) {
  const id = req.params.id;

  // findById throws an error for an id like "abc", so the id is checked first
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;

  // invalid id, or a valid id that is not in the database
  if (!product) {
    return res.status(404).render("error", {
      title: "Product not found | Scents n Stories",
      status: 404,
      heading: "Product not found",
      message: "Sorry, this perfume does not exist or is no longer in our shop."
    });
  }

  res.render("product", { title: product.name + " | Scents n Stories", product: product });
});

module.exports = router;
