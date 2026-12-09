
/* =====================================
   BLACK AURA — INTERACTIONS & EFFECTS
===================================== */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// REVEAL ON SCROLL
const revealElements = $$(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("show"));
}

// CUSTOM CURSOR
const cursorDot = $(".cursor-dot");
const cursorRing = $(".cursor-ring");
const hasFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

let mouseX = -100;
let mouseY = -100;
let ringX = -100;
let ringY = -100;
let cursorVisible = false;

if (hasFinePointer && !reducedMotion) {
  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursorVisible = true;

    cursorDot.style.opacity = "1";
    cursorRing.style.opacity = "1";
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  document.addEventListener("mouseleave", () => {
    cursorVisible = false;
    cursorDot.style.opacity = "0";
    cursorRing.style.opacity = "0";
  });

  document.addEventListener("mouseover", (event) => {
    const target = event.target.closest(
      "a, button, .project-card, .skill-card"
    );
    cursorRing.classList.toggle("hover", !!target);
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;

    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

// 3D PARALLAX
const parallaxShapes = $$(".parallax-shape");
let pointerX = 0;
let pointerY = 0;
let parallaxX = 0;
let parallaxY = 0;

if (hasFinePointer && !reducedMotion) {
  document.addEventListener("mousemove", (event) => {
    pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
  });

  function animateParallax() {
    parallaxX += (pointerX - parallaxX) * 0.035;
    parallaxY += (pointerY - parallaxY) * 0.035;

    parallaxShapes.forEach((shape) => {
      const depth = Number(shape.dataset.depth) || 0.02;
      const moveX = parallaxX * window.innerWidth * depth;
      const moveY = parallaxY * window.innerHeight * depth;

      const rotation = parallaxX * 5;
      shape.style.translate = `${moveX}px ${moveY}px`;
      shape.style.rotate = `${rotation}deg`;
    });

    requestAnimationFrame(animateParallax);
  }

  animateParallax();
}


// HERO 3D POINTER PARALLAX
const hero3D = $(".hero-3d-stage");
if (hero3D && hasFinePointer && !reducedMotion) {
  let targetRX = 0, targetRY = 0, currentRX = 0, currentRY = 0;
  document.addEventListener("mousemove", (event) => {
    const rect = hero3D.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    targetRY = Math.max(-1, Math.min(1, x)) * 12;
    targetRX = Math.max(-1, Math.min(1, -y)) * 10;
  });

  function animateHero3D() {
    currentRX += (targetRX - currentRX) * 0.045;
    currentRY += (targetRY - currentRY) * 0.045;
    hero3D.style.transform = `translateY(-50%) rotateX(${currentRX}deg) rotateY(${currentRY}deg)`;
    requestAnimationFrame(animateHero3D);
  }
  animateHero3D();
}

// 3D GIF BACKDROP POINTER PARALLAX
const gif3D = $(".hero-gif-3d");
if (gif3D && hasFinePointer && !reducedMotion) {
  let gifRX = 0, gifRY = 0, targetGifRX = 0, targetGifRY = 0;
  document.addEventListener("mousemove", (event) => {
    const rect = gif3D.getBoundingClientRect();
    const x = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const y = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    targetGifRY = Math.max(-1, Math.min(1, x)) * 9;
    targetGifRX = Math.max(-1, Math.min(1, -y)) * 7;
  });

  function animateGif3D() {
    gifRX += (targetGifRX - gifRX) * 0.035;
    gifRY += (targetGifRY - gifRY) * 0.035;
    gif3D.style.transform = `translateY(-50%) rotateX(${gifRX}deg) rotateY(${gifRY}deg)`;
    requestAnimationFrame(animateGif3D);
  }
  animateGif3D();
}

// PROJECT / SKILL 3D TILT
if (hasFinePointer && !reducedMotion) {
  const tiltItems = $$(".project-card, .skill-card, .about-image-frame");
  tiltItems.forEach((item) => {
    item.addEventListener("pointermove", (event) => {
      const r = item.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - 0.5;
      const y = (event.clientY - r.top) / r.height - 0.5;
      item.style.setProperty("--tilt-x", `${(-y * 7).toFixed(2)}deg`);
      item.style.setProperty("--tilt-y", `${(x * 9).toFixed(2)}deg`);
      item.style.setProperty("--mx", `${((x + .5) * 100).toFixed(1)}%`);
      item.style.setProperty("--my", `${((y + .5) * 100).toFixed(1)}%`);
      item.classList.add("tilt-active");
    });
    item.addEventListener("pointerleave", () => {
      item.style.setProperty("--tilt-x", "0deg");
      item.style.setProperty("--tilt-y", "0deg");
      item.classList.remove("tilt-active");
    });
  });
}

// PARTICLE BACKGROUND
const particleCanvas = $("#particles");
const particleCtx = particleCanvas.getContext("2d");

let particles = [];
let canvasWidth = 0;
let canvasHeight = 0;
let particleAnimationId = null;
let particleDpr = Math.min(window.devicePixelRatio || 1, 1.5);
let lastParticleFrame = 0;

const particleSettings = {
  desktopCount: 48,
  mobileCount: 20,
  connectionDistance: 112,
  speed: 0.28
};

function resizeParticles() {
  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  particleDpr = Math.min(window.devicePixelRatio || 1, 1.5);

  particleCanvas.width = canvasWidth * particleDpr;
  particleCanvas.height = canvasHeight * particleDpr;
  particleCanvas.style.width = `${canvasWidth}px`;
  particleCanvas.style.height = `${canvasHeight}px`;

  particleCtx.setTransform(
    particleDpr, 0, 0, particleDpr, 0, 0
  );

  const count = canvasWidth < 600
    ? particleSettings.mobileCount
    : particleSettings.desktopCount;

  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    vx: (Math.random() - 0.5) * particleSettings.speed,
    vy: (Math.random() - 0.5) * particleSettings.speed,
    radius: Math.random() * 1.5 + 0.5
  }));
}

