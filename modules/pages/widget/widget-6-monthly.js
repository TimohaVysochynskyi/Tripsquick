const qs = (root, selector) => (root || document).querySelector(selector);
const qsa = (root, selector) => Array.from((root || document).querySelectorAll(selector));

export const initWidget6Monthly = () => {
  const root = qs(document, "[data-widget6-monthly]");
  if (!root) return;

  const track = qs(root, "[data-widget6-track]");
  const slides = qsa(root, "[data-widget6-slide]");
  const prevBtn = qs(root, "[data-widget6-prev]");
  const nextBtn = qs(root, "[data-widget6-next]");
  const indicators = qsa(root, "[data-widget6-indicator]");

  if (!track || slides.length === 0) return;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  const getSlideWidth = () => track.clientWidth || 1;

  const getIndex = () => {
    const width = getSlideWidth();
    return clamp(Math.round(track.scrollLeft / width), 0, slides.length - 1);
  };

  const scrollToIndex = (index) => {
    const width = getSlideWidth();
    const clamped = clamp(index, 0, slides.length - 1);
    track.scrollTo({ left: clamped * width, behavior: "smooth" });
  };

  const setActive = (index) => {
    indicators.forEach((el, i) => {
      el.classList.toggle("bg-white/85", i === index);
      el.classList.toggle("bg-white/25", i !== index);
    });

    if (prevBtn) {
      const atStart = index <= 0;
      prevBtn.disabled = atStart;
      prevBtn.style.opacity = atStart ? "0.6" : "1";
      prevBtn.style.pointerEvents = atStart ? "none" : "auto";
    }

    if (nextBtn) {
      const atEnd = index >= slides.length - 1;
      nextBtn.disabled = atEnd;
      nextBtn.style.opacity = atEnd ? "0.6" : "1";
      nextBtn.style.pointerEvents = atEnd ? "none" : "auto";
    }
  };

  const update = () => setActive(getIndex());

  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      update();
    });
  };

  if (prevBtn) prevBtn.addEventListener("click", () => scrollToIndex(getIndex() - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => scrollToIndex(getIndex() + 1));

  track.addEventListener("scroll", onScroll, { passive: true });

  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      scrollToIndex(getIndex());
      update();
    }, 100);
  });

  requestAnimationFrame(update);
  [50, 150, 350].forEach((delay) => setTimeout(update, delay));
};
