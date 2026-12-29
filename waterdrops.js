(() => {
  "use strict";

  const LIGHTBOX_ITEMS = window.promptGallery || (document.body.dataset.project === "parachute" ? [
  {
    "src": "assets/parachute-0.jpg",
    "alt": "Parachute Advansed with coconut and aloe on rippling water",
    "title": "Parachute Advansed",
    "caption": "Parachute Advansed with coconut and aloe on rippling water",
    "initialScale": 1,
    "zoomToggleScale": 2.4,
    "isSvg": false
  },
  {
    "src": "assets/parachute-1.jpg",
    "alt": "Gold cap and bottle detail",
    "title": "Gold cap",
    "caption": "Gold cap and bottle detail",
    "initialScale": 1,
    "zoomToggleScale": 2.4,
    "isSvg": false
  },
  {
    "src": "assets/parachute-2.jpg",
    "alt": "Protein Shampoo label and coconut",
    "title": "Label detail",
    "caption": "Protein Shampoo label and coconut",
    "initialScale": 1,
    "zoomToggleScale": 2.4,
    "isSvg": false
  },
  {
    "src": "assets/parachute-3.jpg",
    "alt": "Overhead view of the bottle with aloe in water",
    "title": "Overhead composition",
    "caption": "Overhead view of the bottle with aloe in water",
    "initialScale": 1,
    "zoomToggleScale": 2.4,
    "isSvg": false
  }
] : document.body.dataset.project === "studiohand" ? [
  {
    "src": "assets/studiohand.webp",
    "title": "Studiohand",
    "caption": "AI-generated concept art of a golden mechanical hand",
    "alt": "AI-generated concept art of a golden mechanical hand",
    "initialScale": 1,
    "zoomToggleScale": 2.5,
    "isSvg": false
  },
  {
    "src": "assets/studiohand-ui.png",
    "title": "Studiohand for Windows",
    "caption": "Studiohand dashboard with 13 programs configured.",
    "alt": "Studiohand dashboard with 13 programs configured.",
    "initialScale": 1,
    "zoomToggleScale": 2.5,
    "isSvg": false
  },
  {
    "src":"assets/studiohand-programs.png","title":"Programs","caption":"11 of 13 programs ready at capture","alt":"Full Studiohand program list","initialScale":1,"zoomToggleScale":2.5,"isSvg":false
  },{
    "src": "assets/studiohand-cubes.webp",
    "title": "Connected tools",
    "caption": "AI-generated concept art for the workflow",
    "alt": "AI-generated concept art for the workflow",
    "initialScale": 1,
    "zoomToggleScale": 2.5,
    "isSvg": false
  }
] : document.body.dataset.project === "car-chase" ? [
    {"src":"assets/shot37.webp","title":"Frame 037","caption":"The Challenger on a wet city street","alt":"The Challenger on a wet city street","initialScale":1,"zoomToggleScale":2.5,"isSvg":false},
    {"src":"assets/shot83.webp","title":"Frame 083","caption":"Rear tracking shot with traffic and reflections","alt":"Rear tracking shot with traffic and reflections","initialScale":1,"zoomToggleScale":2.5,"isSvg":false},
    {"src":"assets/shot147.webp","title":"Frame 147","caption":"Side profile of the Challenger in motion","alt":"Side profile of the Challenger in motion","initialScale":1,"zoomToggleScale":2.5,"isSvg":false},
    {"src":"assets/shot131.webp","title":"Tracking shot","caption":"Low side view with motion blur","alt":"Low side view with motion blur","initialScale":1,"zoomToggleScale":2.5,"isSvg":false},
    {"src":"assets/wire.webp","title":"Wireframe","caption":"Street geometry and vehicle wireframe","alt":"Street geometry and vehicle wireframe","initialScale":1,"zoomToggleScale":2.5,"isSvg":false},
    {"src":"assets/final.webp","title":"Cycles","caption":"Final render of the street and car","alt":"Final render of the street and car","initialScale":1,"zoomToggleScale":2.5,"isSvg":false}
  ] : [
    {
      src: "assets/f_0001.webp",
      title: "Frame 0001",
      caption: "WaterDrops GN · Frame 001 of 300",
      alt: "WaterDrops GN Frame 0001 showing fine procedural condensation beads",
      initialScale: 1,
      zoomToggleScale: 2.5,
      isSvg: false
    },
    {
      src: "assets/f_0170.webp",
      title: "Frame 0170",
      caption: "WaterDrops GN · Frame 170 of 300",
      alt: "WaterDrops GN Frame 0170 showing a red can surrounded by ice and fruit",
      initialScale: 1,
      zoomToggleScale: 2.5,
      isSvg: false
    },
    {
      src: "assets/f_0230.webp",
      title: "Frame 0230",
      caption: "WaterDrops GN · Frame 230 of 300",
      alt: "WaterDrops GN Frame 0230 showing running drops and tapered trails",
      initialScale: 1,
      zoomToggleScale: 2.5,
      isSvg: false
    },
    {
      src: "assets/f_0001.webp",
      title: "Macro 395% · Frame 0001",
      caption: "A closer look at the droplets on the printed label.",
      alt: "Macro 395 percent detail view of Frame 0001 showing refractive water drop geometry",
      initialScale: 3.95,
      zoomToggleScale: 3.95,
      originRatioY: -0.02,
      isSvg: false
    },
    {
      src: "assets/graph.svg",
      title: "Geometry Nodes Map",
      caption: "Simplified layout of the ten stages in my Blender modifier.",
      alt: "WaterDrops GN 10-stage Blender Geometry Nodes graph",
      initialScale: 1,
      zoomToggleScale: 2.75,
      isSvg: true
    }
  ]);
  const MIN_SCALE = 1;
  const MAX_SCALE = 6;
  const ZOOM_STEP = 1.3;
  const SWIPE_THRESHOLD = 48;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  /* --- Hero inline film player --- */
  const heroMedia = document.getElementById("heroMedia");
  const heroPoster = document.getElementById("heroPoster");
  const heroPlayerBar = document.getElementById("heroPlayerBar");
  const heroVideoStage = document.getElementById("heroVideoStage");
  const heroVideo = document.getElementById("heroVideo");
  const heroPlayBtn = document.getElementById("heroPlayBtn");
  const heroReturnBtn = document.getElementById("heroReturnBtn");

  const openHeroVideo = () => {
    if (!heroVideo || !heroPoster || !heroVideoStage || !heroPlayerBar) return;

    heroPoster.hidden = true;
    heroPlayerBar.hidden = false;
    heroVideoStage.hidden = false;
    heroMedia.classList.add("is-playing");

    try {
      heroVideo.currentTime = 0;
    } catch (_) {
      /* ignore seek errors before metadata is loaded */
    }

    const playPromise = heroVideo.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        /* native controls remain visible if autoplay is blocked */
      });
    }

    heroMedia.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "center" });
    heroReturnBtn.focus({ preventScroll: true });
  };

  const closeHeroVideo = (restoreFocus = true) => {
    if (!heroVideo || !heroPoster || !heroVideoStage || !heroPlayerBar) return;

    heroVideo.pause();
    try {
      heroVideo.currentTime = 0;
    } catch (_) {
      /* ignore */
    }

    heroVideoStage.hidden = true;
    heroPlayerBar.hidden = true;
    heroPoster.hidden = false;
    heroMedia.classList.remove("is-playing");

    if (restoreFocus && heroPlayBtn) {
      heroPlayBtn.focus({ preventScroll: true });
    }
  };

  if (heroPlayBtn && heroReturnBtn) {
    heroPoster.addEventListener("click", openHeroVideo);
    heroReturnBtn.addEventListener("click", () => closeHeroVideo(true));
  }

  /* --- Fullscreen accessible lightbox --- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxViewport = document.getElementById("lightboxViewport");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const zoomResetBtn = document.getElementById("zoomResetBtn");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-index]"));

  if (!lightbox || !lightboxImage || !lightboxViewport || triggers.length === 0) {
    return;
  }

  const state = {
    isOpen: false,
    index: 0,
    scale: 1,
    panX: 0,
    panY: 0,
    lastFocused: null,
    loadToken: 0,
    lastTapTime: 0,
    lastTapX: 0,
    lastTapY: 0,
    pointers: new Map(),
    dragOrigin: null,
    swipeOrigin: null,
    pinchOrigin: null
  };

  const getPanBounds = () => {
    const scaledWidth = lightboxImage.offsetWidth * state.scale;
    const scaledHeight = lightboxImage.offsetHeight * state.scale;
    const maxX = Math.max(0, (scaledWidth - lightboxViewport.clientWidth) / 2);
    const maxY = Math.max(0, (scaledHeight - lightboxViewport.clientHeight) / 2);
    return { maxX, maxY };
  };

  const clampPan = () => {
    const { maxX, maxY } = getPanBounds();
    state.panX = clamp(state.panX, -maxX, maxX);
    state.panY = clamp(state.panY, -maxY, maxY);
  };

  const updateZoomUI = () => {
    const pct = Math.round(state.scale * 100);
    zoomResetBtn.textContent = `${pct}%`;
    zoomOutBtn.disabled = state.scale <= MIN_SCALE + 0.01;
    zoomInBtn.disabled = state.scale >= MAX_SCALE - 0.01;
    lightboxViewport.classList.toggle("is-zoomed", state.scale > MIN_SCALE + 0.01);
  };

  const applyTransform = () => {
    clampPan();
    lightboxImage.style.transform =
      `translate3d(${state.panX.toFixed(2)}px, ${state.panY.toFixed(2)}px, 0) scale(${state.scale.toFixed(4)})`;
    updateZoomUI();
  };

  const setZoom = (nextScale, anchorClientX, anchorClientY) => {
    const targetScale = clamp(nextScale, MIN_SCALE, MAX_SCALE);
    const prevScale = state.scale;

    if (Math.abs(targetScale - prevScale) < 0.001) {
      updateZoomUI();
      return;
    }

    if (targetScale <= MIN_SCALE + 0.001) {
      state.scale = MIN_SCALE;
      state.panX = 0;
      state.panY = 0;
      applyTransform();
      return;
    }

    if (typeof anchorClientX === "number" && typeof anchorClientY === "number") {
      const rect = lightboxViewport.getBoundingClientRect();
      const offsetX = anchorClientX - (rect.left + rect.width / 2);
      const offsetY = anchorClientY - (rect.top + rect.height / 2);
      const ratio = targetScale / prevScale;
      state.panX = offsetX - (offsetX - state.panX) * ratio;
      state.panY = offsetY - (offsetY - state.panY) * ratio;
    } else {
      const ratio = targetScale / prevScale;
      state.panX *= ratio;
      state.panY *= ratio;
    }

    state.scale = targetScale;
    applyTransform();
  };

  const resetInteractionState = () => {
    state.pointers.clear();
    state.dragOrigin = null;
    state.swipeOrigin = null;
    state.pinchOrigin = null;
    lightboxViewport.classList.remove("is-dragging");
  };

  const showItem = (rawIndex) => {
    const total = LIGHTBOX_ITEMS.length;
    const nextIndex = ((rawIndex % total) + total) % total;
    const item = LIGHTBOX_ITEMS[nextIndex];
    const token = ++state.loadToken;

    state.index = nextIndex;
    resetInteractionState();

    lightboxCounter.textContent = `${nextIndex + 1} / ${total}`;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.caption;
    lightboxImage.classList.toggle("is-svg", Boolean(item.isSvg));
    lightboxImage.alt = item.alt;

    const applyInitialView = () => {
      if (token !== state.loadToken) return;
      state.scale = item.initialScale || 1;
      state.panX = 0;
      state.panY = 0;
      if (state.scale > 1 && item.originRatioY) {
        const { maxY } = getPanBounds();
        state.panY = -item.originRatioY * maxY * 2;
      }
      applyTransform();
    };

    const sameSource = lightboxImage.getAttribute("src") === item.src;
    if (sameSource && lightboxImage.complete) {
      applyInitialView();
    } else {
      lightboxImage.style.transform = "translate3d(0, 0, 0) scale(1)";
      lightboxImage.onload = () => {
        if (token !== state.loadToken) return;
        requestAnimationFrame(applyInitialView);
      };
      lightboxImage.src = item.src;
      if (lightboxImage.complete) {
        requestAnimationFrame(applyInitialView);
      }
    }
  };

  const stepItem = (delta) => {
    showItem(state.index + delta);
  };

  const openLightbox = (index, triggerEl) => {
    if (heroVideo && !heroVideo.paused) {
      heroVideo.pause();
    }

    state.lastFocused = triggerEl || document.activeElement;
    state.isOpen = true;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    showItem(index);
    lightboxCloseBtn.focus({ preventScroll: true });
  };

  const closeLightbox = () => {
    if (!state.isOpen) return;

    state.isOpen = false;
    resetInteractionState();
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");

    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus({ preventScroll: true });
    }
    state.lastFocused = null;
  };

  const getFocusableElements = () =>
    Array.from(
      lightbox.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number.parseInt(btn.dataset.lightboxIndex || "0", 10);
      openLightbox(Number.isNaN(idx) ? 0 : idx, btn);
    });
  });

  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightboxPrevBtn.addEventListener("click", () => stepItem(-1));
  lightboxNextBtn.addEventListener("click", () => stepItem(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-lightbox-close")) {
      closeLightbox();
    }
  });

  lightboxViewport.addEventListener("click", (event) => {
    if (event.target === lightboxViewport && state.scale <= MIN_SCALE + 0.01) {
      closeLightbox();
    }
  });

  zoomInBtn.addEventListener("click", () => setZoom(state.scale * ZOOM_STEP));
  zoomOutBtn.addEventListener("click", () => setZoom(state.scale / ZOOM_STEP));
  zoomResetBtn.addEventListener("click", () => {
    const item = LIGHTBOX_ITEMS[state.index];
    if (state.scale > MIN_SCALE + 0.01) {
      setZoom(1);
    } else if (item && item.zoomToggleScale > 1) {
      setZoom(item.zoomToggleScale);
    }
  });

  /* Keyboard controls & focus trap */
  document.addEventListener("keydown", (event) => {
    if (!state.isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepItem(1);
      return;
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepItem(-1);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      showItem(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      showItem(LIGHTBOX_ITEMS.length - 1);
      return;
    }

    if (event.key === "+" || event.key === "=") {
      event.preventDefault();
      setZoom(state.scale * ZOOM_STEP);
      return;
    }

    if (event.key === "-" || event.key === "_") {
      event.preventDefault();
      setZoom(state.scale / ZOOM_STEP);
      return;
    }

    if (event.key === "0") {
      event.preventDefault();
      setZoom(1);
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* Wheel zoom anchored at pointer */
  lightboxViewport.addEventListener(
    "wheel",
    (event) => {
      if (!state.isOpen) return;
      event.preventDefault();
      const factor = event.deltaY < 0 ? 1.18 : 1 / 1.18;
      setZoom(state.scale * factor, event.clientX, event.clientY);
    },
    { passive: false }
  );

  /* Double-click zoom toggle */
  lightboxViewport.addEventListener("dblclick", (event) => {
    const item = LIGHTBOX_ITEMS[state.index];
    const target = state.scale > MIN_SCALE + 0.05 ? 1 : (item ? item.zoomToggleScale : 2.5);
    setZoom(target, event.clientX, event.clientY);
  });

  /* Pointer events: drag pan, horizontal swipe & pinch zoom */
  const getDistance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
  const getMidpoint = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

  lightboxViewport.addEventListener("pointerdown", (event) => {
    if (!state.isOpen) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    try {
      lightboxViewport.setPointerCapture(event.pointerId);
    } catch (_) {
      /* ignore capture failure */
    }

    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (state.pointers.size === 1) {
      if (state.scale > MIN_SCALE + 0.01) {
        state.dragOrigin = {
          x: event.clientX,
          y: event.clientY,
          panX: state.panX,
          panY: state.panY
        };
        state.swipeOrigin = null;
        lightboxViewport.classList.add("is-dragging");
      } else {
        state.swipeOrigin = { x: event.clientX, y: event.clientY };
        state.dragOrigin = null;
      }
    } else if (state.pointers.size === 2) {
      const [p1, p2] = Array.from(state.pointers.values());
      const mid = getMidpoint(p1, p2);
      state.pinchOrigin = {
        dist: Math.max(10, getDistance(p1, p2)),
        scale: state.scale,
        midX: mid.x,
        midY: mid.y
      };
      state.dragOrigin = null;
      state.swipeOrigin = null;
      lightboxViewport.classList.remove("is-dragging");
    }
  });

  lightboxViewport.addEventListener("pointermove", (event) => {
    if (!state.pointers.has(event.pointerId)) return;
    state.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (state.pointers.size === 2 && state.pinchOrigin) {
      const [p1, p2] = Array.from(state.pointers.values());
      const dist = Math.max(10, getDistance(p1, p2));
      const mid = getMidpoint(p1, p2);
      const nextScale = state.pinchOrigin.scale * (dist / state.pinchOrigin.dist);
      setZoom(nextScale, mid.x, mid.y);
      return;
    }

    if (state.pointers.size === 1 && state.dragOrigin) {
      state.panX = state.dragOrigin.panX + (event.clientX - state.dragOrigin.x);
      state.panY = state.dragOrigin.panY + (event.clientY - state.dragOrigin.y);
      applyTransform();
    }
  });

  const handlePointerEnd = (event) => {
    const startSwipe = state.swipeOrigin;
    const pointerType = event.pointerType;

    if (state.pointers.has(event.pointerId)) {
      state.pointers.delete(event.pointerId);
    }

    if (state.pointers.size < 2) {
      state.pinchOrigin = null;
    }

    if (state.pointers.size === 0) {
      lightboxViewport.classList.remove("is-dragging");

      if (startSwipe && state.scale <= MIN_SCALE + 0.01) {
        const dx = event.clientX - startSwipe.x;
        const dy = event.clientY - startSwipe.y;
        const absX = Math.abs(dx);
        const absY = Math.abs(dy);

        if (absX > SWIPE_THRESHOLD && absX > absY * 1.25) {
          stepItem(dx < 0 ? 1 : -1);
          return;
        }
      }

      /* Double-tap zoom on touch devices */
      if (pointerType === "touch" && startSwipe) {
        const moved = Math.hypot(event.clientX - startSwipe.x, event.clientY - startSwipe.y);
        if (moved < 16) {
          const now = Date.now();
          const distFromLastTap = Math.hypot(
            event.clientX - state.lastTapX,
            event.clientY - state.lastTapY
          );
          if (now - state.lastTapTime < 300 && distFromLastTap < 36) {
            const item = LIGHTBOX_ITEMS[state.index];
            const target = state.scale > MIN_SCALE + 0.05 ? 1 : (item ? item.zoomToggleScale : 2.5);
            setZoom(target, event.clientX, event.clientY);
            state.lastTapTime = 0;
          } else {
            state.lastTapTime = now;
            state.lastTapX = event.clientX;
            state.lastTapY = event.clientY;
          }
        }
      }

      state.dragOrigin = null;
      state.swipeOrigin = null;
    } else if (state.pointers.size === 1 && state.scale > MIN_SCALE + 0.01) {
      const [remaining] = Array.from(state.pointers.values());
      state.dragOrigin = {
        x: remaining.x,
        y: remaining.y,
        panX: state.panX,
        panY: state.panY
      };
    }
  };

  lightboxViewport.addEventListener("pointerup", handlePointerEnd);
  lightboxViewport.addEventListener("pointercancel", handlePointerEnd);

  window.addEventListener("resize", () => {
    if (state.isOpen) {
      applyTransform();
    }
  });
})();

