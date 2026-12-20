// models/Product.js: shape of a product document in MongoDB
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },   // simple number used in the URL
  name: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  image: { type: String, required: true },
  description: { type: String, default: "" },
  notes: { type: String, default: "" }
});

module.exports = mongoose.model("Product", productSchema);