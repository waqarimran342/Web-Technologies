// app.js: connects to MongoDB and starts the Express server
require("dotenv").config({ quiet: true });   // loads the variables of .env into process.env

const path = require("path");
const express = require("express");
const session = require("express-session");
const flash = require("connect-flash");

const connectDB = require("./config/db");
const formatPrice = require("./utils/formatPrice");
const { T } = require("./config/personal");
const { notFound, errorHandler } = require("./middleware/errors");
const homeRoutes = require("./routes/home");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.SESSION_SECRET) {
  console.error("SESSION_SECRET is missing. Copy .env.example to .env first.");
  process.exit(1);
}

// ----- views -----
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.locals.formatPrice = formatPrice;   // every view can use formatPrice()
app.locals.freeShippingFrom = T;        // shown in the bar at the top of every page

// ----- middleware -----
app.use(express.static(path.join(__dirname, "public")));   // css, images and Bootstrap
app.use(express.urlencoded({ extended: false }));          // reads HTML form data into req.body

// the cart is kept in the session on the server, the browser only gets a cookie with the session id
app.use(session({
  secret: process.env.SESSION_SECRET,   // signs the cookie
  resave: false,                        // do not save a session that did not change
  saveUninitialized: false,             // do not save a session that is still empty
  cookie: {
    httpOnly: true,                     // JavaScript in the browser cannot read the cookie
    sameSite: "lax",                    // not sent with POST requests coming from other sites
    maxAge: 60 * 60 * 1000              // one hour in milliseconds
  }
}));
app.use(flash());                       // adds req.flash()

// give the flash messages to the header partial
app.use(function (req, res, next) {
  res.locals.flash = { success: [], error: [] };
  if (req.method === "GET") {           // only GET requests show a page
    res.locals.flash.success = req.flash("success");
    res.locals.flash.error = req.flash("error");
  }
  next();
});

// ----- routes -----
app.use("/", homeRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

// ----- errors (registered last) -----
app.use(notFound);
app.use(errorHandler);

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
