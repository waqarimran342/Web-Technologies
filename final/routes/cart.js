// routes/cart.js: the shopping cart. It is kept in req.session.cart
// as an array: [{ productId, qty }, ...]
const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { Q, T } = require("../config/personal");

const router = express.Router();

const SHIPPING = 200;   // Rs., free when the subtotal is T or more

// find a product, or null when the id is invalid or does not exist
async function findProduct(id) {
  return mongoose.isValidObjectId(id) ? Product.findById(id) : null;
}

// the page the form was on. Only pages of this site are accepted.
function previousPage(req) {
  const referrer = req.get("Referrer") || "";
  const site = req.protocol + "://" + req.get("host") + "/";
  return referrer.startsWith(site) ? referrer : "/";
}

// a cart may hold at most Q of one product, and never more than its stock
function getLimit(product) {
  return Math.min(Q, product.stock);
}

function limitMessage(product) {
  if (product.stock < 1) {
    return product.name + " is out of stock";
  }
  if (product.stock < Q) {
    return "Limit reached: only " + product.stock + " of " + product.name + " in stock";
  }
  return "Limit reached: you can have at most " + Q + " of " + product.name + " in your cart";
}

// GET /cart  ->  the cart page
router.get("/", async function (req, res) {
  const cart = req.session.cart || [];

  // ONE query for all the products of the cart
  const ids = cart.map(function (item) { return item.productId; });
  const products = await Product.find({ _id: { $in: ids } });

  // join every cart item with its product and calculate the line total
  const items = cart.map(function (item) {
    const product = products.find(function (p) { return p.id === item.productId; });
    return { product: product, qty: item.qty, lineTotal: product.price * item.qty };
  });

  const subtotal = items.reduce(function (sum, item) { return sum + item.lineTotal; }, 0);
  const shipping = subtotal >= T ? 0 : SHIPPING;

  res.render("cart", {
    title: "Your Cart | Scents n Stories",
    items: items,
    subtotal: subtotal,
    shipping: shipping,
    grandTotal: subtotal + shipping,
    amountToFree: T - subtotal       // how much is missing for free shipping
  });
});

// POST /cart/add/:id  ->  add a product (the product page also sends a quantity)
router.post("/add/:id", async function (req, res) {
  const back = previousPage(req);
  const product = await findProduct(req.params.id);

  if (!product) {
    req.flash("error", "%s", "This product does not exist");
    return res.redirect(back);
  }

  // the cards send no quantity, so it is 1
  const sent = req.body && req.body.quantity;
  const qty = sent === undefined ? 1 : Number(sent);

  if (!Number.isInteger(qty) || qty < 1) {
    req.flash("error", "%s", "The quantity must be a whole number of 1 or more");
    return res.redirect(back);
  }

  const cart = req.session.cart || [];
  const item = cart.find(function (i) { return i.productId === product.id; });
  const qtyInCart = item ? item.qty : 0;

  // too many: nothing is added
  if (qtyInCart + qty > getLimit(product)) {
    req.flash("error", "%s", limitMessage(product));
    return res.redirect(back);
  }

  if (item) {
    item.qty += qty;
  } else {
    cart.push({ productId: product.id, qty: qty });
  }
  req.session.cart = cart;

  req.flash("success", "%s added to cart", product.name);
  res.redirect(back);               // post/redirect/get: a refresh does not add it again
});

module.exports = router;
