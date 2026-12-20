// layout.js: the header (announcement bar + navbar) and the footer are written ONCE here
// and put into every page. Each page only has two empty placeholders:
//   <div id="site-header"></div>   and   <div id="site-footer"></div>
// Load this file FIRST, before cart.js and auth.js, because they look for
// elements (.cart-count, #auth-item) that are created here.

// the Home link is highlighted only on the home page: <body data-page="home">
const homeActive = document.body.dataset.page === "home" ? " active" : "";

const headerHTML = `
  <div class="announcement text-center py-2">
    Free delivery on orders above Rs. 5,000
  </div>

  <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
    <div class="container">

      <a class="navbar-brand fw-bold" href="index.html">Scents n Stories</a>

      <!-- cart link on phones: the number inside .cart-count is updated by cart.js -->
      <a href="cart.html" class="cart-link text-white text-decoration-none ms-auto me-3 d-lg-none">
        &#128722; <span class="badge bg-light text-dark cart-count">0</span>
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
              data-bs-target="#mainMenu" aria-controls="mainMenu"
              aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="mainMenu">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item"><a class="nav-link${homeActive}" href="index.html">Home</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#products">Men</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#products">Women</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#products">Unisex</a></li>
          <li class="nav-item"><a class="nav-link" href="index.html#about">About Us</a></li>
          <li class="nav-item"><a class="nav-link" href="#contact">Contact</a></li>
          <li class="nav-item" id="auth-item"><a class="nav-link" href="login.html">Login</a></li>
        </ul>

        <form class="d-flex me-lg-3" role="search">
          <input class="form-control me-2" type="search" placeholder="Search perfumes...">
          <button class="btn btn-outline-light" type="submit">Search</button>
        </form>

        <!-- cart link on desktop -->
        <a href="cart.html" class="cart-link text-white text-decoration-none d-none d-lg-inline">
          &#128722; <span class="badge bg-light text-dark cart-count">0</span>
        </a>
      </div>

    </div>
  </nav>
`;

const footerHTML = `
  <footer id="contact" class="bg-dark text-white pt-5 pb-3">
    <div class="container">
      <div class="row g-4">
        <div class="col-12 col-md-4">
          <h5>Scents n Stories</h5>
          <p>Perfumes that tell your story.</p>
        </div>
        <div class="col-6 col-md-4">
          <h5>Quick Links</h5>
          <ul class="list-unstyled">
            <li><a href="index.html" class="footer-link">Home</a></li>
            <li><a href="index.html#products" class="footer-link">Shop</a></li>
            <li><a href="cart.html" class="footer-link">Cart</a></li>
          </ul>
        </div>
        <div class="col-6 col-md-4">
          <h5>Contact</h5>
          <ul class="list-unstyled">
            <li>Lahore, Pakistan</li>
            <li>info@example.com</li>
            <li>+92 300 0000000</li>
          </ul>
        </div>
      </div>
      <hr>
      <p class="text-center mb-0">&copy; 2026 Scents n Stories. All rights reserved.</p>
    </div>
  </footer>
`;

document.getElementById("site-header").innerHTML = headerHTML;
document.getElementById("site-footer").innerHTML = footerHTML;