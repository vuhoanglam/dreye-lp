import "./styles.css";

const siteHeader = document.querySelector("[data-site-header]");
const menuButton = document.querySelector("[data-menu-button]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
const menuCloseButtons = document.querySelectorAll("[data-menu-close]");
const mobileMenuLinks = document.querySelectorAll("[data-mobile-menu] a");
const searchForm = document.querySelector("[data-search-form]");
const searchToggle = document.querySelector("[data-search-toggle]");
const searchField = document.getElementById("dreye-search-field");

const closeMobileMenu = () => {
  if (!menuButton || !mobileMenu) {
    return;
  }

  menuButton.setAttribute("aria-expanded", "false");
  mobileMenu.dataset.open = "false";
  mobileMenu.setAttribute("aria-hidden", "true");
  document.body.dataset.mobileMenuOpen = "false";
};

const openMobileMenu = () => {
  if (!menuButton || !mobileMenu) {
    return;
  }

  menuButton.setAttribute("aria-expanded", "true");
  mobileMenu.dataset.open = "true";
  mobileMenu.setAttribute("aria-hidden", "false");
  document.body.dataset.mobileMenuOpen = "true";
};

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    if (expanded) {
      closeMobileMenu();
      return;
    }

    openMobileMenu();
  });

  menuCloseButtons.forEach((button) => {
    button.addEventListener("click", closeMobileMenu);
  });

  mobileMenuLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
}

if (searchForm && searchToggle && searchField) {
  searchToggle.addEventListener("click", () => {
    const isActive = searchForm.dataset.active !== "true";
    searchForm.dataset.active = String(isActive);
    searchToggle.setAttribute("aria-expanded", String(isActive));

    if (isActive) {
      searchField.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (searchForm.contains(event.target)) {
      return;
    }

    searchForm.dataset.active = "false";
    searchToggle.setAttribute("aria-expanded", "false");
  });
}

const syncHeaderState = () => {
  if (!siteHeader) {
    return;
  }

  siteHeader.dataset.scrolled = window.scrollY > 24 ? "true" : "false";
};

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1200) {
    closeMobileMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  closeMobileMenu();

  if (searchForm && searchToggle) {
    searchForm.dataset.active = "false";
    searchToggle.setAttribute("aria-expanded", "false");
  }
});
