(function () {
  "use strict";

  var GALLERY_ROW_1 = [
    {
      stem: "whisky",
      title: "Whisky Product Visualization",
      description: "Close-up amber glass and condensation study built for commercial product look development.",
      tools: "Blender · Cycles · Compositing",
      hasVideo: false,
      projectId: null,
      alt: "Close-up amber whisky bottle product render"
    },
    {
      stem: "car",
      title: "Car Chase",
      description: "High-speed blue-hour street sequence focusing on wet asphalt reflections, headlights, and dynamic camera rigs.",
      tools: "Blender · Cycles · Compositing",
      hasVideo: true,
      objectPosition: "50% 74%",
      projectId: "car-chase",
      alt: "White sports coupe speeding down a wet city street"
    },
    {
      stem: "can",
      title: "WaterDrops GN",
      description: "Procedural Geometry Nodes condensation system driving droplet distribution, trails, and animation controls.",
      tools: "Blender · Geometry Nodes · Cycles",
      hasVideo: true,
      projectId: "waterdrops",
      alt: "Red beverage can covered in procedural water droplets"
    },
    {
      stem: "temple",
      title: "Temple Corridor",
      description: "Architectural lighting and atmosphere study exploring carved stone geometry and warm directional sunlight.",
      tools: "Blender · Cycles · Look Dev",
      hasVideo: false,
      projectId: null,
      alt: "Sunlit sandstone temple corridor interior"
    },
    {
      stem: "phones",
      title: "Headphone Design",
      description: "Hard-surface product visualization highlighting brushed metals, bevel reflections, and clean studio staging.",
      tools: "Blender · Hard-Surface · Cycles",
      hasVideo: false,
      projectId: null,
      alt: "Studio render of over-ear headphones"
    }
  ];

  var GALLERY_ROW_2 = [
    {
      stem: "aloe",
      title: "Parachute Advansed",
      description: "Organic botanical motion frame combining translucent gel shading, floating droplets, and clean product lighting.",
      tools: "Blender · Simulation · Cycles",
      hasVideo: true,
      projectId: "parachute",
      alt: "Aloe leaves and coconut pieces"
    },
    {
      stem: "rocket",
      title: "Rocket Launch",
      description: "Volumetric plume simulation and dramatic horizon lighting staged for cinematic scale.",
      tools: "Blender · Volumetrics · Compositing",
      hasVideo: false,
      projectId: null,
      alt: "Rocket launching with bright exhaust plume"
    },
    {
      stem: "eye",
      title: "Iris Macro Study",
      description: "Macro eye shading study balancing corneal refraction, fibrous iris detail, and controlled studio reflections.",
      tools: "Blender · Procedural Shaders · Cycles",
      hasVideo: false,
      projectId: null,
      alt: "Extreme close-up render of a human iris"
    },
    {
      stem: "bug",
      title: "Bugatti Automotive Study",
      description: "Automotive look-development and studio lighting showcase built around crisp bodywork reflections.",
      tools: "Blender · Look Dev · Cycles",
      hasVideo: false,
      projectId: null,
      alt: "Cyan Bugatti supercar studio render"
    },
    {
      stem: "studiohand",
      title: "Studiohand",
      description: "AI-generated concept art for Studiohand, my open-source Windows app for creative automation.",
      tools: "Python · Blender Add-on · Automation",
      hasVideo: false, projectId: "studiohand",
      alt: "Gold mechanical hand reaching toward a glass cube"
    }
  ];

  var ALL_GALLERY_ITEMS = GALLERY_ROW_1.concat(GALLERY_ROW_2);

  var PROJECTS = [
    {
      id: "waterdrops",
      num: "01",
      categoryLabel: "Procedural Systems",
      title: "WaterDrops GN",
      image: "assets/can.webp",
      video: "assets/can.mp4",
      alt: "WaterDrops GN procedural condensation rendered on a red beverage can",
      isCar: false,
      isContain: false,
      summary: "Procedural condensation for product shots, from tiny beads to running trails and frost.",
      facts: [
    {
        "label": "Goal",
        "value": "Make a cold drink feel cold in a close-up."
    },
    {
        "label": "Approach",
        "value": "Each drop is geometry, so it refracts the label. The droplets hold briefly before sliding down their own trails."
    },
    {
        "label": "Tools",
        "value": "Blender, Geometry Nodes, Cycles"
    },
    {
        "label": "Result",
        "value": "One modifier with ten stages, a 300-frame loop and separate depth, normals and Cryptomatte passes."
    }
],
      behance: "https://www.behance.net/gallery/259866797/WaterDrops-GN-Procedural-Condensation-in-Blender"
    },
    {
      id: "car-chase",
      num: "02",
      categoryLabel: "Cinematic Animation",
      title: "Car Chase",
      image: "assets/car.webp",
      video: "assets/car.mp4",
      alt: "White coupe speeding down a wet city street in the Car Chase animation",
      isCar: true,
      isContain: false,
      summary: "A rigged muscle car races through a rain-soaked city.",
      facts: [
    {
        "label": "Goal",
        "value": "Convey speed in two shots on a wet city avenue."
    },
    {
        "label": "Approach",
        "value": "I set up the vehicle rig, traffic and cameras, then compared night lighting with a blue-hour sky."
    },
    {
        "label": "Tools",
        "value": "Blender, City Generator, Rigacar, Cycles"
    },
    {
        "label": "Result",
        "value": "A vertical chase sequence. The breakdown separates the Cycles renders from the AI-assisted cover and studio images."
    }
],
      behance: "https://www.behance.net/gallery/259885071/Car-Chase-Rigged-Muscle-Car-in-a-Rain-Soaked-City"
    },
    {
      id: "studiohand",
      num: "03",
      categoryLabel: "Pipeline Development",
      title: "Studiohand",
      image: "assets/studiohand.webp",
      video: null,
      alt: "Studiohand concept art",
      isCar: false,
      isContain: false,
      summary: "One conversation, three programs. A production tool I built for artists.",
      facts: [
    {
        "label": "Goal",
        "value": "Let artists delegate repetitive tasks across their production software."
    },
    {
        "label": "Approach",
        "value": "I built an open-source Windows app that connects AI agents to tools on a PC. Artists choose the folders and programs and can pause the agent."
    },
    {
        "label": "Tools",
        "value": "Python, Blender, FFmpeg, ComfyUI"
    },
    {
        "label": "Result",
        "value": "In this demo a ring moves from Blender to a branded vertical clip and a ComfyUI animation."
    }
],
      behance: "https://www.behance.net/gallery/259782761/Studiohand-AI-agents-that-work-in-your-software"
    },
    {
      id: "parachute",
      num: "04",
      categoryLabel: "Product CGI",
      title: "Parachute",
      image: "assets/bottle.webp",
      video: "assets/aloe.mp4",
      alt: "Parachute shampoo bottle product CGI render",
      isCar: false,
      isContain: false,
      summary: "A product film for Parachute Advansed shampoo, built around coconut and aloe.",
      facts: [
    {
        "label": "Goal",
        "value": "Make the ingredients part of the camera movement."
    },
    {
        "label": "Approach",
        "value": "I animated aloe leaves and coconut pieces passing close to the lens to transition between shots."
    },
    {
        "label": "Tools",
        "value": "Blender, Workbench"
    },
    {
        "label": "Result",
        "value": "A ten-second shampoo film with a matching 251-frame viewport breakdown."
    }
],
      behance: "https://www.behance.net/gallery/259849257/Parachute-Advansed-3D-Product-Film"
    },
    {
      id: "prompt-to-3d",
      num: "05",
      categoryLabel: "AI & Automation",
      title: "Prompt to 3D",
      image: "assets/diagram.webp",
      video: null,
      alt: "Prompt to 3D automated workflow diagram",
      isCar: false,
      isContain: true,
      summary: "A six-stage workflow from a written prompt to a textured 3D asset.",
      facts: [
    {
        "label": "Goal",
        "value": "Turn one object description into a textured 3D prototype."
    },
    {
        "label": "Approach",
        "value": "Generate four views, isolate the object and match scale before reconstructing the mesh and baking texture maps."
    },
    {
        "label": "Tools",
        "value": "ComfyUI, BiRefNet, Pixal3D, Blender"
    },
    {
        "label": "Result",
        "value": "A GLB asset. The case study shows four material variations on the same geometry."
    }
],
      behance: "https://www.behance.net/gallery/259756087/Prompt-to-3D-AI-asset-pipeline-for-Blender-ComfyUI"
    }
  ];

  var lastFocusedEl = null;
  var currentLightboxIndex = 0;
  var currentProjectIndex = 0;

  function findGalleryIndexByStem(stem) {
    for (var i = 0; i < ALL_GALLERY_ITEMS.length; i += 1) {
      if (ALL_GALLERY_ITEMS[i].stem === stem) return i;
    }
    return 0;
  }

  function findProjectIndexById(id) {
    for (var i = 0; i < PROJECTS.length; i += 1) {
      if (PROJECTS[i].id === id) return i;
    }
    return 0;
  }

  function playHoverVideo(video) {
    if (!video) return;
    if (!video.src && video.dataset.src) {
      video.src = video.dataset.src;
    }
    var playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(function () {
          video.classList.add("is-playing");
        })
        .catch(function () {
          video.classList.remove("is-playing");
        });
    } else {
      video.classList.add("is-playing");
    }
  }

  function pauseHoverVideo(video) {
    if (!video) return;
    video.classList.remove("is-playing");
    try {
      video.pause();
    } catch (err) {
      // Ignore pause errors on uninitialized media
    }
  }

  function bindHoverVideoContainer(container) {
    var video = container.querySelector("video.hover-video");
    if (!video) return;
    video.addEventListener("error", function () {
      video.classList.remove("is-playing");
    });
    container.addEventListener("mouseenter", function () {
      playHoverVideo(video);
    });
    container.addEventListener("mouseleave", function () {
      pauseHoverVideo(video);
    });
    container.addEventListener("focusin", function () {
      playHoverVideo(video);
    });
    container.addEventListener("focusout", function () {
      pauseHoverVideo(video);
    });
  }

  /* -------------------------------------------
     Build dual seamless infinite galleries
     ------------------------------------------- */
  function createGalleryGroup(items, isClone) {
    var group = document.createElement("div");
    group.className = "gallery__group";
    if (isClone) {
      group.setAttribute("aria-hidden", "true");
    }

    items.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-tile";
      if (item.stem === "car") {
        btn.classList.add("gallery-tile--car");
      }
      btn.setAttribute("aria-label", "Inspect " + item.title);
      btn.dataset.caption=(item.hasVideo?"▶  ":"↗  ")+item.title;
      if (isClone) {
        btn.setAttribute("tabindex", "-1");
      }

      var img = document.createElement("img");
      img.loading = "lazy";
      img.src = "assets/" + item.stem + ".webp";
      img.alt = isClone ? "" : item.alt;
      img.decoding = "async";
      btn.appendChild(img);

      if (item.hasVideo) {
        var video = document.createElement("video");
        video.className = "hover-video";
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "none";
        video.dataset.src = "assets/" + item.stem + ".mp4";
        video.setAttribute("aria-hidden", "true");
        btn.appendChild(video);
        bindHoverVideoContainer(btn);
      }

      btn.addEventListener("click", function () {
        openLightbox(findGalleryIndexByStem(item.stem));
      });

      group.appendChild(btn);
    });

    return group;
  }

  function initGalleries() {
    var track1 = document.getElementById("gallery-track-1");
    var track2 = document.getElementById("gallery-track-2");
    if (track1) {
      track1.appendChild(createGalleryGroup(GALLERY_ROW_1, false));
      track1.appendChild(createGalleryGroup(GALLERY_ROW_1, true));
    }
    if (track2) {
      track2.appendChild(createGalleryGroup(GALLERY_ROW_2, false));
      track2.appendChild(createGalleryGroup(GALLERY_ROW_2, true));
    }

    // Pause CSS marquee while dragging/touching horizontally
    var viewports = document.querySelectorAll(".gallery__viewport");
    viewports.forEach(function (vp) {
      var pauseTimeout = null;
      vp.addEventListener("touchstart", function () {
        vp.classList.add("is-paused");
        if (pauseTimeout) clearTimeout(pauseTimeout);
      }, { passive: true });
      vp.addEventListener("touchend", function () {
        pauseTimeout = setTimeout(function () {
          vp.classList.remove("is-paused");
        }, 1200);
      }, { passive: true });
    });
  }

  /* -------------------------------------------
     Modal helpers
     ------------------------------------------- */
  function getOpenModal() {
    return document.querySelector(".modal:not([hidden])");
  }

  function showModal(modalEl) {
    var existing = getOpenModal();
    if (existing && existing !== modalEl) {
      hideModal(existing, true);
    } else if (!existing) {
      lastFocusedEl = document.activeElement;
    }

    modalEl.hidden = false;
    document.querySelectorAll("main,body>header,body>footer").forEach(el=>el.inert=true);
    document.body.classList.add("modal-open");

    var closeBtn = modalEl.querySelector(".modal__close");
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function hideModal(modalEl, keepScrollLock) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;

    // Pause any videos inside modal
    var videos = modalEl.querySelectorAll("video");
    videos.forEach(function (v) {
      try {
        v.pause();
      } catch (err) {
        // Ignore
      }
    });

    if (!keepScrollLock && !getOpenModal()) {
      document.body.classList.remove("modal-open");
      document.querySelectorAll("main,body>header,body>footer").forEach(el=>el.inert=false);
      if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }
  }

  /* -------------------------------------------
     Watch Reel Modal
     ------------------------------------------- */
  function initReelModal() {
    var btn = document.getElementById("watch-reel-btn");
    var modal = document.getElementById("reel-modal");
    var video = document.getElementById("reel-video");
    if (!btn || !modal) return;

    btn.addEventListener("click", function () {
      showModal(modal);
      if (video) {
        video.currentTime = 0;
        var p = video.play();
        if (p && typeof p.catch === "function") {
          p.catch(function () {});
        }
      }
    });
  }

  /* -------------------------------------------
     Gallery Lightbox Modal
     ------------------------------------------- */
  function renderLightbox(index) {
    var total = ALL_GALLERY_ITEMS.length;
    currentLightboxIndex = (index + total) % total;
    var item = ALL_GALLERY_ITEMS[currentLightboxIndex];

    var counter = document.getElementById("lightbox-counter");
    var img = document.getElementById("lightbox-img");
    var video = document.getElementById("lightbox-video");
    var title = document.getElementById("lightbox-title");
    var desc = document.getElementById("lightbox-desc");
    var tools = document.getElementById("lightbox-tools");
    var mediaToggle = document.getElementById("lightbox-media-toggle");
    var projectLink = document.getElementById("lightbox-project-link");

    counter.textContent = currentLightboxIndex + 1 + " / " + total;
    title.textContent = item.title;
    desc.textContent = item.description;
    tools.textContent = item.tools;

    img.src = "assets/" + item.stem + ".webp";
    img.alt = item.alt;
    img.hidden = false;

    video.pause();
    video.hidden = true;
    video.removeAttribute("src");
    video.load();

    if (item.hasVideo) {
      mediaToggle.hidden = false;
      mediaToggle.textContent = "Play preview";
      mediaToggle.onclick = function () {
        if (video.hidden) {
          video.src = "assets/" + item.stem + ".mp4";
          img.hidden = true;
          video.hidden = false;
          mediaToggle.textContent = "Show still";
          var p = video.play();
          if (p && typeof p.catch === "function") {
            p.catch(function () {});
          }
        } else {
          video.pause();
          video.hidden = true;
          img.hidden = false;
          mediaToggle.textContent = "Play preview";
        }
      };
    } else {
      mediaToggle.hidden = true;
      mediaToggle.onclick = null;
    }

    if (item.projectId) {
      projectLink.hidden = false;
      projectLink.onclick = function () {
        openProjectModal(findProjectIndexById(item.projectId));
      };
    } else {
      projectLink.hidden = true;
      projectLink.onclick = null;
    }
  }

  function openLightbox(index) {
    var modal = document.getElementById("lightbox-modal");
    if (!modal) return;
    renderLightbox(index);
    showModal(modal);
  }

  function initLightboxControls() {
    var prev = document.getElementById("lightbox-prev");
    var next = document.getElementById("lightbox-next");
    if (prev) {
      prev.addEventListener("click", function () {
        renderLightbox(currentLightboxIndex - 1);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        renderLightbox(currentLightboxIndex + 1);
      });
    }
  }

  /* -------------------------------------------
     Project Detail Modal
     ------------------------------------------- */
  function renderProjectModal(index) {
    var total = PROJECTS.length;
    currentProjectIndex = (index + total) % total;
    var project = PROJECTS[currentProjectIndex];
    if (project.id === "waterdrops" || project.id === "car-chase" || project.id === "studiohand" || project.id === "parachute" || project.id === "prompt-to-3d") {
      hideModal(getOpenModal(), false);
      window.location.assign(project.id + ".html");
      return false;
    }

    var eyebrow = document.getElementById("project-modal-eyebrow");
    var title = document.getElementById("project-modal-title");
    var summary = document.getElementById("project-modal-summary");
    var factsEl = document.getElementById("project-modal-facts");
    var mediaWrap = document.getElementById("project-modal-media");
    var img = document.getElementById("project-modal-img");
    var video = document.getElementById("project-modal-video");
    var videoToggle = document.getElementById("project-modal-video-toggle");
    var behanceLink = document.getElementById("project-modal-behance");

    eyebrow.textContent = project.num + " / " + project.categoryLabel;
    title.textContent = project.title;
    summary.textContent = project.summary;
    behanceLink.href = project.behance;

    mediaWrap.classList.toggle("is-car", Boolean(project.isCar));
    mediaWrap.classList.toggle("is-contain", Boolean(project.isContain));

    img.src = project.image;
    img.alt = project.alt;
    img.hidden = false;

    video.pause();
    video.hidden = true;
    video.removeAttribute("src");
    video.load();

    if (project.video) {
      videoToggle.hidden = false;
      videoToggle.textContent = "Play preview";
      videoToggle.onclick = function () {
        if (video.hidden) {
          video.src = project.video;
          img.hidden = true;
          video.hidden = false;
          videoToggle.textContent = "Show still";
          var p = video.play();
          if (p && typeof p.catch === "function") {
            p.catch(function () {});
          }
        } else {
          video.pause();
          video.hidden = true;
          img.hidden = false;
          videoToggle.textContent = "Play preview";
        }
      };
    } else {
      videoToggle.hidden = true;
      videoToggle.onclick = null;
    }

    factsEl.innerHTML = "";
    project.facts.forEach(function (fact) {
      var wrap = document.createElement("div");
      var dt = document.createElement("dt");
      dt.textContent = fact.label;
      var dd = document.createElement("dd");
      dd.textContent = fact.value;
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      factsEl.appendChild(wrap);
    });
  }

  function openProjectModal(index) {
    var modal = document.getElementById("project-modal");
    if (!modal) return;
    if (renderProjectModal(index) === false) return;
    showModal(modal);
  }

  function initProjectCardsAndFilters() {
    var grid = document.getElementById("projects-grid");
    var cards = document.querySelectorAll(".project-card");
    var pills = document.querySelectorAll(".filter-pill");

    cards.forEach(function (card) {
      var id = card.getAttribute("data-project-id");
      var trigger = card.querySelector(".project-card__trigger");
      bindHoverVideoContainer(card);
      if (trigger && id && !trigger.href) {
        trigger.addEventListener("click", function () {
          openProjectModal(findProjectIndexById(id));
        });
      }
    });

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        var filter = pill.getAttribute("data-filter");
        pills.forEach(function (p) {
          var active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-pressed", active ? "true" : "false");
        });

        if (grid) {
          grid.classList.toggle("is-filtered", filter !== "all");
        }

        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-categories") || "").split(/\s+/);
          var match = filter === "all" || cats.indexOf(filter) !== -1;
          card.hidden = !match;
        });
      });
    });

    var prevBtn = document.getElementById("project-prev");
    var nextBtn = document.getElementById("project-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderProjectModal(currentProjectIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderProjectModal(currentProjectIndex + 1);
      });
    }
  }

  /* -------------------------------------------
     Expertise Rows
     ------------------------------------------- */
  function initExpertiseRows() {
    var buttons = document.querySelectorAll(".expertise-row__btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var action = btn.getAttribute("data-action");
        var target = btn.getAttribute("data-target");
        if (action === "gallery" && target) {
          openLightbox(findGalleryIndexByStem(target));
        } else if (action === "project" && target) {
          openProjectModal(findProjectIndexById(target));
        }
      });
    });
  }

  /* -------------------------------------------
     Resume Dropdown Menu
     ------------------------------------------- */
  function initResumeMenu() {
    document.querySelectorAll('[data-resume-menu]').forEach(menu => {
      const trigger = menu.querySelector('button');
      const dropdown = menu.querySelector('.resume-menu__dropdown');
      const items = Array.from(dropdown.querySelectorAll('a'));
      function setOpen(open) {
        trigger.setAttribute('aria-expanded', String(open));
        dropdown.hidden = !open;
        if (open) items[0].focus({preventScroll:true});
      }
      trigger.addEventListener('click', () => setOpen(dropdown.hidden));
      document.addEventListener('click', e => {
        if (!menu.contains(e.target)) setOpen(false);
      });
      menu.addEventListener('focusout', e => {
        if (!menu.contains(e.relatedTarget)) setOpen(false);
      });
      function closeMenu() {
        setOpen(false);
        trigger.focus({preventScroll:true});
      }
      dropdown.addEventListener('click', closeMenu);
      dropdown.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeMenu();
        if (['ArrowUp','ArrowDown'].includes(e.key)) {
          e.preventDefault();
          const next = items.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
          items[(next + items.length) % items.length].focus();
        }
      });
    });
  }

  /* -------------------------------------------
     Copy Email & Back to Top
     ------------------------------------------- */
  function copyTextFallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (err) {
      // Ignore
    }
    document.body.removeChild(ta);
  }

  function initContactUtilities() {
    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      var timer = null;
      copyBtn.addEventListener("click", function () {
        var email = copyBtn.getAttribute("data-email") || "doleshsao920@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).catch(function () {
            copyTextFallback(email);
          });
        } else {
          copyTextFallback(email);
        }
        copyBtn.textContent = "Copied!";
        copyBtn.classList.add("is-copied");
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          copyBtn.textContent = "Copy email";
          copyBtn.classList.remove("is-copied");
        }, 2000);
      });
    }

    var backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* -------------------------------------------
     Global Modal Close & Keyboard Controls
     ------------------------------------------- */
  function initGlobalModalEvents() {
    document.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", function () {
        var modal = el.closest(".modal");
        if (modal) hideModal(modal, false);
      });
    });

    document.addEventListener("keydown", function (e) {
      var openModal = getOpenModal();
      if (!openModal) return;

      if (e.key === "Escape") {
        e.preventDefault();
        hideModal(openModal, false);
        return;
      }

      if (openModal.id === "lightbox-modal") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          renderLightbox(currentLightboxIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          renderLightbox(currentLightboxIndex + 1);
        }
      } else if (openModal.id === "project-modal") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          renderProjectModal(currentProjectIndex - 1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          renderProjectModal(currentProjectIndex + 1);
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initGalleries();
    initReelModal();
    initLightboxControls();
    initProjectCardsAndFilters();
    initExpertiseRows();
    initResumeMenu();
    initContactUtilities();
    initGlobalModalEvents();
    if (location.hash === "#parachute") location.replace("parachute.html");
    if (location.hash === "#prompt-to-3d") location.replace("prompt-to-3d.html");
    if (location.hash === "#car-chase") location.replace("car-chase.html");
  });
})();

