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

  // drop the items whose product was deleted from the database
  const kept = cart.filter(function (item) {
    return products.some(function (p) { return p.id === item.productId; });
  });
  if (kept.length < cart.length) {
    req.session.cart = kept;
    req.flash("error", "%s", "A product in your cart is no longer available, so it was removed");
    return res.redirect("/cart");    // load the page again with the corrected cart
  }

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

// POST /cart/update/:id  ->  change the quantity (0 or less removes the item)
router.post("/update/:id", async function (req, res) {
  const id = req.params.id;
  const cart = req.session.cart || [];
  const item = cart.find(function (i) { return i.productId === id; });

  if (!item) {
    req.flash("error", "%s", "This product is not in your cart");
    return res.redirect("/cart");
  }

  // an empty box becomes NaN (not a number), because Number("") would be 0
  const sent = String((req.body && req.body.quantity) || "").trim();
  const qty = sent === "" ? NaN : Number(sent);

  if (!Number.isInteger(qty)) {
    req.flash("error", "%s", "The quantity must be a whole number");
    return res.redirect("/cart");
  }

  if (qty <= 0) {
    req.session.cart = cart.filter(function (i) { return i.productId !== id; });
    req.flash("success", "%s", "Item removed from cart");
    return res.redirect("/cart");
  }

  const product = await findProduct(id);
  if (!product) {
    return res.redirect("/cart");    // deleted from the database: GET /cart drops it
  }

  // same limits as adding: nothing changes when it is too many
  if (qty > getLimit(product)) {
    req.flash("error", "%s", limitMessage(product));
    return res.redirect("/cart");
  }

  item.qty = qty;
  req.flash("success", "%s updated", product.name);
  res.redirect("/cart");
});

// POST /cart/remove/:id  ->  remove one item
router.post("/remove/:id", function (req, res) {
  const cart = req.session.cart || [];
  req.session.cart = cart.filter(function (item) { return item.productId !== req.params.id; });
  req.flash("success", "%s", "Item removed from cart");
  res.redirect("/cart");
});

// POST /cart/clear  ->  empty the cart
router.post("/clear", function (req, res) {
  req.session.cart = [];
  req.flash("success", "%s", "Cart cleared");
  res.redirect("/cart");
});

module.exports = router;
