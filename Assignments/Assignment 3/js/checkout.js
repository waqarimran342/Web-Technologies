// checkout.js: cart page (list, quantity, remove, total) and checkout form validation.
// Needs cart.js to be loaded first.

const cartBody = document.getElementById("cart-body");
const cartTotalEl = document.getElementById("cart-total");
const cartSection = document.getElementById("cart-section");
const emptyMessage = document.getElementById("empty-message");
const checkoutSection = document.getElementById("checkout-section");
const successBox = document.getElementById("success-box");
const form = document.getElementById("checkout-form");

// ---------- CART LIST ----------

function renderCart() {
  const isEmpty = cart.length === 0;
  cartSection.hidden = isEmpty;
  checkoutSection.hidden = isEmpty;
  emptyMessage.hidden = !isEmpty;

  // map turns every cart item into a table row
  cartBody.innerHTML = cart.map(function (item) {
    return `
      <tr>
        <td><img src="${item.image}" alt="${item.name}" class="cart-img"></td>
        <td>${item.name}</td>
        <td>${formatPrice(item.price)}</td>
        <td><input type="number" class="form-control cart-qty" min="1" max="10" value="${item.qty}" data-id="${item.id}" aria-label="Quantity of ${item.name}"></td>
        <td class="fw-bold">${formatPrice(item.price * item.qty)}</td>
        <td><button class="btn btn-outline-danger btn-sm remove-btn" data-id="${item.id}">Remove</button></td>
      </tr>`;
  }).join("");

  cartTotalEl.textContent = formatPrice(getCartTotal());   // reduce inside getCartTotal
}

// change quantity
cartBody.addEventListener("change", function (event) {
  const input = event.target.closest(".cart-qty");
  if (!input) return;

  let qty = parseInt(input.value, 10);
  if (isNaN(qty) || qty < 1) qty = 1;
  if (qty > 10) qty = 10;
  setQuantity(Number(input.dataset.id), qty);
  renderCart();
});

// remove an item
cartBody.addEventListener("click", function (event) {
  const button = event.target.closest(".remove-btn");
  if (!button) return;

  removeFromCart(Number(button.dataset.id));
  renderCart();
});

// ---------- CHECKOUT VALIDATION (regular expressions) ----------

const rules = {
  name: {
    regex: /^[A-Za-z][A-Za-z .'-]{1,49}$/,
    message: "Enter your full name using letters only (2 to 50 characters)."
  },
  email: {
    regex: /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/,
    message: "Enter a valid email address, for example name@example.com."
  },
  phone: {
    regex: /^(\+92|0)3\d{2}[- ]?\d{7}$/,
    message: "Enter a valid mobile number, for example 0300-1234567 or +923001234567."
  },
  address: {
    regex: /^[\s\S]{10,200}$/,
    message: "Enter your full address (at least 10 characters)."
  }
};

// check one field, show or clear its error, return true when it is valid
function validateField(fieldName) {
  const input = form.elements[fieldName];
  const feedback = document.getElementById(fieldName + "-error");
  const valid = rules[fieldName].regex.test(input.value.trim());

  input.classList.toggle("is-invalid", !valid);
  input.classList.toggle("is-valid", valid);
  feedback.textContent = valid ? "" : rules[fieldName].message;
  return valid;
}

// check a field when the user leaves it, and again while typing if it is wrong
Object.keys(rules).forEach(function (fieldName) {
  const input = form.elements[fieldName];
  input.addEventListener("blur", function () {
    validateField(fieldName);
  });
  input.addEventListener("input", function () {
    if (input.classList.contains("is-invalid")) validateField(fieldName);
  });
});

// submit: block it when anything is invalid
form.addEventListener("submit", function (event) {
  event.preventDefault();                              // always stop the real submit

  const results = Object.keys(rules).map(validateField);   // run every check
  const allValid = results.every(function (ok) { return ok; });

  if (!allValid) {
    const firstBad = form.querySelector(".is-invalid");
    firstBad.focus();
    return;
  }

  const customer = form.elements.name.value.trim();
  const total = formatPrice(getCartTotal());

  clearCart();
  form.reset();
  form.querySelectorAll(".is-valid").forEach(function (el) { el.classList.remove("is-valid"); });
  renderCart();

  successBox.textContent = "Thank you, " + customer + "! Your order of " + total + " has been placed.";
  successBox.hidden = false;
});

renderCart();