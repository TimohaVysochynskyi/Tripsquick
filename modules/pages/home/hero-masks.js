const qs = (s) => document.querySelector(s);

export const initHeroMask = () => {
  const hero = qs("#hero");
  const pathEl = qs("#heroMaskPath");

  if (!hero || !pathEl) return;

  const GAP = 0;
  const build = () => {
    const w = hero.clientWidth,
      h = hero.clientHeight;
    const R =
      window.innerWidth >= 1280 ? 64 : window.innerWidth >= 1024 ? 56 : 32;
    const splitX = Math.round(w * 0.6);
    const notchW = Math.min(Math.max(140, w * 0.04), 260);
    const notchD = Math.min(Math.max(100, h * 0.18), 220);
    const mid = h / 2,
      leftW = splitX,
      rightX = splitX + GAP,
      rightW = w - rightX,
      half = notchW / 2,
      topY = mid - notchD / 2,
      botY = mid + notchD / 2;

    let d = `M0 ${R} Q0 0 ${R} 0 H${leftW - R} Q${leftW} 0 ${leftW} ${R}`;
    d += ` V${topY} Q${leftW} ${topY + 20} ${leftW + half} ${
      mid - 10
    } Q${leftW} ${botY - 20} ${leftW} ${botY} V${h - R} Q${leftW} ${h} ${
      leftW - R
    } ${h} H${R} Q0 ${h} 0 ${h - R} Z`;
    const rx1 = rightX,
      rx2 = rightX + rightW;
    d += ` M${rx1} ${R} Q${rx1} 0 ${rx1 + R} 0 H${
      rx2 - R
    } Q${rx2} 0 ${rx2} ${R} V${h - R} Q${rx2} ${h} ${rx2 - R} ${h} H${
      rx1 + R
    } Q${rx1} ${h} ${rx1} ${h - R} V${botY} Q${rx1} ${botY - 20} ${
      rx1 - half
    } ${mid + 10} Q${rx1} ${topY + 20} ${rx1} ${topY} V${R} Z`;
    pathEl.setAttribute("d", d);
  };

  const ro = new ResizeObserver(build);
  ro.observe(hero);
  window.addEventListener("load", build);
  window.addEventListener("orientationchange", build);
  window.addEventListener("resize", build);
};

export const initExperienceMasks = () => {
  const leftWrap = qs("#exp-left");
  const rightWrap = qs("#exp-right");
  const leftPath = document.getElementById("expMaskLeftPath");
  const rightPath = document.getElementById("expMaskRightPath");

  if (!leftWrap || !rightWrap || !leftPath || !rightPath) return;

  const radiusFor = () =>
    window.innerWidth >= 768 ? 46 : window.innerWidth >= 640 ? 24 : 16;
  const GAP = 0;

  const build = () => {
    const doOne = (wrap, path, invert = false) => {
      const w = wrap.clientWidth,
        h = wrap.clientHeight;
      const R = radiusFor();
      const splitX = Math.round(w * 0.5);
      const notchW = Math.min(Math.max(120, w * 0.1), 220);
      const notchD = Math.min(Math.max(80, h * 0.3), 180);
      const mid = h / 2,
        leftW = splitX,
        rightX = splitX + GAP,
        rightW = w - rightX,
        half = notchW / 2,
        topY = mid - notchD / 2,
        botY = mid + notchD / 2;

      let d = `M0 ${R} Q0 0 ${R} 0 H${leftW - R} Q${leftW} 0 ${leftW} ${R}`;
      d += ` V${topY} Q${leftW} ${topY + 18} ${leftW + half} ${
        mid - 10
      } Q${leftW} ${botY - 18} ${leftW} ${botY} V${h - R} Q${leftW} ${h} ${
        leftW - R
      } ${h} H${R} Q0 ${h} 0 ${h - R} Z`;
      const rx1 = rightX,
        rx2 = rightX + rightW;
      d += ` M${rx1} ${R} Q${rx1} 0 ${rx1 + R} 0 H${
        rx2 - R
      } Q${rx2} 0 ${rx2} ${R} V${h - R} Q${rx2} ${h} ${rx2 - R} ${h} H${
        rx1 + R
      } Q${rx1} ${h} ${rx1} ${h - R}`;
      d += ` V${botY} Q${rx1} ${botY - 18} ${rx1 - half} ${mid + 10} Q${rx1} ${
        topY + 18
      } ${rx1} ${topY} V${R} Z`;
      path.setAttribute("d", d);
    };

    doOne(leftWrap, leftPath, false);
    doOne(rightWrap, rightPath, true);
  };

  const ro1 = new ResizeObserver(build);
  ro1.observe(leftWrap);
  const ro2 = new ResizeObserver(build);
  ro2.observe(rightWrap);
  window.addEventListener("load", build);
  window.addEventListener("orientationchange", build);
  window.addEventListener("resize", build);
};

export const toggleHeroMask = () => {
  const hero = qs("#hero");
  if (!hero) return;
  const desktop = window.innerWidth >= 1024;
  hero.classList.toggle("hero-no-mask", !desktop);
};
