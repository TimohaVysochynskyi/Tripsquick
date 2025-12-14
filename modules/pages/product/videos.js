// Video Player Module
const qs = (s) => document.querySelector(s);
const qsa = (s) => document.querySelectorAll(s);

export const initVideoPlayer = () => {
  const videoCards = qsa(".video-card");
  const videoSlider = qs("#video-slider");
  const prevBtn = qs("#video-prev-btn");
  const nextBtn = qs("#video-next-btn");
  const spacer = qs("#video-slider-spacer");
  const spacerRight = qs("#video-slider-spacer-right");

  if (!videoCards.length || !videoSlider) return;

  const isDesktop = () => window.innerWidth >= 1024;

  // Update spacer width to match max-w-7xl offset
  const updateSpacerWidth = () => {
    if (!spacer || !spacerRight) return;

    const width = window.innerWidth;
    let spacerWidth = 0;
    let sectionPadding;

    // Get section padding based on breakpoint
    if (width >= 1024) {
      sectionPadding = 28; // lg:px-12 = 3rem = 48px
    } else if (width >= 768) {
      sectionPadding = 32; // md:px-8 = 2rem = 32px
    } else if (width >= 640) {
      sectionPadding = 24; // sm:px-6 = 1.5rem = 24px
    } else {
      sectionPadding = 16; // px-4 = 1rem = 16px
    }

    if (width >= 1024) {
      // lg screens - max-w-7xl is 1280px
      const maxWidth = 1280;
      const availableWidth = width - sectionPadding * 2; // viewport minus section padding

      if (availableWidth > maxWidth) {
        // If available width is larger than max-w-7xl, spacer fills the gap
        spacerWidth = (availableWidth - maxWidth - sectionPadding / 2) / 2;
      } else {
        // Otherwise, no spacer needed (content is already centered by padding)
        spacerWidth = 0;
      }
    } else {
      // On smaller screens, no spacer needed
      spacerWidth = 0;
    }

    spacer.style.width = `${spacerWidth}px`;
    spacerRight.style.width = `${spacerWidth}px`;
  };

  // Initialize spacer width
  updateSpacerWidth();

  // Initialize video play/pause controls
  videoCards.forEach((card) => {
    const video = card.querySelector("video");
    const playPauseBtn = card.querySelector(".play-pause-btn");
    const playIcon = card.querySelector(".play-icon");
    const pauseIcon = card.querySelector(".pause-icon");

    if (!video || !playPauseBtn) return;

    playPauseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause(video, playIcon, pauseIcon, playPauseBtn);
    });

    video.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause(video, playIcon, pauseIcon, playPauseBtn);
    });

    video.addEventListener("ended", () => {
      showPlayIcon(playIcon, pauseIcon);
      playPauseBtn.classList.remove("opacity-0");
    });

    video.addEventListener("play", () => pauseOtherVideos(video));
  });

  // Desktop arrow navigation
  if (prevBtn && nextBtn) {
    const scrollToCard = (direction) => {
      const firstCard = videoCards[0];
      if (!firstCard) return;

      const cardWidth = firstCard.offsetWidth;
      const gap = parseInt(window.getComputedStyle(videoSlider).gap) || 16;
      const scrollAmount = cardWidth * 2 + gap;

      videoSlider.scrollBy({
        left: direction === "prev" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    };

    prevBtn.addEventListener("click", () => scrollToCard("prev"));
    nextBtn.addEventListener("click", () => scrollToCard("next"));

    const updateArrows = () => {
      const scrollLeft = Math.round(videoSlider.scrollLeft);
      const maxScroll = videoSlider.scrollWidth - videoSlider.clientWidth;

      const atStart = scrollLeft <= 5;
      const atEnd = scrollLeft >= maxScroll - 5;

      prevBtn.disabled = atStart;
      nextBtn.disabled = atEnd;

      prevBtn.style.opacity = atStart ? "0.3" : "1";
      prevBtn.style.pointerEvents = atStart ? "none" : "auto";

      nextBtn.style.opacity = atEnd ? "0.3" : "1";
      nextBtn.style.pointerEvents = atEnd ? "none" : "auto";
    };

    videoSlider.addEventListener("scroll", updateArrows);

    const initArrows = () => {
      const rect = videoSlider.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        updateArrows();
      } else {
        setTimeout(initArrows, 100);
      }
    };

    // Multiple initialization attempts for reliability
    requestAnimationFrame(initArrows);
    [50, 150, 350, 700, 1200, 2000].forEach((delay) =>
      setTimeout(initArrows, delay)
    );

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) setTimeout(updateArrows, 100);
    });

    const observer = new MutationObserver(() => {
      if (!videoSlider.closest(".hidden")) setTimeout(initArrows, 100);
    });

    const tabContent = videoSlider.closest("section");
    if (tabContent) {
      observer.observe(tabContent, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    // Update arrows and spacer on resize
    let resizeTimeout;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        updateSpacerWidth();
        setTimeout(updateArrows, 50);
      }, 100);
    });
  }
};

const togglePlayPause = (video, playIcon, pauseIcon, playPauseBtn) => {
  if (video.paused) {
    video.play();
    showPauseIcon(playIcon, pauseIcon);
    // Hide button when playing
    playPauseBtn.classList.add("opacity-0");

    // Show button on mouse move
    const card = video.closest(".video-card");
    let hideTimeout;

    const showButton = () => {
      playPauseBtn.classList.remove("opacity-0");
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(() => {
        if (!video.paused) {
          playPauseBtn.classList.add("opacity-0");
        }
      }, 2000);
    };

    card.addEventListener("mousemove", showButton);
    card.addEventListener("touchstart", showButton);
  } else {
    video.pause();
    showPlayIcon(playIcon, pauseIcon);
    // Show button when paused
    playPauseBtn.classList.remove("opacity-0");
  }
};

const showPlayIcon = (playIcon, pauseIcon) => {
  playIcon.classList.remove("hidden");
  pauseIcon.classList.add("hidden");
};

const showPauseIcon = (playIcon, pauseIcon) => {
  playIcon.classList.add("hidden");
  pauseIcon.classList.remove("hidden");
};

const pauseOtherVideos = (currentVideo) => {
  const allVideos = qsa(".video-card video");
  allVideos.forEach((video) => {
    if (video !== currentVideo && !video.paused) {
      video.pause();
      const card = video.closest(".video-card");
      const playIcon = card.querySelector(".play-icon");
      const pauseIcon = card.querySelector(".pause-icon");
      const playPauseBtn = card.querySelector(".play-pause-btn");
      showPlayIcon(playIcon, pauseIcon);
      playPauseBtn.classList.remove("opacity-0");
    }
  });
};
