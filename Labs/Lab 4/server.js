// server.js: Lab 4, a minimal Express server with ONE API route
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// hardcoded products (at least 5)
const products = [
  { id: 1, name: "Oud Royale",     price: 3000 },
  { id: 2, name: "Rose Whisper",   price: 3500 },
  { id: 3, name: "Midnight Musk",  price: 4000 },
  { id: 4, name: "Amber Dreams",   price: 2800 },
  { id: 5, name: "Velvet Jasmine", price: 3200 },
  { id: 6, name: "Ocean Breeze",   price: 2500 }
];

// the one API route: GET /api/products
app.get("/api/products", function (req, res) {
  res.status(200).json(products);        // 200 OK + the array as JSON
});

// serve the HTML page from the public folder, so the page and the API share one address
app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, function () {
  console.log("Server running at http://localhost:" + PORT);
});