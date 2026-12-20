// shop.js: loads the products from the REST API (GET /api/products) with fetch
// and draws the home page grid and the product detail page.
// Needs cart.js to be loaded first.

// fetch returns a Promise; await waits for it
async function loadProducts() {
  const response = await fetch("/api/products");
  if (!response.ok) {
    throw new Error("Could not load products (HTTP " + response.status + ")");
  }
  return response.json();
}

// small helper: show a message in the status paragraph
function showStatus(message, isError) {
  const status = document.getElementById("status");
  if (!status) return;
  status.textContent = message;
  status.hidden = message === "";
  status.className = "text-center " + (isError ? "text-danger" : "text-muted");
}

// brief "Added!" feedback on a button
function flashAdded(button) {
  const oldText = button.textContent;
  button.textContent = "Added!";
  button.classList.add("btn-added");
  setTimeout(function () {
    button.textContent = oldText;
    button.classList.remove("btn-added");
  }, 900);
}

// ---------- HOME PAGE ----------

function productCardHTML(p) {
  return `
    <div class="col">
      <div class="card h-100 product-card">
        <a href="product.html?id=${p.id}"><img src="${p.image}" class="card-img-top" alt="${p.name}"></a>
        <div class="card-body text-center">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text fw-bold">${formatPrice(p.price)}</p>
        </div>
        <div class="card-footer bg-white border-0 pb-3">
          <button class="btn btn-dark w-100 add-btn" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    </div>`;
}

async function initHome() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;                                  // not the home page

  try {
    showStatus("Loading products...", false);
    const products = await loadProducts();

    // map turns each product into HTML, join glues the pieces together
    grid.innerHTML = products.map(productCardHTML).join("");
    showStatus(products.length === 0 ? "No products in the database yet. Run: npm run seed" : "", false);

    // one click listener on the grid handles every "Add to Cart" button
    grid.addEventListener("click", function (event) {
      const button = event.target.closest(".add-btn");
      if (!button) return;

      const product = products.find(function (p) {
        return p.id === Number(button.dataset.id);
      });
      addToCart(product, 1);
      flashAdded(button);
    });
  } catch (error) {
    showStatus("Sorry, the products could not be loaded. " + error.message, true);
  }
}

// ---------- PRODUCT DETAIL PAGE ----------

async function initProduct() {
  const detail = document.getElementById("product-detail");
  if (!detail) return;                                // not the product page

  try {
    showStatus("Loading product...", false);

    // product.html?id=3  ->  "3"
    const id = Number(new URLSearchParams(window.location.search).get("id")) || 1;

    // GET /api/products/3  (one product from the database)
    const response = await fetch("/api/products/" + id);
    if (response.status === 404) {
      showStatus("Product not found.", true);
      return;
    }
    if (!response.ok) {
      throw new Error("Could not load the product (HTTP " + response.status + ")");
    }
    const product = await response.json();
    showStatus("", false);

    document.title = product.name + " | Scents n Stories";
    document.getElementById("crumb-name").textContent = product.name;

    detail.innerHTML = `
      <div class="col-12 col-md-6">
        <img src="${product.image}" class="img-fluid rounded product-main-img" alt="${product.name} perfume bottle">
      </div>
      <div class="col-12 col-md-6">
        <h1 class="h2">${product.name}</h1>
        <p class="fs-3 fw-bold">${formatPrice(product.price)}</p>
        <p>${product.description}</p>
        <ul>
          <li>Size: 100 ml</li>
          <li>Type: Eau de Parfum</li>
          <li>Notes: ${product.notes}</li>
        </ul>
        <div class="mb-3">
          <label for="quantity" class="form-label fw-bold">Quantity</label>
          <input type="number" id="quantity" class="form-control quantity-input" value="1" min="1" max="10">
        </div>
        <button class="btn btn-dark btn-lg w-100" id="add-detail">Add to Cart</button>
      </div>`;

    document.getElementById("add-detail").addEventListener("click", function () {
      let qty = parseInt(document.getElementById("quantity").value, 10);
      if (isNaN(qty) || qty < 1) qty = 1;
      if (qty > 10) qty = 10;
      addToCart(product, qty);
      flashAdded(this);
    });
  } catch (error) {
    showStatus("Sorry, the product could not be loaded. " + error.message, true);
  }
}

initHome();
initProduct();