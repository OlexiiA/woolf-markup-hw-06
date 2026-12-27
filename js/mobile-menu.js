const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const menuClose = document.querySelector(".mobile-menu-close");
const desktopLayout = matchMedia("(min-width: 768px)");

function setMenuOpen(isOpen, restoreFocus = true) {
  if (isOpen && desktopLayout.matches) return;
  mobileMenu.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
  pageSections.forEach((section) => (section.inert = isOpen));

  if (isOpen) menuClose.focus();
  else if (restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => setMenuOpen(true));
menuClose.addEventListener("click", () => setMenuOpen(false));

mobileMenu.querySelectorAll(".mobile-menu-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.hash);
    if (!target) return;

    event.preventDefault();
    setMenuOpen(false, false);
    window.location.hash = link.hash;
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });
});

mobileMenu.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
  else trapDialogFocus(event, mobileMenu);
});

desktopLayout.addEventListener("change", (event) => {
  if (event.matches && mobileMenu.classList.contains("is-open")) {
    setMenuOpen(false, false);
    document.querySelector(".header-logo").focus();
  }
});
