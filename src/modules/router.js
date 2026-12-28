import { currentRoute } from "./nav.js";

/**
 * Each view is loaded on demand so the initial bundle only ships the dashboard
 * (or the route requested through the hash) instead of every application.
 */
const VIEWS = {
  "": () => import("./dashboard.js"),
  calendar: () => import("./apps/calendar.js"),
  pomodoro: () => import("./apps/pomodoro.js"),
  weather: () => import("./apps/weather.js"),
  todo: () => import("./apps/todo.js"),
  notebook: () => import("./apps/notebook.js"),
  player: () => import("./apps/player.js"),
  favorites: () => import("./apps/favorites.js"),
  password: () => import("./apps/password.js"),
  typography: () => import("./apps/typography.js"),
  color: () => import("./apps/color.js"),
  textgen: () => import("./apps/textgen.js"),
};

const HOME_TITLE = "Dashboard";
const loadedViews = new Map();

let activeCleanup = null;
let firstRender = true;
let renderToken = 0;

/**
 * Resolves the module for a route once and caches the resulting view object.
 * Failed loads are evicted so a later navigation can retry them.
 * @param {string} route
 * @returns {Promise<{meta?: {title?: string}, render: (root: HTMLElement) => unknown}>}
 */
function loadView(route) {
  if (!loadedViews.has(route)) {
    const promise = VIEWS[route]().then((module) => module.default);
    promise.catch(() => loadedViews.delete(route));
    loadedViews.set(route, promise);
  }
  return loadedViews.get(route);
}

/**
 * Starts the hash router on the given root element.
 * @param {HTMLElement} root
 */
export function startRouter(root) {
  const render = async () => {
    const route = currentRoute();
    const key = Object.hasOwn(VIEWS, route) ? route : "";
    const token = ++renderToken;

    if (typeof activeCleanup === "function") activeCleanup();
    activeCleanup = null;
    root.innerHTML = "";

    let view;
    try {
      view = await loadView(key);
    } catch (error) {
      console.error("DeskPRO view failed to load", error);
      if (key === "" || token !== renderToken) return;
      view = await loadView("").catch(() => null);
    }
    if (!view || token !== renderToken) return;

    const app = view.meta || {};
    document.title = `${key ? app.title || HOME_TITLE : HOME_TITLE} · DeskPRO`;

    const dispose = view.render(root);
    activeCleanup = typeof dispose === "function" ? dispose : null;

    if (firstRender) {
      firstRender = false;
      return;
    }
    focusHeading(root);
  };

  window.addEventListener("hashchange", render);
  render();
}

/**
 * Moves the focus to the view heading for keyboard and screen reader users.
 * @param {HTMLElement} root
 */
function focusHeading(root) {
  const heading = root.querySelector("h1");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: false });
}
