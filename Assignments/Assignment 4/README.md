# Assignment 4: A Real Backend

Same reference site as Assignment 2: **Scents n Stories** (https://scentsnstories.pk)

## What changed from Assignment 3
- `products.json` is gone. Products now live in MongoDB and are loaded with `fetch("/api/products")`.
- New backend in `server/` (Node.js, Express, MongoDB with Mongoose).
- User accounts: register and login pages. Passwords are hashed with bcrypt and a JWT token is used for login.
- The checkout now sends the cart to `POST /api/orders`. Only a logged-in user can place an order, and the order is saved with that user.

## Folders
- `server/` backend code and its own README (how to run, which database it needs)
- `frontend/` the website (index, product, cart, login, register pages, css, js, images)

## Quick start
See `server/README.md`. Short version: `cd server`, `npm install`, copy `.env.example` to `.env`, `npm run seed`, `npm start`, open http://localhost:3000