function getParticleColor() {
  return document.body.classList.contains("light")
    ? "0, 0, 0"
    : "255, 255, 255";
}

function drawParticles(timestamp = 0) {
  if (!reducedMotion && timestamp && timestamp - lastParticleFrame < 32) {
    particleAnimationId = requestAnimationFrame(drawParticles);
    return;
  }
  lastParticleFrame = timestamp || performance.now();
  particleCtx.clearRect(0, 0, canvasWidth, canvasHeight);

  const color = getParticleColor();
  const maxDistance = particleSettings.connectionDistance;

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
    if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;

    particleCtx.beginPath();
    particleCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    particleCtx.fillStyle = `rgba(${color}, .7)`;
    particleCtx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const other = particles[j];
      const dx = p.x - other.x;
      const dy = p.y - other.y;
      const distance = Math.hypot(dx, dy);

      if (distance < maxDistance) {
        const opacity = (1 - distance / maxDistance) * 0.2;

        particleCtx.beginPath();
        particleCtx.moveTo(p.x, p.y);
        particleCtx.lineTo(other.x, other.y);
        particleCtx.strokeStyle =
          `rgba(${color}, ${opacity})`;
        particleCtx.lineWidth = 0.7;
        particleCtx.stroke();
      }
    }
  }

  if (!reducedMotion) {
    particleAnimationId = requestAnimationFrame(drawParticles);
  }
}

resizeParticles();
drawParticles();

window.addEventListener("resize", () => {
  cancelAnimationFrame(particleAnimationId);
  resizeParticles();
  if (!reducedMotion) drawParticles();
});

// DARK / LIGHT MODE
const themeBtn = $("#themeBtn");
const themeMeta = $('meta[name="theme-color"]');

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light", isLight);

  themeBtn.innerHTML = isLight
    ? `<svg viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.6">
         <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5
         8.5 8.5 0 1 0 20.5 15.5Z"/>
       </svg>`
    : `<svg viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="1.6">
         <circle cx="12" cy="12" r="4"/>
         <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42
         M17.65 17.65l1.42 1.42M2 12h2M20 12h2
         M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>
       </svg>`;

  themeBtn.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode"
  );

  themeMeta.content = isLight ? "#f4f4f4" : "#080808";
}

let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("aura-theme") || "dark";
} catch (error) {
  console.warn("Theme storage unavailable");
}

applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("light")
    ? "dark"
    : "light";

  applyTheme(nextTheme);

  try {
    localStorage.setItem("aura-theme", nextTheme);
  } catch (error) {
    console.warn("Could not save theme");
  }
});

// TYPING TEXT
const typingText = $("#typingText");
const typingWords = [
  "DIGITAL EXPERIENCES.",
  "CREATIVE WEBSITES.",
  "UNIQUE INTERACTIONS."
];

