// Drill 3: live email check with a regular expression

const emailInput = document.getElementById("email");
const message = document.getElementById("message");

// something@something.xx  (no spaces, one @, a dot, at least 2 letters at the end)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

emailInput.addEventListener("input", function () {
  const value = emailInput.value.trim();

  if (value === "") {                               // nothing typed yet: no message
    message.textContent = "";
    message.className = "";
    emailInput.className = "";
    return;
  }

  if (EMAIL_REGEX.test(value)) {
    message.textContent = "\u2713 Valid email address";
    message.className = "ok";
    emailInput.className = "ok-border";
  } else {
    message.textContent = "\u2717 Enter a valid email, for example name@example.com";
    message.className = "bad";
    emailInput.className = "bad-border";
  }
});