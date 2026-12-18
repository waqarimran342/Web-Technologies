# Assignment 3: Making It Interactive

Same reference site as Assignment 2: **Scents n Stories** (https://scentsnstories.pk)

## What works
- **Add to Cart** on the home page and the product page. The number next to the cart icon in the header updates, and the item is stored in the cart array (`js/cart.js`).
- **Cart page** (`cart.html`): lists the cart, change quantity, remove an item, running total. Built with `map`, `filter` and `reduce`.
- **Checkout form** with regular expression validation for name, email, Pakistani phone number and address. Wrong input shows an error and blocks the order.
- **Products from JSON**: the grid on `index.html` and the page `product.html?id=3` are drawn from `products.json` using `fetch`.

## Files
- `index.html`, `product.html`, `cart.html`
- `products.json`
- `js/cart.js` shared cart functions
- `js/shop.js` fetch and rendering of products
- `js/checkout.js` cart page and form validation
- `css/style.css`

## How to run
`fetch` does not work when a page is opened as a file, so run it with the VS Code **Live Server** extension (right-click `index.html`, Open with Live Server).