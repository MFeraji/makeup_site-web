const mobileMenu = document.querySelector(".mobile-menu");
const body = document.body;
let scrollPosition = 0;

const unlockPageScroll = () => {
  if (!body.classList.contains("menu-open")) {
    return;
  }

  body.classList.remove("menu-open");
  body.style.removeProperty("--menu-scroll-offset");
  window.scrollTo(0, scrollPosition);
};

mobileMenu.addEventListener("toggle", () => {
  if (!mobileMenu.open) {
    unlockPageScroll();
    return;
  }

  scrollPosition = window.scrollY;
  body.style.setProperty("--menu-scroll-offset", `${-scrollPosition}px`);
  body.classList.add("menu-open");
});

mobileMenu.querySelectorAll(".mobile-menu__link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.open = false;
    unlockPageScroll();
  });
});