let typingWordIndex = 0;
let typingCharIndex = 0;
let isDeleting = false;

function typeWriter() {
  const word = typingWords[typingWordIndex];

  typingText.textContent = word.substring(0, typingCharIndex);

  if (!isDeleting) {
    typingCharIndex++;

    if (typingCharIndex > word.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1400);
      return;
    }
  } else {
    typingCharIndex--;

    if (typingCharIndex < 0) {
      typingCharIndex = 0;
      isDeleting = false;
      typingWordIndex =
        (typingWordIndex + 1) % typingWords.length;
    }
  }

  setTimeout(typeWriter, isDeleting ? 35 : 75);
}

if (!reducedMotion) {
  typeWriter();
} else {
  typingText.textContent = typingWords[0];
}

// PROJECT CAROUSEL + CATEGORY FILTERS
const carouselTrack = $("#carouselTrack");
const carouselViewport = $("#carouselViewport");
const projectCards = $$(".project-card", carouselTrack);
const projectFilters = $(".project-filter");
const prevProject = $("#prevProject");
const nextProject = $("#nextProject");
const carouselCurrent = $("#carouselCurrent");
const carouselProgress = $("#carouselProgress");
const carouselTotal = $("#carouselTotal");
const projectFilterCount = $("#projectFilterCount");

let currentProject = 0;
let cardsPerPage = 1;
let maxProjectIndex = 0;
let carouselStartX = 0;
let activeProjectFilter = "all";

function getVisibleProjectCards() {
  return projectCards.filter((card) => !card.hidden);
}

function updateCarouselSize() {
  const visibleCards = getVisibleProjectCards();
  const width = window.innerWidth;
  cardsPerPage = activeProjectFilter === "all"
    ? (width <= 600 ? 1 : width <= 850 ? 2 : 3)
    : 1;

  maxProjectIndex = Math.max(0, visibleCards.length - cardsPerPage);
  currentProject = Math.min(currentProject, maxProjectIndex);
  updateCarousel();
}

function updateCarousel() {
  const visibleCards = getVisibleProjectCards();
  carouselTrack.classList.toggle("is-filtered", activeProjectFilter !== "all");

  if (!visibleCards.length) {
    carouselTrack.style.transform = "translateX(0)";
    prevProject.disabled = true;
    nextProject.disabled = true;
    carouselCurrent.textContent = "00";
    if (carouselTotal) carouselTotal.textContent = "00";
    if (carouselProgress) carouselProgress.style.width = "0%";
    if (projectFilterCount) projectFilterCount.textContent = "NO PROJECTS";
    return;
  }

  const cardWidth = visibleCards[0].getBoundingClientRect().width;
  const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
  carouselTrack.style.transform = `translateX(-${currentProject * (cardWidth + gap)}px)`;

  prevProject.disabled = currentProject === 0;
  nextProject.disabled = currentProject >= maxProjectIndex;
  carouselCurrent.textContent = String(currentProject + 1).padStart(2, "0");
  if (carouselTotal) carouselTotal.textContent = String(visibleCards.length).padStart(2, "0");
  if (carouselProgress) {
    const progress = visibleCards.length <= 1 ? 100 : ((currentProject + 1) / visibleCards.length) * 100;
    carouselProgress.style.width = `${progress}%`;
  }
  if (projectFilterCount) {
    projectFilterCount.textContent = `SHOWING ${visibleCards.length} PROJECT${visibleCards.length === 1 ? "" : "S"}`;
  }
}

projectFilters.forEach((button) => {
  button.addEventListener("click", () => {
    activeProjectFilter = button.dataset.projectFilter || "all";
    projectFilters.forEach((filter) => {
      const active = filter === button;
      filter.classList.toggle("active", active);
      filter.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      card.hidden = activeProjectFilter !== "all" && card.dataset.category !== activeProjectFilter;
    });

    currentProject = 0;
    updateCarouselSize();
  });
});

prevProject.addEventListener("click", () => {
  currentProject = Math.max(0, currentProject - 1);
  updateCarousel();
});
nextProject.addEventListener("click", () => {
  currentProject = Math.min(maxProjectIndex, currentProject + 1);
  updateCarousel();
});

