const menuButton = document.querySelector("[data-menu-button]");
const navigation = document.querySelector("[data-navigation]");

if (menuButton && navigation) {
  const menuLabel = menuButton.textContent;
  const closeLabel = menuButton.dataset.closeLabel || "Close";
  menuButton.addEventListener("click", () => {
    const open = navigation.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? closeLabel : menuLabel;
  });

  navigation.addEventListener("click", (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) return;
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = menuLabel;
  });
}
