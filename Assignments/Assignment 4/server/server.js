// server.js: starts the Express server and connects to MongoDB
require("dotenv").config();

const path = require("path");
const express = require("express");
const mongoose = require("mongoose");

const logger = require("./middleware/logger");
const productRoutes = require("./routes/products");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/orders");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/scents_n_stories";

// ----- middleware -----
app.use(logger);                    // my own middleware: logs every request
app.use(express.json());            // reads JSON request bodies into req.body

// ----- API routes -----
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);

// unknown /api URL -> JSON 404
app.use("/api", function (req, res) {
  res.status(404).json({ error: "API route not found" });
});

// ----- the website (frontend folder) -----
app.use(express.static(path.join(__dirname, "..", "frontend")));

// bad JSON body or any other error -> JSON error instead of a crash
app.use(function (err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Request body is not valid JSON" });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server" });
});

// ----- connect to the database, then start listening -----
function start() {
  return mongoose.connect(MONGO_URI).then(function () {
    console.log("Connected to MongoDB: " + MONGO_URI);
    return app.listen(PORT, function () {
      console.log("Server running at http://localhost:" + PORT);
    });
  });
}

if (require.main === module) {
  start().catch(function (error) {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  });
}

module.exports = { app, start };