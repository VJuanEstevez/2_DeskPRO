/**
 * Small DOM helpers shared by every application.
 */

/**
 * @param {string} name sprite symbol id
 * @param {{size?: number, className?: string}} [options]
 */
export function icon(name, options = {}) {
  const size = options.size || 18;
  const className = options.className ? ` ${options.className}` : "";
  // Inline sizing wins over the .icon default declared in global.css.
  return `<svg class="icon${className}" viewBox="0 0 24 24" width="${size}" height="${size}" style="width:${size}px;height:${size}px" aria-hidden="true" focusable="false"><use href="#${name}"></use></svg>`;
}

/**
 * Wraps any text/search input markup with a native clear button. The wrapper
 * keeps the button positioned inside the field without changing the input.
 * @param {string} content input markup (or an .input-with-icon wrapper)
 */
export function clearableInput(content) {
  return `<span class="input-with-clear">${content}<button class="input-clear" type="button" aria-label="Limpiar campo" hidden>${icon(
    "icon-close",
    { size: 14 }
  )}</button></span>`;
}

const TOOLTIP_GAP = 8;
const TOOLTIP_EDGE = 8;

let tooltipNode = null;
let tooltipAnchor = null;
let tooltipDismissBound = false;

function ensureTooltip() {
  if (tooltipNode) return tooltipNode;
  tooltipNode = document.createElement("div");
  tooltipNode.className = "app-tooltip";
  tooltipNode.setAttribute("aria-hidden", "true");
  tooltipNode.hidden = true;
  document.body.appendChild(tooltipNode);
  return tooltipNode;
}

function bindTooltipDismiss() {
  if (tooltipDismissBound) return;
  tooltipDismissBound = true;

  document.addEventListener("pointerdown", (event) => {
    if (!tooltipNode || tooltipNode.hidden) return;
    if (tooltipAnchor && event.target instanceof Node && tooltipAnchor.contains(event.target))
      return;
    hideTooltip();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hideTooltip();
  });
  window.addEventListener("scroll", hideTooltip, true);
  window.addEventListener("resize", hideTooltip);
}

/**
 * Shows the shared, decorative tooltip next to an anchor element.
 * @param {string} text
 * @param {HTMLElement} anchor
 */
export function showTooltip(text, anchor) {
  if (!text || !anchor) return;

  const tooltip = ensureTooltip();
  bindTooltipDismiss();
  tooltip.textContent = text;
  tooltipAnchor = anchor;
  tooltip.hidden = false;

  const anchorRect = anchor.getBoundingClientRect();
  const tipRect = tooltip.getBoundingClientRect();

  const left = Math.min(
    Math.max(TOOLTIP_EDGE, anchorRect.left + anchorRect.width / 2 - tipRect.width / 2),
    Math.max(TOOLTIP_EDGE, window.innerWidth - tipRect.width - TOOLTIP_EDGE)
  );
  let top = anchorRect.top - tipRect.height - TOOLTIP_GAP;
  if (top < TOOLTIP_EDGE) top = anchorRect.bottom + TOOLTIP_GAP;

  tooltip.style.left = `${Math.round(left)}px`;
  tooltip.style.top = `${Math.round(top)}px`;
}

export function hideTooltip() {
  if (tooltipNode) tooltipNode.hidden = true;
  tooltipAnchor = null;
}

/**
 * @param {unknown} value
 */
export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * @returns {string} unique id
 */
export function uid() {
  if (window.crypto && typeof window.crypto.randomUUID === "function")
    return window.crypto.randomUUID();
  return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Formats seconds as m:ss.
 * @param {number} totalSeconds
 */
export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/**
 * Turns a destructive icon button into a two step confirmation, so a single
 * stray click never deletes data.
 * @param {HTMLButtonElement} button
 * @param {{label: string, confirmLabel: string, onConfirm: () => void, timeout?: number}} options
 */
export function armAction(button, options) {
  const timeout = options.timeout || 3000;
  let timer = null;

  const reset = () => {
    window.clearTimeout(timer);
    button.dataset.armed = "false";
    button.setAttribute("aria-label", options.label);
  };

  button.addEventListener("click", () => {
    if (button.dataset.armed === "true") {
      reset();
      options.onConfirm();
      return;
    }
    button.dataset.armed = "true";
    button.setAttribute("aria-label", options.confirmLabel);
    timer = window.setTimeout(reset, timeout);
  });
}

/**
 * Copies text to the clipboard with a legacy fallback.
 * @param {string} text
 * @returns {Promise<void>}
 */
export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  area.remove();
}

/**
 * @param {number} timestamp
 */
export function formatRelativeTime(timestamp) {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "ahora mismo";
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `hace ${days} d`;
  return new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" }).format(
    new Date(timestamp)
  );
}

/**
 * @param {string} isoDate 'YYYY-MM-DD'
 */
export function parseIsoDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * @param {Date} date
 */
export function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const MONOGRAM_COLORS = [
  "#1d4ed8",
  "#6d28d9",
  "#be185d",
  "#b91c1c",
  "#b45309",
  "#047857",
  "#0e7490",
  "#4338ca",
];

/**
 * Builds a self-contained SVG monogram for a saved site. It avoids third-party
 * favicon services (and their cookies) and always resolves offline.
 * @param {string} label
 * @returns {string} data URI
 */
export function siteMonogram(label) {
  const text = String(label || "")
    .replace(/^www\./i, "")
    .trim();
  const initial = (text.match(/[\p{L}\p{N}]/u)?.[0] || "?").toUpperCase();

  let hash = 0;
  for (const character of text) {
    hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  }
  const color = MONOGRAM_COLORS[hash % MONOGRAM_COLORS.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="${color}"/><text x="16" y="16" text-anchor="middle" dominant-baseline="central" fill="#ffffff" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="16" font-weight="700">${initial}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
