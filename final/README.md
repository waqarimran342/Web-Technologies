# Lab Final: Scents n Stories (Express and MongoDB)

- **Name:** Waqar Imran
- **Roll number:** FA24-BCS-112
- **N** = 12 (last two digits of my roll number)
- **P** = (12 mod 5) + 8 = 2 + 8 = **10** products in the database
- **Q** = (12 mod 5) + 3 = 2 + 3 = **5** is the largest quantity of one product in a cart
- **T** = 12 x 100 = **Rs. 1,200**, shipping is free from this amount

The numbers are calculated in `config/personal.js`.

This is my Assignment 2 site (reference shop: https://scentsnstories.pk) served from Express, with the products in MongoDB and a cart kept in the server-side session.

## How to run

You need Node.js 20.19 or newer, and MongoDB running on the computer (or a MongoDB Atlas connection string).

1. Open a terminal in the `final/` folder.
2. Copy `.env.example` to `.env` and set the variables:

| Variable | Needed | Meaning |
|---|---|---|
| `MONGO_URI` | yes | MongoDB connection string |
| `SESSION_SECRET` | yes | long random text that signs the session cookie |
| `PORT` | no | port of the server, 3000 if it is not set |

3. `npm install`
4. `npm run seed` (deletes all products and inserts 10, safe to run again)
5. `npm start`
6. Open http://localhost:3000

## Routes

| Method | URL | What it does |
|---|---|---|
| GET | `/` | Home page with all the products from the database |
| GET | `/products/:id` | Product page, or a 404 page for an invalid or unknown id |
| GET | `/cart` | Cart page with subtotal, shipping and grand total |
| POST | `/cart/add/:id` | Adds a product to the cart (at most Q, and never more than its stock) |
| POST | `/cart/update/:id` | Changes a quantity, 0 or less removes the item |
| POST | `/cart/remove/:id` | Removes one item |
| POST | `/cart/clear` | Empties the cart |
| any | anything else | Styled 404 page |

## Files changed after the baseline commit

**New files**

- `app.js`: the Express server, middleware order and routes
- `package.json`, `package-lock.json`: packages and the `start` and `seed` scripts
- `.gitignore`, `.env.example`
- `seed.js`: fills the products collection
- `config/personal.js`: N, P, Q and T
- `config/db.js`: MongoDB connection
- `models/Product.js`: product schema
- `routes/home.js`, `routes/products.js`, `routes/cart.js`
- `middleware/requestLogger.js`: logs method, URL, status and time
- `middleware/viewData.js`: cart count and flash messages for the header
- `middleware/errors.js`: 404 handler and error handler
- `utils/formatPrice.js`: prices with two decimals
- `views/partials/header.ejs`, `views/partials/footer.ejs`
- `views/cart.ejs`, `views/error.ejs`
- `public/bootstrap/bootstrap.min.css`, `public/bootstrap/bootstrap.bundle.min.js`: Bootstrap 5.3.3, the same version as in Assignment 2, now served by my own server

**Moved or changed files**

- `index.html` became `views/index.ejs`
- `product.html` became `views/product.ejs`
- `css/style.css` moved to `public/css/style.css`, with new rules for the cart and error pages
- `images/` moved to `public/images/`
- `README.md` rewritten for the final

**Removed:** the Assignment 2 PDF, so that `final/` holds only one PDF.

## AI tools used

- Claude (Anthropic): used to write and test the code, and to prepare this README and the PDF
