/* =========================================================
   BLACK AURA 4.0 — CINEMATIC INTERACTION LAYER
   Progressive enhancement; no blocking loader or autoplay.
   ========================================================= */
(() => {
  "use strict";

  const root = document.documentElement;
  const hero = document.querySelector("#home");
  const navbar = document.querySelector(".navbar");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Keep the light tied to the pointer without running a permanent animation loop.
  if (finePointer && !reducedMotion) {
    let pointerFrame = 0;
    let pointerEvent = null;

    document.addEventListener("pointermove", (event) => {
      pointerEvent = event;
      if (pointerFrame) return;

      pointerFrame = window.requestAnimationFrame(() => {
        if (!pointerEvent) {
          pointerFrame = 0;
          return;
        }

        const x = pointerEvent.clientX;
        const y = pointerEvent.clientY;
        root.style.setProperty("--cinematic-pointer-x", x + "px");
        root.style.setProperty("--cinematic-pointer-y", y + "px");

        if (hero) {
          const rect = hero.getBoundingClientRect();
          const px = Math.max(0, Math.min(100, ((x - rect.left) / rect.width) * 100));
          const py = Math.max(0, Math.min(100, ((y - rect.top) / rect.height) * 100));
          hero.style.setProperty("--hero-pointer-x", px + "%");
          hero.style.setProperty("--hero-pointer-y", py + "%");
        }

        pointerEvent = null;
        pointerFrame = 0;
      });
    }, { passive: true });

    // Localized light response on cards, separate from the existing 3D tilt.
    document.querySelectorAll(".project-card, .skill-card, .contact-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty("--spot-x", Math.max(0, Math.min(100, x)) + "%");
        card.style.setProperty("--spot-y", Math.max(0, Math.min(100, y)) + "%");
      }, { passive: true });
    });
  }

  // Hacker-style decoder: each character scrambles independently, then locks in sequence.
  const decodedName = document.querySelector(".name-decode[data-decode]");
  if (decodedName) {
    const finalName = decodedName.dataset.decode || "AKI";
    decodedName.setAttribute("aria-label", finalName);

    if (reducedMotion) {
      decodedName.textContent = finalName;
      decodedName.classList.add("is-decoded");
    } else {
      const glyphs = Array.from("░▒▓01<>/\\{}[]#$%&!?+=~∆╳");
      const slots = Array.from(finalName).map((character, index) => {
        const node = document.createElement("span");
        node.className = "decode-char is-glitching";
        node.setAttribute("aria-hidden", "true");
        node.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        node.style.setProperty("--decode-index", String(index));
        decodedName.appendChild(node);
        return { character, index, node, locked: false };
      });

      decodedName.replaceChildren(...slots.map((slot) => slot.node));
      decodedName.classList.add("is-decoding");

      const startedAt = performance.now();
      let lastShuffle = 0;

      const decodeFrame = (now) => {
        const elapsed = now - startedAt;

        if (now - lastShuffle >= 42) {
          slots.forEach((slot) => {
            if (slot.locked) return;

            const lockAt = 560 + slot.index * 230;
            if (elapsed >= lockAt) {
              slot.node.textContent = slot.character;
              slot.node.classList.remove("is-glitching");
              slot.node.classList.add("is-locked");
              slot.locked = true;
            } else {
              slot.node.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
            }
          });
          lastShuffle = now;
        }

        if (slots.some((slot) => !slot.locked)) {
          window.requestAnimationFrame(decodeFrame);
        } else {
          window.setTimeout(() => {
            decodedName.classList.remove("is-decoding");
            decodedName.classList.add("is-decoded");
          }, 160);
        }
      };

      window.requestAnimationFrame(decodeFrame);
    }
  }

  // Subtle pointer refraction on liquid-glass music controls.
  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".liquid-glass").forEach((surface) => {
      surface.addEventListener("pointermove", (event) => {
        const rect = surface.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;
        surface.style.setProperty("--liquid-x", Math.max(0, Math.min(100, x)) + "%");
        surface.style.setProperty("--liquid-y", Math.max(0, Math.min(100, y)) + "%");
      }, { passive: true });
    });
  }

  // Stagger scene elements when they enter the viewport.
  const cinematicTargets = document.querySelectorAll(
    ".section-heading, .about-image-wrap, .about-content, .timeline-item, .project-card, .skill-card, .contact-card"
  );

  cinematicTargets.forEach((element, index) => {
    element.classList.add("cinema-target");
    element.style.setProperty("--cinema-delay", ((index % 4) * 85) + "ms");
  });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    cinematicTargets.forEach((element) => element.classList.add("cinema-visible"));
  } else {
    const cinematicObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("cinema-visible");
        cinematicObserver.unobserve(entry.target);
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -6% 0px" });

    cinematicTargets.forEach((element) => cinematicObserver.observe(element));
  }

  // Compact the floating navigation after the opening scene.
  let scrollFrame = 0;
  const updateScrollState = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));
      root.style.setProperty("--cinematic-scroll", progress.toFixed(4));
      if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 28);
      if (hero) hero.style.setProperty("--hero-scroll", (-Math.min(window.scrollY * 0.045, 38) + "px"));
      scrollFrame = 0;
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", updateScrollState, { passive: true });
  updateScrollState();

  // Ctrl/Cmd + K opens the existing terminal; Escape stays handled by script.js.
  document.addEventListener("keydown", (event) => {
    if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
    const target = event.target;
    const typing = target && (
      target.matches("input, textarea, select") || target.isContentEditable
    );
    if (typing) return;

    const modal = document.querySelector("#terminalModal");
    const trigger = document.querySelector("#terminalBtn");
    if (!modal || !trigger) return;

    event.preventDefault();
    if (modal.classList.contains("open")) {
      const close = document.querySelector("#terminalClose");
      if (close) close.click();
    } else {
      trigger.click();
    }
  });

  // Pause the ticker while the page is hidden to save work.
  document.addEventListener("visibilitychange", () => {
    const marquee = document.querySelector(".cinematic-marquee-track");
    if (marquee) marquee.style.animationPlayState = document.hidden ? "paused" : "";
  });
})();
