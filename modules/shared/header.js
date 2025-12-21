export const initHeader = () => {
  const header = document.querySelector("#header");
  let headerBlur = false;

  const updateHeader = (force = false) => {
    if (!header) return;
    const active = window.scrollY > 50;
    if (!force && active === headerBlur) return;

    const darkMode = document.documentElement.classList.contains("dark");
    const heroHeader = header.dataset.heroHeader === "true";
    const lightThemeOnHeroTop = heroHeader && !darkMode && !active;

    header.classList.toggle("backdrop-blur-md", active);

    if (active) {
      header.classList.toggle("bg-white/95", !darkMode);
      header.style.backgroundColor = darkMode ? "rgba(10, 14, 26, 0.95)" : "";
      header.style.boxShadow = darkMode
        ? "0 4px 20px -4px rgba(15,23,42,0.45)"
        : "0 4px 20px -4px rgba(0,0,0,.1)";
    } else {
      header.classList.remove("bg-white/95");
      header.style.backgroundColor = "";
      header.style.boxShadow = "none";
    }

    const logo = header.querySelector('img[alt="Logo"]');
    if (logo) {
      if (darkMode) {
        logo.src = "./assets/common/logos/logo-light.svg";
      } else if (active) {
        logo.src = "./assets/common/logos/logo.svg";
      } else {
        logo.src = lightThemeOnHeroTop
          ? "./assets/common/logos/logo-light.svg"
          : "./assets/common/logos/logo.svg";
      }
    }

    const navLinks = header.querySelectorAll("nav a");
    navLinks.forEach((link) => {
      // Remove all color classes first
      link.classList.remove(
        "text-white",
        "text-gray-200",
        "text-gray-900",
        "hover:text-white",
        "hover:text-black",
      );

      if (active) {
        // Scrolled header - solid background
        if (darkMode) {
          link.classList.add("text-gray-200", "hover:text-white");
          if (link.classList.contains("font-bold")) {
            link.classList.add("text-white");
          }
        } else {
          link.classList.add("text-gray-900", "hover:text-black");
          if (link.classList.contains("font-bold")) {
            link.classList.add("text-gray-900");
          }
        }
      } else {
        // Top of page - transparent header
        if (darkMode) {
          link.classList.add("text-gray-200", "hover:text-white");
          if (link.classList.contains("font-bold")) {
            link.classList.add("text-white");
          }
        } else if (lightThemeOnHeroTop) {
          link.classList.add("text-white", "hover:text-white");
          if (link.classList.contains("font-bold")) {
            link.classList.add("text-white");
          }
        } else {
          // Light mode at top - use dark text for visibility
          link.classList.add("text-gray-900", "hover:text-black");
          if (link.classList.contains("font-bold")) {
            link.classList.add("text-gray-900");
          }
        }
      }
    });

    const actionButtons = header.querySelectorAll(
      ".hidden.lg\\:flex button, .flex.items-center.gap-4 button",
    );
    actionButtons.forEach((button) => {
      const svgs = button.querySelectorAll("svg");
      // Remove all color classes first
      button.classList.remove("text-white", "text-gray-100", "text-gray-200", "text-gray-900");

      if (active) {
        // Scrolled header - solid background
        button.classList.add(darkMode ? "text-gray-100" : "text-gray-900");
        svgs.forEach((svg) => svg.setAttribute("stroke", "currentColor"));
      } else {
        // Top of page - transparent header
        if (darkMode) {
          button.classList.add("text-gray-200");
        } else if (lightThemeOnHeroTop) {
          button.classList.add("text-white");
        } else {
          // Light mode at top - use dark text for visibility
          button.classList.add("text-gray-900");
        }
        svgs.forEach((svg) => svg.setAttribute("stroke", "currentColor"));
      }

      // Handle SVG color classes directly
      svgs.forEach((svg) => {
        svg.classList.remove("text-white", "text-gray-100", "text-gray-200", "text-gray-900");
        if (active) {
          svg.classList.add(darkMode ? "text-gray-100" : "text-gray-900");
        } else {
          if (darkMode) {
            svg.classList.add("text-gray-200");
          } else {
            svg.classList.add(lightThemeOnHeroTop ? "text-white" : "text-gray-900");
          }
        }
      });

      // Handle text spans inside buttons (e.g., language selector)
      const textSpans = button.querySelectorAll("span");
      textSpans.forEach((span) => {
        span.classList.remove("text-white", "text-gray-100", "text-gray-200", "text-gray-900");
        if (active) {
          span.classList.add(darkMode ? "text-gray-100" : "text-gray-900");
        } else {
          if (darkMode) {
            span.classList.add("text-gray-200");
          } else {
            span.classList.add(lightThemeOnHeroTop ? "text-white" : "text-gray-900");
          }
        }
      });
    });

    const burgerLines = header.querySelectorAll(".burger-line");
    burgerLines.forEach((line) => {
      // Remove all color classes first
      line.classList.remove("bg-white", "bg-gray-100", "bg-gray-900");

      if (active) {
        // Scrolled header - solid background
        line.classList.add(darkMode ? "bg-gray-100" : "bg-gray-900");
      } else {
        // Top of page - transparent header
        if (darkMode) {
          line.classList.add("bg-gray-100");
        } else if (lightThemeOnHeroTop) {
          line.classList.add("bg-white");
        } else {
          // Light mode at top - use dark color for visibility
          line.classList.add("bg-gray-900");
        }
      }
    });

    headerBlur = active;
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
  setTimeout(updateHeader, 100);

  return updateHeader;
};
