// Cart, sign-in, and profile pages

function setupCartPage() {
  var cartItems = document.getElementById("cart-items");

  if (!cartItems) {
    return;
  }

  var summary = document.getElementById("cart-summary");
  var emptyState = document.getElementById("cart-empty");
  var thankYou = document.getElementById("thank-you");
  var emptyIcon = document.getElementById("cart-empty-icon");
  var thankYouIcon = document.getElementById("thank-you-icon");

  if (emptyIcon) {
    emptyIcon.textContent = "Cart";
  }
  if (thankYouIcon) {
    thankYouIcon.textContent = "Done";
  }

  if (emptyState) {
    emptyState.className = "empty-state";
  }
  if (summary) {
    summary.className = "cart-summary is-hidden";
  }
  if (thankYou) {
    thankYou.className = "thank-you is-hidden";
  }

  var checkoutButton = document.getElementById("checkout-btn");

  if (checkoutButton) {
    checkoutButton.onclick = function () {
      if (summary) {
        summary.className = "cart-summary is-hidden";
      }
      if (thankYou) {
        thankYou.className = "thank-you";
      }
    };
  }
}

function setupProfilePage() {
  var profile = document.querySelector(".profile");

  if (!profile) {
    return;
  }

  var avatar = document.getElementById("profile-avatar-icon");
  var emptyIcon = document.getElementById("profile-empty-icon");

  if (avatar) {
    avatar.textContent = "Student";
  }
  if (emptyIcon) {
    emptyIcon.textContent = "Courses";
  }

  var nameText = document.getElementById("profile-name");
  var emailText = document.getElementById("profile-email");
  var countText = document.getElementById("enrolled-count");
  var emptyText = document.getElementById("profile-enrolled-empty");

  if (nameText) {
    nameText.textContent = "Guest User";
  }
  if (emailText) {
    emailText.textContent = "guest@coursehub.local";
  }
  if (countText) {
    countText.textContent = "(0)";
  }
  if (emptyText) {
    emptyText.className = "empty-state";
  }
}

function setupSignInPage() {
  var form = document.getElementById("signin-form");

  if (!form) {
    return;
  }

  var lockIcon = document.getElementById("signin-lock-icon");
  var nameInput = document.getElementById("signin-name");
  var emailInput = document.getElementById("signin-email");
  var passwordInput = document.getElementById("signin-password");
  var errorText = document.getElementById("signin-error");

  if (lockIcon) {
    lockIcon.textContent = "Sign In";
  }

  form.onsubmit = function (event) {
    event.preventDefault();

    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var password = passwordInput.value;

    if (name === "" || email === "" || password === "") {
      errorText.textContent = "Please fill in all fields.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      errorText.textContent = "Please enter a valid email address.";
      return;
    }

    if (password.length < 4) {
      errorText.textContent = "Password must be at least 4 characters.";
      return;
    }

    errorText.textContent = "";
    window.location.href = "profile.html";
  };
}

document.addEventListener("DOMContentLoaded", function () {
  setupCartPage();
  setupProfilePage();
  setupSignInPage();
});