carouselViewport.addEventListener("touchstart", (event) => {
  carouselStartX = event.touches[0].clientX;
}, { passive: true });
carouselViewport.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - carouselStartX;
  if (Math.abs(delta) > 45) {
    if (delta < 0 && currentProject < maxProjectIndex) currentProject++;
    else if (delta > 0 && currentProject > 0) currentProject--;
    updateCarousel();
  }
}, { passive: true });

window.addEventListener("resize", updateCarouselSize);
updateCarouselSize();

// Project case-study modal.
(() => {
  const modal = $("#projectModal");
  const closeButton = $("#projectModalClose");
  const modalImage = $("#projectModalImage");
  const modalType = $("#projectModalType");
  const modalStatus = $("#projectModalStatus");
  const modalTitle = $("#projectModalTitle");
  const modalDescription = $("#projectModalDescription");
  const modalTags = $("#projectModalTags");
  const modalAction = $("#projectModalAction");
  let lastTrigger = null;

  if (!modal) return;

  function closeProjectModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("project-modal-open");
    if (lastTrigger) lastTrigger.focus();
  }

  function openProjectModal(card, trigger) {
    const image = card.querySelector(".project-image img");
    const meta = card.querySelector(".project-meta");
    const source = card.querySelector(".project-footer a");
    const title = card.querySelector("h3");
    const description = card.querySelector(":scope > p");
    const status = card.querySelector(".project-status");
    if (!image || !title || !description) return;

    lastTrigger = trigger;
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt || title.textContent.trim();
    modalType.textContent = meta ? meta.firstElementChild.textContent.trim() : "PROJECT";
    modalStatus.textContent = status ? status.textContent.trim() : "SELECTED WORK";
    modalTitle.textContent = title.textContent.trim();
    modalDescription.textContent = description.textContent.trim();
    modalTags.replaceChildren();

    card.querySelectorAll(".project-tags span").forEach((tag) => {
      const chip = document.createElement("span");
      chip.textContent = tag.textContent.trim();
      modalTags.appendChild(chip);
    });

    if (source) {
      modalAction.href = source.getAttribute("href") || "#contact";
      modalAction.replaceChildren(document.createTextNode(source.textContent.replace("↗", "").trim()));
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      modalAction.appendChild(arrow);
      if (source.target === "_blank") {
        modalAction.target = "_blank";
        modalAction.rel = "noopener noreferrer";
        delete modalAction.dataset.closeOnClick;
      } else {
        modalAction.removeAttribute("target");
        modalAction.dataset.closeOnClick = "true";
      }
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("project-modal-open");
    closeButton.focus();
  }

  carouselTrack.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-open]");
    if (!trigger) return;
    const card = trigger.closest(".project-card");
    if (card) openProjectModal(card, trigger);
  });

  closeButton.addEventListener("click", closeProjectModal);
  modal.addEventListener("click", (event) => {
    if (event.target.matches("[data-project-close]")) closeProjectModal();
  });
  modalAction.addEventListener("click", () => {
    if (modalAction.dataset.closeOnClick === "true") closeProjectModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeProjectModal();
    }
  });
})();

// Scroll progress: coalesce scroll events to a single animation frame.
(() => {
  const fill = $("#scrollProgressFill");
  if (!fill) return;
  let scheduled = false;
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    fill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scheduled = false;
  }
  function requestUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateProgress);
    }
  }
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateProgress();
})();

// ACTIVE NAVIGATION
const navLinks = $$(".nav-link");
const pageSections = $$(".section[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  pageSections.forEach((section) => navObserver.observe(section));
}

// MOBILE MENU
const menuBtn = $("#menuBtn");
const navLinksContainer = $("#navLinks");

menuBtn.addEventListener("click", () => {
  const isOpen = navLinksContainer.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.textContent = isOpen ? "×" : "☰";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinksContainer.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "☰";
  });
});

// MUSIC + REAL AUDIO VISUALIZER
const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const musicLabel = $("#musicLabel");
const visualizerWrap = $("#visualizerWrap");
const dockToggle = $("#musicDockToggle");
const visualizerCanvas = $("#visualizer");
const visualizerCtx = visualizerCanvas.getContext("2d");

let audioContext = null;
let analyser = null;
let audioSource = null;
let frequencyData = null;
let visualizerFrame = null;

