// app.js: connects to MongoDB and starts the Express server
require("dotenv").config({ quiet: true });   // loads the variables of .env into process.env

const path = require("path");
const express = require("express");

const connectDB = require("./config/db");
const homeRoutes = require("./routes/home");
const productRoutes = require("./routes/products");

const app = express();
const PORT = process.env.PORT || 3000;

// ----- views -----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ----- middleware -----
app.use(express.static(path.join(__dirname, "public")));   // css, images and Bootstrap

// ----- routes -----
app.use("/", homeRoutes);
app.use("/products", productRoutes);

// connect to the database first, then start listening
connectDB().then(function () {
  app.listen(PORT, function (error) {
    if (error) {
      console.error("Could not start the server: " + error.message);
      process.exit(1);
    }
    console.log("Server running at http://localhost:" + PORT);
  });
});
