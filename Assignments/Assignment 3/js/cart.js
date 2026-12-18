// cart.js: shared cart logic. Loaded on every page.
// The cart is an array in memory. It is also copied into localStorage so that
// it is still there when the user moves from one page to another.

const CART_KEY = "scents-cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    // storage blocked: the cart still works on this page
  }
}

// the in-memory cart: [{ id, name, price, image, qty }, ...]
let cart = loadCart();

// "Rs. 3,000"
function formatPrice(amount) {
  return "Rs. " + amount.toLocaleString("en-US");
}

// total number of items (reduce adds up all the quantities)
function getCartCount() {
  return cart.reduce(function (sum, item) {
    return sum + item.qty;
  }, 0);
}

// total price (reduce adds up price x quantity)
function getCartTotal() {
  return cart.reduce(function (sum, item) {
    return sum + item.price * item.qty;
  }, 0);
}

// show the count in every cart badge in the header
function updateCartCount() {
  document.querySelectorAll(".cart-count").forEach(function (badge) {
    badge.textContent = getCartCount();
  });
}

function addToCart(product, qty) {
  qty = qty || 1;
  const existing = cart.find(function (item) {
    return item.id === product.id;
  });

  if (existing) {
    existing.qty += qty;                 // already in the cart: increase quantity
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty
    });
  }
  saveCart();
  updateCartCount();
}

function removeFromCart(id) {
  cart = cart.filter(function (item) {   // keep everything except this id
    return item.id !== id;
  });
  saveCart();
  updateCartCount();
}

function setQuantity(id, qty) {
  cart = cart.map(function (item) {      // same items, one with a new quantity
    return item.id === id ? Object.assign({}, item, { qty: qty }) : item;
  });
  saveCart();
  updateCartCount();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartCount();
}

// when the user comes back with the browser Back button, reload the saved cart
window.addEventListener("pageshow", function (event) {
  if (event.persisted) {
    cart = loadCart();
    updateCartCount();
  }
});

updateCartCount();