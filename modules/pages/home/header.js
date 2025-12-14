const qs = (s) => document.querySelector(s);

export const initHomeHeader = () => {
  const header = qs("#header");
  let headerBlur = false;

  const updateHeader = (force = false) => {
    if (!header) return;
    const active = window.scrollY > 50;
    if (!force && active === headerBlur) return;

    const darkMode = document.documentElement.classList.contains("dark");
    header.classList.toggle("backdrop-blur-md", active);

    if (active) {
      header.classList.remove("bg-white/80");
      header.classList.toggle("bg-white/95", !darkMode);
      header.style.backgroundColor = darkMode ? "rgba(5, 7, 13, 0.95)" : "";
      header.style.boxShadow = darkMode
        ? "0 4px 20px -4px rgba(15,23,42,0.45)"
        : "0 4px 20px -4px rgba(0,0,0,0.1)";
    } else {
      header.classList.add("bg-white/80");
      header.classList.remove("bg-white/95");
      header.style.backgroundColor = "";
      header.style.boxShadow = "none";
    }

    // Update logo based on scroll position and theme
    const logo = header.querySelector('img[alt="Logo"]');
    if (logo) {
      logo.src = darkMode
        ? "./assets/common/logos/logo-light.svg"
        : "./assets/common/logos/logo.svg";
    }

    headerBlur = active;
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  return updateHeader;
};
