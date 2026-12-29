// routes/products.js: the product page
const express = require("express");

const router = express.Router();

// GET /products/:id  ->  product page (the data comes from the database in Task 3)
router.get("/:id", function (req, res) {
  res.render("product", { title: "Oud Royale | Scents n Stories", page: "product" });
});

module.exports = router;
