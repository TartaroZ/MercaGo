import { renderHomeView } from "./views/homeView.js";
import { renderFeedView } from "./views/feedView.js";
import { renderStoresView } from "./views/storesView.js";
import { renderProductsView } from "./views/productsView.js";
import { renderProfileView } from "./views/profileView.js";
import { renderNotificationsView } from "./views/notificationsView.js";

const root = document.getElementById("app-root");
const navButtons = document.querySelectorAll(".nav-btn");

const routes = {
  home: renderHomeView,
  feed: renderFeedView,
  stores: renderStoresView,
  products: renderProductsView,
  profile: renderProfileView,
  notifications: renderNotificationsView,
};

function setActiveButton(view) {
  navButtons.forEach((btn) => {
    btn.classList.toggle("nav-btn--active", btn.dataset.view === view);
  });
}

function navigate(view) {
  const render = routes[view] || routes.home;
  root.innerHTML = "";
  root.appendChild(render());
  setActiveButton(view);
}

// Listeners de navegación
navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    navigate(btn.dataset.view);
  });
});

// Vista inicial
navigate("home");
