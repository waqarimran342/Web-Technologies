// auth-pages.js: the login page and the register page
// Sends the form to the API with fetch. Needs auth.js to be loaded first.

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const formError = document.getElementById("form-error");

// after login go back to the page the user came from (only simple page names are allowed)
function nextPage() {
  const next = new URLSearchParams(window.location.search).get("next");
  return /^[a-z-]+\.html$/.test(next || "") ? next : "index.html";
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

// sends the form data to the API, saves the token and redirects
async function sendAuth(url, data, button) {
  formError.hidden = true;
  button.disabled = true;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();

    if (!response.ok) {
      showError(result.error || "Something went wrong.");
      return;
    }
    saveAuth(result.token, result.user);
    window.location.href = nextPage();
  } catch (error) {
    showError("Could not reach the server. Is it running?");
  } finally {
    button.disabled = false;
  }
}

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sendAuth("/api/auth/login", {
      email: loginForm.elements.email.value.trim(),
      password: loginForm.elements.password.value
    }, loginForm.querySelector("button[type=submit]"));
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = registerForm.elements.name.value.trim();
    const email = registerForm.elements.email.value.trim();
    const password = registerForm.elements.password.value;
    const confirm = registerForm.elements.confirm.value;

    // quick checks in the browser (the server checks again)
    if (name.length < 2) return showError("Enter your name (at least 2 characters).");
    if (!EMAIL_REGEX.test(email)) return showError("Enter a valid email address.");
    if (password.length < 6) return showError("Password must be at least 6 characters.");
    if (password !== confirm) return showError("The two passwords do not match.");

    sendAuth("/api/auth/register", { name: name, email: email, password: password },
             registerForm.querySelector("button[type=submit]"));
  });
}