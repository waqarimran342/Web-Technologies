# Server (Express + MongoDB)

## What it needs
- **Node.js** (v18 or newer)
- **MongoDB** running on your computer (MongoDB Community Server, default port 27017), or a MongoDB Atlas connection string.
- Database name: `scents_n_stories` (created automatically). Collections: `products`, `users`, `orders`.

## How to run
1. `cd server`
2. `npm install`
3. Copy `.env.example` to `.env` (change `JWT_SECRET` to any long text).
4. `npm run seed` puts the 8 products into MongoDB.
5. `npm start`, then open http://localhost:3000

The server also serves the website from the `frontend/` folder, so pages and API share one address.

## API
| Method | URL | Login needed | Success | Errors |
|---|---|---|---|---|
| GET | /api/products | no | 200 list | 500 |
| GET | /api/products/:id | no | 200 | 400 bad id, 404 not found |
| POST | /api/auth/register | no | 201 + token | 400 invalid, 409 email used |
| POST | /api/auth/login | no | 200 + token | 400, 401 wrong email or password |
| POST | /api/orders | **yes** | 201 order | 400 invalid cart, 401 not logged in |
| GET | /api/orders | **yes** | 200 my orders | 401 |

## Folders
- `models/` Mongoose schemas: Product, User, Order
- `routes/` products, auth, orders
- `middleware/logger.js` custom middleware that logs every request
- `middleware/auth.js` custom middleware that checks the JWT token
- `seed.js` fills the products collection