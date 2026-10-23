const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const closeMenu = document.getElementById("closeMenu");
const navOverlay = document.getElementById("navOverlay");

const navLinks = primaryNav.querySelectorAll(".nav-link");

function openMenu() {
  primaryNav.classList.add("is-open");
  navOverlay.classList.add("is-visible");
  document.body.classList.add("menu-open");

  menuToggle.setAttribute("aria-expanded", "true");
  menuToggle.setAttribute("aria-label", "Close navigation");

  menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';

  closeMenu.focus();
}

function hideMenu({ returnFocus = false } = {}) {
  primaryNav.classList.remove("is-open");
  navOverlay.classList.remove("is-visible");
  document.body.classList.remove("menu-open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");

  menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

  if (returnFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  if (isOpen) {
    hideMenu();
  } else {
    openMenu();
  }
});

closeMenu.addEventListener("click", () => {
  hideMenu({ returnFocus: true });
});

navOverlay.addEventListener("click", () => {
  hideMenu({ returnFocus: true });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hideMenu();

    // Update the active navigation item.
    navLinks.forEach((navLink) => {
      navLink.classList.remove("active");
      navLink.removeAttribute("aria-current");
    });

    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  });
});

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuToggle.getAttribute("aria-expanded") === "true"
  ) {
    hideMenu({ returnFocus: true });
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    hideMenu();
  }
});