async function setupAudio() {
  // The music must still work through the native HTML audio element if
  // the optional Web Audio visualizer is unavailable in the browser.
  if (audioContext) {
    try {
      if (audioContext.state === "suspended") await audioContext.resume();
      return Boolean(analyser && audioContext.state === "running");
    } catch (error) {
      console.warn("Audio visualizer could not resume; using native playback.", error);
      return false;
    }
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass || !visualizerCanvas || !visualizerCtx) return false;

  let candidateContext = null;
  let candidateSource = null;

  try {
    candidateContext = new AudioContextClass();

    // Resume inside the click gesture before attaching the media element.
    if (candidateContext.state === "suspended") {
      await candidateContext.resume();
    }
    if (candidateContext.state !== "running") {
      throw new Error("Audio context did not enter the running state");
    }

    const candidateAnalyser = candidateContext.createAnalyser();
    candidateAnalyser.fftSize = 128;
    candidateAnalyser.smoothingTimeConstant = 0.82;

    candidateSource = candidateContext.createMediaElementSource(music);
    candidateSource.connect(candidateAnalyser);
    candidateAnalyser.connect(candidateContext.destination);

    audioContext = candidateContext;
    analyser = candidateAnalyser;
    audioSource = candidateSource;
    frequencyData = new Uint8Array(candidateAnalyser.frequencyBinCount);
    return true;
  } catch (error) {
    console.warn("Audio visualizer unavailable; keeping music playback available.", error);

    // If the media element has already been attached to this context,
    // connect it directly to the speakers as a safe fallback.
    if (candidateSource && candidateContext && candidateContext.state === "running") {
      try {
        candidateSource.disconnect();
        candidateSource.connect(candidateContext.destination);
        audioContext = candidateContext;
        audioSource = candidateSource;
        analyser = null;
        frequencyData = null;
      } catch (fallbackError) {
        console.warn("Direct audio fallback could not be connected.", fallbackError);
        try { await candidateContext.close(); } catch (_) {}
      }
    } else if (candidateContext) {
      try { await candidateContext.close(); } catch (_) {}
    }
    return false;
  }
}

function drawVisualizer() {
  if (!analyser || !frequencyData || !visualizerCanvas || !visualizerCtx) return;

  const width = visualizerCanvas.clientWidth;
  const height = visualizerCanvas.clientHeight;
  if (!width || !height) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  if (
    visualizerCanvas.width !== Math.round(width * dpr) ||
    visualizerCanvas.height !== Math.round(height * dpr)
  ) {
    visualizerCanvas.width = Math.round(width * dpr);
    visualizerCanvas.height = Math.round(height * dpr);
  }

  visualizerCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  visualizerCtx.clearRect(0, 0, width, height);
  analyser.getByteFrequencyData(frequencyData);

  const bars = 28;
  const gap = 3;
  const barWidth = (width - gap * (bars - 1)) / bars;
  const step = Math.max(1, Math.floor(frequencyData.length / bars));
  const lightMode = document.body.classList.contains("light");
  const color = lightMode ? "#111111" : "#1ed760";

  for (let i = 0; i < bars; i++) {
    const value = frequencyData[i * step] / 255;
    const barHeight = Math.max(2, value * height * 0.9);
    const x = i * (barWidth + gap);
    const y = (height - barHeight) / 2;
    visualizerCtx.fillStyle = color;
    visualizerCtx.globalAlpha = 0.35 + value * 0.65;
    visualizerCtx.fillRect(x, y, barWidth, barHeight);
  }

  visualizerCtx.globalAlpha = 1;
  visualizerFrame = requestAnimationFrame(drawVisualizer);
}

function stopVisualizer() {
  if (visualizerFrame !== null) {
    cancelAnimationFrame(visualizerFrame);
    visualizerFrame = null;
  }

  if (visualizerCtx && visualizerCanvas) {
    visualizerCtx.clearRect(0, 0, visualizerCanvas.width, visualizerCanvas.height);
  }
}

