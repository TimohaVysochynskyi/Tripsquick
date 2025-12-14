import { initSwipeToClose } from "./swipe-to-close.js";

const qs = (s) => document.querySelector(s);

export const initMobileNav = () => {
  const btn = qs("#burger-btn");
  const menu = qs("#mobile-menu");
  const close = qs("#close-menu");
  const panel = menu?.querySelector(".mobile-menu-panel");
  if (!btn || !menu || !close) return;

  const body = document.body;

  const open = () => {
    btn.classList.add("burger-active");
    btn.setAttribute("aria-expanded", "true");
    menu.classList.remove("opacity-0", "invisible", "pointer-events-none");
    menu.classList.add("opacity-100");
    panel?.classList.remove("translate-x-full");
    body.classList.add("overflow-hidden");
  };

  const hide = () => {
    btn.classList.remove("burger-active");
    btn.setAttribute("aria-expanded", "false");
    menu.classList.remove("opacity-100");
    menu.classList.add("opacity-0", "invisible", "pointer-events-none");
    panel?.classList.add("translate-x-full");
    body.classList.remove("overflow-hidden");
  };

  btn.addEventListener("click", () =>
    menu.classList.contains("invisible") ? open() : hide()
  );
  close.addEventListener("click", hide);
  menu.addEventListener("click", (e) => {
    if (e.target === menu) hide();
  });

  let sx = 0,
    sy = 0;
  document.addEventListener(
    "touchstart",
    (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    },
    { passive: true }
  );
  document.addEventListener(
    "touchend",
    (e) => {
      if (menu.classList.contains("invisible")) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = Math.abs(e.changedTouches[0].clientY - sy);
      if (dx > 50 && dy < 100) hide();
    },
    { passive: true }
  );

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.classList.contains("invisible")) hide();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) hide();
  });
};

export const initLanguageSelector = () => {
  const overlay = qs("#lang-overlay");
  const sheetMobile = qs("#lang-sheet-mobile");
  const popupDesktop = qs("#lang-popup-desktop");
  const btnMobile = qs("#lang-btn-mobile");
  const btnDesktop = qs("#lang-btn-desktop");
  const currentLangMobile = qs("#current-lang-mobile");
  const currentLangDesktop = qs("#current-lang-desktop");
  const arrowMobile = qs("#lang-arrow-mobile");
  const arrowDesktop = qs("#lang-arrow-desktop");
  const langContainerMobile = qs("#lang-options-mobile");
  const langContainerDesktop = qs("#lang-options-desktop");

  if (!overlay || !sheetMobile || !popupDesktop) return;

  const body = document.body;
  let currentLang = "en";

  const languages = [
    { code: "en", label: "EN", name: "English" },
    { code: "tr", label: "TR", name: "Türkçe" },
    { code: "fr", label: "FR", name: "Français" },
    { code: "de", label: "DE", name: "Deutsch" },
    { code: "zh", label: "ZH", name: "中国人" },
  ];

  const generateLanguageOption = (lang) => {
    return `
      <button
        class="lang-option w-full flex items-center justify-between p-2 pr-4 rounded-full border border-gray-100 shadow-sm hover:bg-gray-50 transition-colors cursor-pointer"
        data-lang="${lang.code}"
        data-label="${lang.label}">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-gray-200 flex items-center justify-center">
            <img src="./assets/languages/${lang.code}.png" alt="${lang.name}" class="w-full h-full object-cover" onerror="this.style.display='none'">
          </div>
          <span class="text-base font-regular">${lang.name}</span>
        </div>
        <div class="radio-btn w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center">
          <div class="radio-dot w-3.5 h-3.5 rounded-full bg-gray-900 hidden"></div>
        </div>
      </button>
    `;
  };

  const renderLanguageOptions = () => {
    const html = languages.map(generateLanguageOption).join("");
    if (langContainerMobile) langContainerMobile.innerHTML = html;
    if (langContainerDesktop) langContainerDesktop.innerHTML = html;
  };

  renderLanguageOptions();

  const openLangSelector = (isMobile) => {
    overlay.classList.remove("opacity-0", "invisible", "pointer-events-none");
    overlay.classList.add("opacity-100");

    if (isMobile) {
      sheetMobile.classList.remove("translate-y-full");
      if (arrowMobile) arrowMobile.style.transform = "rotate(180deg)";
    } else {
      popupDesktop.classList.remove("scale-95", "opacity-0");
      popupDesktop.classList.add("scale-100", "opacity-100");
      if (arrowDesktop) arrowDesktop.style.transform = "rotate(180deg)";
    }

    body.classList.add("overflow-hidden");
    updateSelectedLanguage();
  };

  const closeLangSelector = () => {
    overlay.classList.remove("opacity-100");
    overlay.classList.add("opacity-0", "invisible", "pointer-events-none");
    sheetMobile.classList.add("translate-y-full");
    popupDesktop.classList.remove("scale-100", "opacity-100");
    popupDesktop.classList.add("scale-95", "opacity-0");

    if (arrowMobile) arrowMobile.style.transform = "rotate(0deg)";
    if (arrowDesktop) arrowDesktop.style.transform = "rotate(0deg)";

    body.classList.remove("overflow-hidden");
  };

  const updateSelectedLanguage = () => {
    const allOptions = document.querySelectorAll(".lang-option");
    allOptions.forEach((option) => {
      const radioDot = option.querySelector(".radio-dot");
      const radioBtn = option.querySelector(".radio-btn");
      if (option.dataset.lang === currentLang) {
        radioDot.classList.remove("hidden");
        radioBtn.classList.add("border-gray-900");
        radioBtn.classList.remove("border-gray-300");
      } else {
        radioDot.classList.add("hidden");
        radioBtn.classList.remove("border-gray-900");
        radioBtn.classList.add("border-gray-300");
      }
    });
  };

  const selectLanguage = (lang, label) => {
    currentLang = lang;
    if (currentLangMobile) currentLangMobile.textContent = label;
    if (currentLangDesktop) currentLangDesktop.textContent = label;
    updateSelectedLanguage();
    closeLangSelector();
  };

  btnMobile?.addEventListener("click", () => openLangSelector(true));
  btnDesktop?.addEventListener("click", () => openLangSelector(false));

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLangSelector();
  });

  const langOptions = document.querySelectorAll(".lang-option");
  langOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const lang = option.dataset.lang;
      const label = option.dataset.label;
      selectLanguage(lang, label);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.classList.contains("invisible")) {
      closeLangSelector();
    }
  });

  let wasMobile = window.innerWidth < 1024;
  window.addEventListener("resize", () => {
    const isMobile = window.innerWidth < 1024;
    if (isMobile !== wasMobile && !overlay.classList.contains("invisible")) {
      closeLangSelector();
    }
    wasMobile = isMobile;
  });

  updateSelectedLanguage();

  // Initialize swipe-to-close for mobile language selector
  initSwipeToClose({
    overlay: overlay,
    sheet: sheetMobile,
    onClose: closeLangSelector,
    threshold: 80,
  });
};
