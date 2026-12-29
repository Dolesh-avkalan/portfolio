(function () {
  'use strict';

  var NS = 'http://www.w3.org/2000/svg';
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = reduceMQ.matches;

  function el(tag, attrs, parent) {
    var node = document.createElementNS(NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        node.setAttribute(k, attrs[k]);
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function initNetwork() {
    var root = document.getElementById('nx-network');
    if (!root) return;

    var stage = root.querySelector('.nx-stage');
    var svg = root.querySelector('.nx-svg');
    var baseG = root.querySelector('.nx-edges-base');
    var activeG = root.querySelector('.nx-edges-active');
    var particleG = root.querySelector('.nx-particles');
    var hub = root.querySelector('.nx-hub');
    var stepBtns = Array.prototype.slice.call(root.querySelectorAll('.nx-net-step'));
    var agentBtns = Array.prototype.slice.call(root.querySelectorAll('.nx-agent'));
    var pcNodes = Array.prototype.slice.call(root.querySelectorAll('.nx-pc'));
    var toggleBtn = root.querySelector('[data-nx-toggle]');
    var replayBtn = root.querySelector('[data-nx-replay]');
    var statusEl = root.querySelector('[data-nx-status]');
    var stageLabel = root.querySelector('[data-nx-stage-label]');

    var steps = [
      { label: 'Get files', pc: '2', text: 'collecting CAD files from teammate.' },
      { label: 'Clean up shading', pc: '5', text: 'fixing shading in Blender in the background.' },
      { label: 'Save to folder', pc: '7', text: 'saving finished files into My folder.' }
    ];

    var state = {
      step: 0,
      agent: 'Claude',
      paused: reduced,
      phase: 0,
      progress: 0,
      rafId: 0
    };

    var activePaths = { agent: null, pc: null };
    var dots = [];

    function makeCurve(x1, y1, x2, y2, bend) {
      var dy = y2 - y1;
      var c = Math.max(24, Math.abs(dy) * (bend || 0.55));
      return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
        ' C' + x1.toFixed(1) + ' ' + (y1 + c).toFixed(1) +
        ' ' + x2.toFixed(1) + ' ' + (y2 - c).toFixed(1) +
        ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }

    function rectRel(node, ref) {
      var r = node.getBoundingClientRect();
      return {
        cx: r.left - ref.left + r.width / 2,
        top: r.top - ref.top,
        bottom: r.bottom - ref.top
      };
    }

    function drawEdges() {
      var sr = stage.getBoundingClientRect();
      if (!sr.width || !sr.height) return;

      svg.setAttribute('viewBox', '0 0 ' + sr.width + ' ' + sr.height);
      svg.setAttribute('width', sr.width);
      svg.setAttribute('height', sr.height);
      baseG.innerHTML = '';
      activeG.innerHTML = '';
      particleG.innerHTML = '';
      dots = [];

      var hr = rectRel(hub, sr);
      var activeAgentPath = null;
      var activePcPath = null;

      agentBtns.forEach(function (btn) {
        var ar = rectRel(btn, sr);
        var d = makeCurve(ar.cx, ar.bottom, hr.cx, hr.top, 0.55);
        el('path', { d: d, 'class': 'nx-edge-base' }, baseG);
        if (btn.getAttribute('data-agent') === state.agent) {
          el('path', { d: d, 'class': 'nx-edge-glow' }, activeG);
          activeAgentPath = el('path', { d: d, 'class': 'nx-edge-core' }, activeG);
        }
      });

      var currentPc = steps[state.step].pc;
      var donePcs = steps.slice(0, state.step).map(function (s) { return s.pc; });

      pcNodes.forEach(function (node) {
        var id = node.getAttribute('data-pc');
        var pr = rectRel(node, sr);
        var d = makeCurve(hr.cx, hr.bottom, pr.cx, pr.top, 0.5);
        el('path', { d: d, 'class': 'nx-edge-base' }, baseG);
        if (donePcs.indexOf(id) !== -1) {
          el('path', { d: d, 'class': 'nx-edge-done' }, activeG);
        }
        if (id === currentPc) {
          el('path', { d: d, 'class': 'nx-edge-glow' }, activeG);
          activePcPath = el('path', { d: d, 'class': 'nx-edge-core' }, activeG);
        }
      });

      activePaths.agent = activeAgentPath;
      activePaths.pc = activePcPath;

      [
        { key: 'agent', offset: 0 },
        { key: 'agent', offset: 0.5 },
        { key: 'pc', offset: 0.15 },
        { key: 'pc', offset: 0.65 }
      ].forEach(function (cfg) {
        var g = el('g', {}, particleG);
        el('circle', { r: 6.5, 'class': 'nx-particle-halo' }, g);
        el('circle', { r: 2.6, 'class': 'nx-particle-core' }, g);
        dots.push({ el: g, key: cfg.key, offset: cfg.offset });
      });

      positionParticles();
    }

    function positionParticles() {
      dots.forEach(function (item) {
        var path = activePaths[item.key];
        if (!path) return;
        var len = path.getTotalLength();
        var t = reduced ? (item.offset === 0 ? 0.5 : item.offset) : (state.phase + item.offset) % 1;
        var pt = path.getPointAtLength(t * len);
        item.el.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ',' + pt.y.toFixed(1) + ')');
      });
    }

    function renderUI() {
      var cur = steps[state.step];
      stepBtns.forEach(function (btn, i) {
        btn.setAttribute('aria-pressed', i === state.step ? 'true' : 'false');
      });
      agentBtns.forEach(function (btn) {
        btn.setAttribute('aria-pressed', btn.getAttribute('data-agent') === state.agent ? 'true' : 'false');
      });
      pcNodes.forEach(function (node) {
        var id = node.getAttribute('data-pc');
        var stepIdx = steps.findIndex(function (s) { return s.pc === id; });
        node.classList.toggle('is-active', id === cur.pc);
        node.classList.toggle('is-done', stepIdx !== -1 && stepIdx < state.step);
        if (node.tagName === 'BUTTON') {
          node.setAttribute('aria-pressed', id === cur.pc ? 'true' : 'false');
        }
      });

      root.classList.toggle('is-paused', state.paused);
      toggleBtn.textContent = state.paused ? 'Resume' : 'Pause';
      toggleBtn.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
      stageLabel.textContent = 'Stage ' + (state.step + 1) + ' / 3';
      statusEl.textContent = state.agent + ' via Studiohand to PC 0' + cur.pc + ' \u2014 ' + cur.text + (state.paused ? ' (Paused)' : '');
      drawEdges();
    }

    var visible = false, previous = 0;
    function tick(now) {
      state.rafId = 0;
      if (state.paused || !visible) return;
      var dt = Math.min(100, now - previous); previous = now;
      state.phase = (state.phase + dt / 1800) % 1;
      state.progress += dt / 3600;
      if (state.progress >= 1) {
        state.progress = 0;
        state.step = (state.step + 1) % steps.length;
        renderUI();
      } else {
        positionParticles();
      }
      state.rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (visible && !state.paused && !state.rafId) {
        previous = performance.now();
        state.rafId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    }

    stepBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.step = Number(btn.getAttribute('data-step'));
        state.progress = 0;
        state.paused = true;
        stopLoop();
        renderUI();
      });
    });

    pcNodes.forEach(function (node) {
      if (node.tagName !== 'BUTTON') return;
      node.addEventListener('click', function () {
        state.step = Number(node.getAttribute('data-step'));
        state.progress = 0;
        state.paused = true;
        stopLoop();
        renderUI();
      });
    });

    agentBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.agent = btn.getAttribute('data-agent');
        renderUI();
        startLoop();
      });
    });

    toggleBtn.addEventListener('click', function () {
      state.paused = !state.paused;
      renderUI();
      if (state.paused) stopLoop();
      else startLoop();
    });

    replayBtn.addEventListener('click', function () {
      state.step = 0;
      state.progress = 0;
      state.phase = 0;
      state.paused = false;
      renderUI();
      if (state.paused) stopLoop();
      else startLoop();
    });

    if (typeof window.ResizeObserver === 'function') {
      new window.ResizeObserver(drawEdges).observe(stage);
    }
    window.addEventListener('resize', drawEdges);

    if (reduceMQ.addEventListener) {
      reduceMQ.addEventListener('change', function (e) {
        reduced = e.matches;
        if (reduced) {
          state.paused = true;
          stopLoop();
        }
        renderUI();
      });
    }

    renderUI();
    new IntersectionObserver(function(entries) {
      visible = entries[0].isIntersecting;
      if (visible) startLoop(); else stopLoop();
    }).observe(stage);
    window.requestAnimationFrame(drawEdges);
    startLoop();
  }

  function initRender() {
    var root = document.getElementById('nx-render');
    if (!root) return;

    var condBtns = Array.prototype.slice.call(root.querySelectorAll('[data-nx-cond]'));
    var playBtn = root.querySelector('[data-nx-action="play"]');
    var pauseBtn = root.querySelector('[data-nx-action="pause"]');
    var restartBtn = root.querySelector('[data-nx-action="restart"]');
    var statusEl = root.querySelector('[data-nx-rstatus]');
    var lastMessage = '';
    function announce(message) { if (message !== lastMessage) statusEl.textContent = lastMessage = message; }
    var job1 = root.querySelector('[data-nx-job="1"]');
    var job2 = root.querySelector('[data-nx-job="2"]');

    var state = {
      timeAvailable: true,
      running: false,
      p1: 0,
      p2: 0,
      rafId: 0
    };

    function setBar(jobEl, pct, badge, cls) {
      var rounded = Math.round(pct);
      var bar = jobEl.querySelector('.nx-bar');
      var fill = jobEl.querySelector('.nx-bar-fill');
      fill.style.width = rounded + '%';
      bar.setAttribute('aria-valuenow', String(rounded));
      jobEl.querySelector('[data-nx-pct]').textContent = rounded + '%';
      jobEl.querySelector('[data-nx-badge]').textContent = badge;
      jobEl.className = 'nx-job' + (cls ? ' ' + cls : '');
    }

    function renderUI() {
      condBtns.forEach(function (btn) {
        var isAvail = btn.getAttribute('data-nx-cond') === 'available';
        btn.setAttribute('aria-checked', isAvail === state.timeAvailable ? 'true' : 'false');
      });

      var b1 = 'Ready';
      var c1 = '';
      if (state.p1 >= 100) {
        b1 = 'Complete';
        c1 = 'is-done';
      } else if (state.running && state.p1 < 100) {
        b1 = 'Active';
        c1 = 'is-active';
      } else if (state.p1 > 0) {
        b1 = 'Paused';
      }

      var b2 = 'Conditional';
      var c2 = '';
      if (!state.timeAvailable && state.p2 < 100) {
        b2 = 'Skipped';
        c2 = 'is-skipped';
      } else if (state.p2 >= 100) {
        b2 = 'Complete';
        c2 = 'is-done';
      } else if (state.running && state.p1 >= 100 && state.timeAvailable) {
        b2 = 'Active';
        c2 = 'is-active';
      } else if (state.p2 > 0) {
        b2 = 'Paused';
      } else if (state.running && state.p1 < 100) {
        b2 = 'Queued';
      }

      setBar(job1, state.p1, b1, c1);
      setBar(job2, state.p2, b2, c2);

      var allDone = state.p1 >= 100 && (!state.timeAvailable || state.p2 >= 100);
      playBtn.disabled = state.running || allDone;
      pauseBtn.disabled = !state.running;

      if (allDone) {
        announce(state.timeAvailable
          ? 'Simulation complete. Primary render and second batch both finished.'
          : 'Simulation complete. Primary render finished. No time remained for the second batch.');
      } else if (state.running && state.p1 < 100) {
        announce(state.timeAvailable
          ? 'Running primary render. Second batch will follow while time is available.'
          : 'Running primary render only. Second batch is held with no time left.');
      } else if (state.running && state.p1 >= 100) {
        announce('Primary render complete. Running second batch.');
      } else if (state.p1 > 0 || state.p2 > 0) {
        announce('Simulation paused.');
      } else {
        announce(state.timeAvailable
          ? 'Ready. Both jobs queued because time is available.'
          : 'Ready. Only primary render will run. The second batch will wait.');
      }
    }

    function stopLoop() {
      state.running = false;
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    }

    var lastFrame = 0;
    function tick(now) {
      state.rafId = 0;
      if (!state.running) return;

      var step = Math.min(100, now - lastFrame) / 26; lastFrame = now;
      if (state.p1 < 100) {
        state.p1 = Math.min(100, state.p1 + step);
      } else if (state.timeAvailable && state.p2 < 100) {
        state.p2 = Math.min(100, state.p2 + step * 0.9);
      }

      if (state.p1 >= 100 && (!state.timeAvailable || state.p2 >= 100)) {
        state.running = false;
        renderUI();
        return;
      }

      renderUI();
      state.rafId = window.requestAnimationFrame(tick);
    }

    condBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.timeAvailable = btn.getAttribute('data-nx-cond') === 'available';
        if (!state.timeAvailable) state.p2 = 0;
        if (!state.timeAvailable && state.p1 >= 100) {
          stopLoop();
        }
        renderUI();
      });
    });

    playBtn.addEventListener('click', function () {
      if (state.p1 >= 100 && (!state.timeAvailable || state.p2 >= 100)) return;
      lastFrame = performance.now();
      state.running = true;
      renderUI();
      if (!state.rafId) state.rafId = window.requestAnimationFrame(tick);
    });

    pauseBtn.addEventListener('click', function () {
      stopLoop();
      renderUI();
    });

    restartBtn.addEventListener('click', function () {
      stopLoop();
      state.p1 = 0;
      state.p2 = 0;
      renderUI(); playBtn.click();
    });

    renderUI();
  }

  initNetwork();
  initRender();
})();