document.addEventListener('DOMContentLoaded',()=>{
 const filters={'#art':'3d-art','#technical':'technical-art','#tools':'tools-pipelines','#work':'all'};
 function followFilter(){
  const f=filters[location.hash];
  if(f){document.querySelector('[data-filter="'+f+'"]').click();document.getElementById('work').scrollIntoView({behavior:'instant'})}
 }
 followFilter();window.addEventListener('hashchange',followFilter);
 document.querySelectorAll('.filter-pill').forEach(p=>p.addEventListener('click',()=>{
  try{history.replaceState(null,'',Object.keys(filters).find(k=>filters[k]===p.dataset.filter))}catch{}
 }));
 document.querySelector('.contact__art').append(document.createElement('i'));
 document.querySelectorAll('.gallery__viewport').forEach(v=>{
  let start,dragged=false;
  v.addEventListener('pointerdown',e=>{
   dragged=false;if(e.pointerType==='mouse'&&e.button===0)start=[e.clientX,v.scrollLeft]
  });
  v.addEventListener('pointermove',e=>{
   if(!start||!e.buttons)return;
   const dx=start[0]-e.clientX;
   if(Math.abs(dx)>5&&!dragged){dragged=true;v.setPointerCapture(e.pointerId)}
   if(dragged)v.scrollLeft=start[1]+dx
  });
  window.addEventListener('pointerup',()=>start=null);
  v.addEventListener('click',e=>{if(dragged&&e.detail){e.stopPropagation();dragged=false}},true)
 });
});