function syncMusicButton(isPlaying) {
  musicBtn.classList.toggle("playing", isPlaying);
  musicBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
  musicBtn.setAttribute("aria-pressed", String(isPlaying));
  musicLabel.textContent = isPlaying ? "NOW PLAYING" : "PLAY MUSIC";
  visualizerWrap.classList.toggle("visible", isPlaying);
  if (dockToggle) dockToggle.textContent = isPlaying ? "Ⅱ" : "▶";
}

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    const volumeControl = $("#musicVolume");
    music.muted = false;
    if (volumeControl) {
      music.volume = Math.max(0, Math.min(1, Number(volumeControl.value)));
    }

    // Start both audio unlock attempts directly in the click gesture.
    // Native playback must not wait for Web Audio / visualizer setup.
    let visualizerPromise = Promise.resolve(false);
    try {
      visualizerPromise = setupAudio();
    } catch (visualizerError) {
      console.warn("Audio visualizer unavailable; using native playback.", visualizerError);
    }

    let playPromise;
    try {
      playPromise = music.play();
    } catch (error) {
      playPromise = Promise.reject(error);
    }

    try {
      await playPromise;
      syncMusicButton(true);

      let visualizerReady = false;
      try {
        visualizerReady = await visualizerPromise;
      } catch (visualizerError) {
        console.warn("Continuing without the audio visualizer.", visualizerError);
      }

      if (visualizerReady && analyser && !reducedMotion && !music.paused) {
        stopVisualizer();
        drawVisualizer();
      } else {
        stopVisualizer();
      }
    } catch (error) {
      console.error("Audio playback error:", error);
      syncMusicButton(false);
      musicLabel.textContent = music.error ? "FILE ERROR" : "TAP TO RETRY";
    }
  } else {
    music.pause();
    syncMusicButton(false);
    stopVisualizer();
  }
});

music.addEventListener("play", () => syncMusicButton(true));
music.addEventListener("pause", () => {
  if (music.ended) return;
  syncMusicButton(false);
  stopVisualizer();
});
music.addEventListener("ended", () => {
  syncMusicButton(false);
  stopVisualizer();
});
music.addEventListener("error", () => {
  console.error("Could not load music asset:", music.currentSrc || music.src, music.error);
  syncMusicButton(false);
  musicLabel.textContent = "FILE ERROR";
});
music.addEventListener("canplay", () => {
  if (musicLabel.textContent === "FILE ERROR") {
    musicLabel.textContent = music.paused ? "PLAY MUSIC" : "NOW PLAYING";
  }
});

// Respect browser tab visibility
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(particleAnimationId);
    stopVisualizer();
  } else {
    if (!reducedMotion) drawParticles();
    if (!music.paused && !reducedMotion) drawVisualizer();
  }
});
// Bổ sung hiệu ứng nghiêng khi rê chuột vào các thẻ (Tilt Effect)
document.addEventListener('DOMContentLoaded', () => {
  const tiltElements = document.querySelectorAll('.tilt-effect');

  tiltElements.forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
});

/* =========================================================
   BLACK AURA 2.0 — LIVE PRESENCE / TERMINAL / MUSIC / LOADER
   ========================================================= */

