// auth.js: login state in the browser. Loaded on every page after cart.js.
// The token that the server gives us after login is kept in localStorage.

const TOKEN_KEY = "scents-token";
const USER_KEY = "scents-user";

// one email pattern for the whole site (used by checkout.js and auth-pages.js)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch (error) { return null; }
}

function getUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch (error) { return null; }
}

function saveAuth(token, user) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {}
}

function logout() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch (error) {}
  updateAuthLinks();
}

// the last item in the navbar says Login, or Logout (name) when logged in
function updateAuthLinks() {
  const item = document.getElementById("auth-item");
  if (!item) return;

  const user = getUser();
  const link = document.createElement("a");
  link.className = "nav-link";

  if (getToken() && user) {
    link.href = "#";
    link.textContent = "Logout (" + user.name + ")";    // textContent keeps the name safe
    link.addEventListener("click", function (event) {
      event.preventDefault();
      logout();
      window.location.href = "index.html";
    });
  } else {
    link.href = "login.html";
    link.textContent = "Login";
  }

  item.replaceChildren(link);
}

updateAuthLinks();