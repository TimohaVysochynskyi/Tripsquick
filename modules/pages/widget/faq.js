const qsa = (root, selector) => Array.from((root || document).querySelectorAll(selector));

const qs = (root, selector) => (root || document).querySelector(selector);

const ANIMATION_DURATION_MS = 300;

const animationCleanup = new WeakMap();

const stopAnimation = (panel) => {
  const cleanup = animationCleanup.get(panel);
  if (!cleanup) return;
  cleanup();
  animationCleanup.delete(panel);
};

const animatePanel = (panel, inner, open) => {
  if (!panel || !inner) return;

  stopAnimation(panel);

  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  if (reduceMotion) {
    panel.hidden = !open;
    panel.style.height = open ? "auto" : "0px";
    panel.style.transition = "";
    return;
  }

  panel.hidden = false;
  panel.style.overflow = "hidden";

  const startHeight = open ? 0 : inner.scrollHeight;
  const endHeight = open ? inner.scrollHeight : 0;

  panel.style.height = `${startHeight}px`;
  // Force reflow so the browser picks up the start height before transitioning.
  // eslint-disable-next-line no-unused-expressions
  panel.offsetHeight;

  panel.style.transition = `height ${ANIMATION_DURATION_MS}ms ease`;
  panel.style.height = `${endHeight}px`;

  const onEnd = (event) => {
    if (event.target !== panel) return;
    if (event.propertyName !== "height") return;

    panel.removeEventListener("transitionend", onEnd);
    panel.style.transition = "";

    if (open) {
      panel.style.height = "auto";
    } else {
      panel.style.height = "0px";
      panel.hidden = true;
    }
  };

  panel.addEventListener("transitionend", onEnd);

  animationCleanup.set(panel, () => {
    panel.removeEventListener("transitionend", onEnd);
    panel.style.transition = "";
  });
};

const setExpanded = (item, expanded, { animate = true } = {}) => {
  const trigger = qs(item, "[data-faq-trigger]");
  const panel = qs(item, "[data-faq-panel]");
  const inner = qs(item, "[data-faq-panel-inner]");
  const plus = qs(item, "[data-faq-icon-plus]");
  const minus = qs(item, "[data-faq-icon-minus]");

  if (trigger) trigger.setAttribute("aria-expanded", expanded ? "true" : "false");

  if (panel) {
    if (!animate) {
      stopAnimation(panel);
      panel.hidden = !expanded;
      panel.style.transition = "";
      panel.style.height = expanded ? "auto" : "0px";
    } else {
      animatePanel(panel, inner, expanded);
    }
  }

  if (plus) plus.classList.toggle("hidden", expanded);
  if (minus) minus.classList.toggle("hidden", !expanded);

  item.dataset.expanded = expanded ? "true" : "false";
};

export const initWidget8Faq = () => {
  const root = document.querySelector("[data-widget8-faq]");
  if (!root) return;

  const items = qsa(root, "[data-faq-item]");
  if (!items.length) return;

  const closeAll = ({ animate = true, except = null } = {}) => {
    items.forEach((item) => {
      if (except && item === except) return;
      setExpanded(item, false, { animate });
    });
  };

  items.forEach((item) => {
    const trigger = qs(item, "[data-faq-trigger]");
    if (!trigger) return;

    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      const currentlyExpanded = item.dataset.expanded === "true";

      if (currentlyExpanded) {
        setExpanded(item, false, { animate: true });
        return;
      }

      closeAll({ animate: true, except: item });
      setExpanded(item, true, { animate: true });
    });
  });

  // Initial state: respect markup `data-expanded="true"` for one item.
  const initiallyExpanded = items.find((item) => item.dataset.expanded === "true");
  closeAll({ animate: false });
  if (initiallyExpanded) setExpanded(initiallyExpanded, true, { animate: false });
};
