// routes/orders.js: only logged-in users can use these routes
const express = require("express");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { requireAuth } = require("../middleware/auth");

const asyncHandler = require("../middleware/asyncHandler");
const { EMAIL_REGEX, PHONE_REGEX } = require("../validators");

const router = express.Router();


// POST /api/orders   body: { items: [{ id, qty }], customer: { name, email, phone, address } }
router.post("/", requireAuth, asyncHandler(async function (req, res) {
  const items = req.body.items;
  const customer = req.body.customer || {};

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "The cart is empty" });
  }
  if (!customer.name || !EMAIL_REGEX.test(customer.email || "") ||
      !PHONE_REGEX.test(customer.phone || "") || String(customer.address || "").trim().length < 10) {
    return res.status(400).json({ error: "Customer details are missing or invalid" });
  }

  const orderItems = [];

  for (const item of items) {
    const qty = Number(item.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) {
      return res.status(400).json({ error: "Each quantity must be a whole number from 1 to 10" });
    }

    // price comes from the DATABASE, never from the browser
    const product = await Product.findOne({ id: Number(item.id) });
    if (!product) {
      return res.status(400).json({ error: "Product " + item.id + " does not exist" });
    }
    orderItems.push({ productId: product.id, name: product.name, price: product.price, qty: qty });
  }

  const total = orderItems.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);

  const order = await Order.create({
    user: req.user.id,                 // set by requireAuth: ties the order to the logged-in user
    items: orderItems,
    total: total,
    customer: {
      name: String(customer.name).trim(),
      email: String(customer.email).trim(),
      phone: String(customer.phone).trim(),
      address: String(customer.address).trim()
    }
  });

  res.status(201).json({ message: "Order placed", orderId: order._id, total: order.total });
}));

// GET /api/orders   ->  the logged-in user's own orders
router.get("/", requireAuth, asyncHandler(async function (req, res) {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.status(200).json(orders);
}));

module.exports = router;