document.addEventListener('DOMContentLoaded',()=>{
 const art=document.querySelector('.contact__art'),left=art.querySelector('img'),right=left.cloneNode();
 left.className='left-hand';right.className='right-hand';right.alt='';left.after(right);
 new IntersectionObserver(([e])=>{if(e.intersectionRatio>.4)art.classList.add('joined');else if(!e.isIntersecting)art.classList.remove('joined')},{threshold:[0,.42]}).observe(art);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 document.querySelectorAll('.gallery__viewport').forEach((v,row)=>{
  const track=v.firstElementChild;
  const span=()=>track.scrollWidth/2;
  let pos=span()*(row?.94:.09),last=0,shown=false,raf;
  v.scrollLeft=pos;
  function tick(ms){
   if(!shown)return;
   if(!motion.matches&&!v.matches(':hover,:focus-within,.is-paused')&&!document.body.classList.contains('modal-open')){
    if(Math.abs(pos-v.scrollLeft)>2)pos=v.scrollLeft;
    pos+=(row?-1:1)*Math.min(ms-last,50)*.033;
    if(pos<0)pos+=span();
    if(pos>=span())pos-=span();
    v.scrollLeft=pos;
   }
   last=ms;raf=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([e])=>{shown=e.isIntersecting;cancelAnimationFrame(raf);if(shown)raf=requestAnimationFrame(tick)}).observe(v);
 });
});
