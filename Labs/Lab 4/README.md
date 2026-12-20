# Lab 4: Your First API Endpoint

- `server.js`: Express server with one route, `GET /api/products`, which returns 6 products as JSON with status 200.
- `public/index.html`: plain page that uses `fetch("/api/products")` and shows the list.

## Run
1. `npm install`
2. `npm start`
3. Open http://localhost:3000 for the page, and http://localhost:3000/api/products for the raw JSON.