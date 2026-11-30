// Home page

function showMessage(text) {
  var oldMessage = document.querySelector(".toast");

  if (oldMessage) {
    oldMessage.remove();
  }

  var message = document.createElement("div");
  message.className = "toast";
  message.textContent = text;
  document.body.appendChild(message);

  window.setTimeout(function () {
    message.className = "toast fade-out";
  }, 2000);

  window.setTimeout(function () {
    if (message.parentNode) {
      message.parentNode.removeChild(message);
    }
  }, 2300);
}

function setupNavigation() {
  var cartIcon = document.getElementById("nav-cart-icon");
  var profileIcon = document.getElementById("nav-profile-icon");
  var menuButton = document.getElementById("hamburger-btn");
  var menu = document.getElementById("navbar-menu");

  if (cartIcon) {
    cartIcon.textContent = "Cart";
  }

  if (profileIcon) {
    profileIcon.textContent = "Profile";
  }

  if (menuButton && menu) {
    menuButton.textContent = "Menu";

    menuButton.onclick = function () {
      if (menu.className === "navbar__menu open") {
        menu.className = "navbar__menu";
        menuButton.textContent = "Menu";
      } else {
        menu.className = "navbar__menu open";
        menuButton.textContent = "Close";
      }
    };
  }
}

function setupHomePage() {
  var grid = document.getElementById("course-grid");
  var searchInput = document.getElementById("search-input");
  var noResults = document.getElementById("no-results");

  if (!grid) {
    return;
  }

  var cards = grid.querySelectorAll(".course-card");
  var iconText = grid.querySelectorAll("[data-icon]");

  for (var icon = 0; icon < iconText.length; icon++) {
    if (iconText[icon].dataset.icon === "person") {
      iconText[icon].textContent = "Teacher:";
    } else if (iconText[icon].dataset.icon === "clock") {
      iconText[icon].textContent = "Time:";
    }
  }

  var addButtons = grid.querySelectorAll('button[data-action="add-to-cart"]');

  for (var i = 0; i < addButtons.length; i++) {
    addButtons[i].onclick = function () {
      var courseCard = this.closest(".course-card");
      var courseName = courseCard.dataset.name;

      showMessage(courseName + " was added to the cart.");
      this.textContent = "Added";
      this.disabled = true;
      this.className = "btn btn--enrolled";
    };
  }

  if (searchInput) {
    searchInput.oninput = function () {
      var searchText = searchInput.value.toLowerCase();
      var visibleCount = 0;

      for (var s = 0; s < cards.length; s++) {
        var cardName = cards[s].querySelector(".course-card__name").textContent;
        cardName = cardName.toLowerCase();

        if (cardName.includes(searchText)) {
          cards[s].className = "course-card";
          visibleCount++;
        } else {
          cards[s].className = "course-card is-hidden";
        }
      }

      if (noResults) {
        if (visibleCount === 0) {
          noResults.className = "no-results";
        } else {
          noResults.className = "no-results is-hidden";
        }
      }
    };
  }
}

document.addEventListener("DOMContentLoaded", function () {
  setupNavigation();
  setupHomePage();
});