// Discord presence via Lanyard. The account owner must opt in by joining Lanyard.
(() => {
  const card = $("#discordPresence");
  if (!card) return;

  const userId = card.dataset.userId;
  const statusNode = $("#presenceStatus");
  const activityNode = $("#presenceActivity");
  const avatarNode = $("#presenceAvatar");
  const statusNames = {
    online: "ONLINE",
    idle: "IDLE",
    dnd: "DO NOT DISTURB",
    offline: "OFFLINE"
  };

  function setUnavailable(message) {
    card.dataset.status = "offline";
    statusNode.textContent = "STATUS UNAVAILABLE";
    activityNode.textContent = message;
    const setupLink = card.querySelector(".presence-setup");
    if (setupLink) setupLink.hidden = false;
  }

  function renderPresence(presence) {
    if (!presence) return;
    const setupLink = card.querySelector(".presence-setup");
    if (setupLink) setupLink.hidden = true;
    const status = presence.discord_status || "offline";
    card.dataset.status = status;
    statusNode.textContent = statusNames[status] || "OFFLINE";

    const user = presence.discord_user;
    if (user && user.id && user.avatar) {
      const avatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=96`;
      avatarNode.innerHTML = "";
      const image = document.createElement("img");
      image.src = avatarUrl;
      image.alt = "";
      image.loading = "lazy";
      image.onerror = () => { avatarNode.textContent = "A"; };
      avatarNode.appendChild(image);
    }

    if (presence.listening_to_spotify && presence.spotify) {
      activityNode.textContent = `Listening to ${presence.spotify.song} — ${presence.spotify.artist}`;
      return;
    }

    const activities = Array.isArray(presence.activities) ? presence.activities : [];
    const activity = activities.find((item) => item.type !== 4 && item.name);
    if (activity) {
      const verbs = { 0: "Playing", 1: "Streaming", 2: "Listening to", 3: "Watching", 5: "Competing in" };
      activityNode.textContent = `${verbs[activity.type] || "Using"} ${activity.name}`;
    } else {
      activityNode.textContent = status === "offline" ? "Currently offline on Discord" : "Online — no active status";
    }
  }

  async function fetchPresence() {
    try {
      const response = await fetch(`https://api.lanyard.rest/v1/users/${encodeURIComponent(userId)}`, {
        headers: { Accept: "application/json" },
        cache: "no-store"
      });
      if (!response.ok) throw new Error("Presence endpoint unavailable");
      const payload = await response.json();
      if (!payload.success || !payload.data) throw new Error("Account not registered with Lanyard");
      renderPresence(payload.data);
    } catch (error) {
      setUnavailable("Join the Lanyard server to share live Discord status.");
    }
  }

  let socket = null;
  let heartbeatTimer = null;
  let reconnectTimer = null;
  let pollingTimer = null;
  let reconnectDelay = 5000;

  function startRestFallback() {
    if (pollingTimer) return;
    fetchPresence();
    pollingTimer = window.setInterval(fetchPresence, 60000);
  }

  function connectSocket() {
    if (!("WebSocket" in window)) {
      startRestFallback();
      return;
    }
    try {
      socket = new WebSocket("wss://api.lanyard.rest/socket");
    } catch (error) {
      startRestFallback();
      return;
    }

    socket.addEventListener("message", (event) => {
      let packet;
      try { packet = JSON.parse(event.data); } catch (error) { return; }

      if (packet.op === 1) {
        const heartbeatInterval = Number(packet.d && packet.d.heartbeat_interval) || 30000;
        if (socket.readyState === WebSocket.OPEN) {
          socket.send(JSON.stringify({ op: 2, d: { subscribe_to_ids: [userId] } }));
        }
        window.clearInterval(heartbeatTimer);
        heartbeatTimer = window.setInterval(() => {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ op: 3 }));
          }
        }, heartbeatInterval);
        return;
      }

      if (packet.op !== 0 || !packet.d) return;
      if (packet.t === "INIT_STATE") {
        const initial = packet.d[userId];
        if (initial) renderPresence(initial);
      } else if (packet.t === "PRESENCE_UPDATE" && packet.d.user_id === userId) {
        renderPresence(packet.d);
      }
    });

    socket.addEventListener("open", () => {
      reconnectDelay = 5000;
    });

    socket.addEventListener("error", () => {
      startRestFallback();
    });

    socket.addEventListener("close", () => {
      window.clearInterval(heartbeatTimer);
      startRestFallback();
      window.clearTimeout(reconnectTimer);
      reconnectTimer = window.setTimeout(connectSocket, reconnectDelay);
      reconnectDelay = Math.min(reconnectDelay * 1.7, 60000);
    });
  }

  fetchPresence();
  connectSocket();
  window.addEventListener("beforeunload", () => {
    window.clearInterval(heartbeatTimer);
    window.clearInterval(pollingTimer);
    window.clearTimeout(reconnectTimer);
    if (socket) socket.close();
  }, { once: true });
})();

// Lightweight command-line easter egg. All output uses textContent-safe nodes.
(() => {
  const modal = $("#terminalModal");
  const openButton = $("#terminalBtn");
  const closeButton = $("#terminalClose");
  const form = $("#terminalForm");
  const input = $("#terminalInput");
  const output = $("#terminalOutput");
  if (!modal || !form || !input || !output) return;

  const sectionMap = {
    home: "home",
    about: "about",
    journey: "journey",
    projects: "projects",
    skills: "skills",
    contact: "contact"
  };

  function addOutput(text, className = "") {
    const line = document.createElement("p");
    if (className) line.className = className;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function openTerminal() {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("terminal-open");
    window.setTimeout(() => input.focus(), 60);
  }

  function closeTerminal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("terminal-open");
    if (openButton) openButton.focus();
  }

  function runCommand(raw) {
    const command = raw.trim();
    const [name, ...args] = command.split(/\s+/);
    const key = (name || "").toLowerCase();
    if (!key) return;

    addOutput(`aki@black-aura ~ ${command}`, "terminal-command");

    const commands = {
      help: () => {
        addOutput("help       show available commands");
        addOutput("about      learn about Aki");
        addOutput("projects   view selected work");
        addOutput("journey    view the developer journey");
        addOutput("skills     jump to skills");
        addOutput("social     show social profiles");
        addOutput("open <section>  navigate to a section");
        addOutput("music      toggle the soundtrack");
        addOutput("clear      clear terminal output");
      },
      about: () => addOutput("Aki — creative developer exploring web experiences, Discord tools and interaction design."),
      projects: () => addOutput("Selected work: Personal Portfolio · Discord Control · Visual Experiments."),
      journey: () => addOutput("Curiosity → Exploration → Building → BLACK AURA. Use: open journey"),
      skills: () => addOutput("HTML · CSS · JavaScript · GitHub"),
      social: () => {
        addOutput("Discord account 1: 1393847310949290026");
        addOutput("Discord account 2: 1135576893740036227");
        addOutput("GitHub: github.com/bellnoridomi-sys");
      },
      contact: () => { closeTerminal(); document.querySelector("#contact").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); },
      music: () => { if (musicButton) musicButton.click(); addOutput("Soundtrack toggled."); },
      clear: () => { output.innerHTML = ""; },
      whoami: () => addOutput("aki@black-aura — curious by nature, building by choice.")
    };

    if (key === "open") {
      const section = (args[0] || "").toLowerCase();
      if (!sectionMap[section]) {
        addOutput("Unknown section. Try: home, about, journey, projects, skills, contact.");
        return;
      }
      closeTerminal();
      document.getElementById(sectionMap[section]).scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth"
      });
      return;
    }

    if (commands[key]) commands[key]();
    else addOutput(`Command not found: ${key}. Type "help" for commands.`);
  }

  const musicButton = $("#musicBtn");
  openButton && openButton.addEventListener("click", openTerminal);
  closeButton && closeButton.addEventListener("click", closeTerminal);
  modal.addEventListener("click", (event) => {
    if (event.target.matches("[data-terminal-close]")) closeTerminal();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing = target && (target.matches("input, textarea, select") || target.isContentEditable);
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeTerminal();
      return;
    }
    if (!typing && (event.key === "~" || event.key === "`")) {
      event.preventDefault();
      modal.classList.contains("open") ? closeTerminal() : openTerminal();
    }
  });
})();

// Additional player controls share the existing audio element and analyser.
(() => {
  const music = $("#bgMusic");
  const musicButton = $("#musicBtn");
  const dockToggle = $("#musicDockToggle");
  const seek = $("#musicSeek");
  const volume = $("#musicVolume");
  const currentLabel = $("#musicCurrent");
  const durationLabel = $("#musicDuration");
  if (!music || !musicButton) return;

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds) || seconds < 0) return "--:--";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  music.volume = volume ? Number(volume.value) : 0.72;

  function syncPlayer() {
    if (currentLabel) currentLabel.textContent = formatTime(music.currentTime);
    if (durationLabel) durationLabel.textContent = formatTime(music.duration);
    if (seek && Number.isFinite(music.duration) && music.duration > 0 && document.activeElement !== seek) {
      seek.value = String(Math.round((music.currentTime / music.duration) * 1000));
    }
    if (dockToggle) dockToggle.textContent = music.paused ? "▶" : "Ⅱ";
  }

  dockToggle && dockToggle.addEventListener("click", () => musicButton.click());
  volume && volume.addEventListener("input", () => {
    music.volume = Number(volume.value);
  });
  seek && seek.addEventListener("input", () => {
    if (Number.isFinite(music.duration) && music.duration > 0) {
      music.currentTime = (Number(seek.value) / 1000) * music.duration;
      syncPlayer();
    }
  });

  ["loadedmetadata", "timeupdate", "durationchange", "play", "pause", "ended"].forEach((eventName) => {
    music.addEventListener(eventName, syncPlayer);
  });
  syncPlayer();
})();


// Project thumbnails: retain local previews as a fallback if an external image is unavailable.
document.querySelectorAll(".project-image img[data-project-fallback]").forEach((image) => {
  image.addEventListener("error", () => {
    const fallback = image.dataset.projectFallback;
    if (fallback && !image.dataset.fallbackTried) {
      image.dataset.fallbackTried = "true";
      image.src = fallback;
    }
  });
});

// Signal that all synchronous UI initialization completed successfully.
document.documentElement.dataset.appReady = "true";
