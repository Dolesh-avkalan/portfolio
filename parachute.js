(function () {
  'use strict';

  var START_TIME = 1.92;
  var OUT_W = 1920;
  var OUT_H = 1080;
  var PASS_W = 960;
  var PASS_H = 540;

  function clamp(n, min, max) {
    return n < min ? min : n > max ? max : n;
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var m = Math.floor(sec / 60);
    var s = sec - m * 60;
    var sFixed = s.toFixed(1);
    if (sFixed === '60.0') {
      m += 1;
      sFixed = '0.0';
    }
    return m + ':' + (parseFloat(sFixed) < 10 ? '0' : '') + sFixed;
  }

  function getFullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function initWidget(root) {
    if (root.getAttribute('data-pa-init') === '1') return;
    root.setAttribute('data-pa-init', '1');

    var video = root.querySelector('.pa-video');
    var stage = root.querySelector('.pa-stage');
    var canvas = root.querySelector('.pa-canvas');
    var ctx = canvas.getContext('2d', { alpha: false });
    var passBtns = root.querySelectorAll('[data-pa-pass]');
    var splitRange = root.querySelector('.pa-split-range');
    var tagFinal = root.querySelector('.pa-tag-final');
    var tagWork = root.querySelector('.pa-tag-work');
    var playBtn = root.querySelector('.pa-play');
    var playLabel = root.querySelector('.pa-play-label');
    var seek = root.querySelector('.pa-seek');
    var curEl = root.querySelector('.pa-cur');
    var durEl = root.querySelector('.pa-dur');
    var fsBtn = root.querySelector('.pa-fs');
    var errorBox = root.querySelector('.pa-error');
    var errorText = root.querySelector('.pa-error-text');
    var retryBtn = root.querySelector('.pa-retry');

    if (!video || !stage || !ctx) return;

    var hasVFC = typeof video.requestVideoFrameCallback === 'function';
    var pass = 'solid';
    var split = 0.5;
    var duration = 0;
    var didInit = false;
    var vfcId = null;
    var rafId = null;
    var lastDrawnTime = -1;
    var isScrubbing = false;
    var pendingSeek = null;
    var draggingSplit = false;

    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) {
      ctx.imageSmoothingQuality = 'high';
    }

    function draw() {
      if (video.readyState < 2 || video.videoWidth === 0) return;
      ctx.drawImage(video, 0, 0, OUT_W, OUT_H, 0, 0, OUT_W, OUT_H);
      var splitX = Math.round(split * OUT_W);
      if (splitX < OUT_W) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, OUT_W - splitX, OUT_H);
        ctx.clip();
        var sx = pass === 'textured' ? PASS_W : 0;
        ctx.drawImage(video, sx, OUT_H, PASS_W, PASS_H, 0, 0, OUT_W, OUT_H);
        ctx.restore();
      }
      lastDrawnTime = video.currentTime;
    }

    function setSplit(pct, syncInput) {
      var clamped = clamp(pct, 0, 100);
      split = clamped / 100;
      root.style.setProperty('--pa-split', clamped.toFixed(2) + '%');
      if (syncInput) {
        splitRange.value = clamped.toFixed(1);
      }
      var finalPct = Math.round(clamped);
      splitRange.setAttribute(
        'aria-valuetext',
        finalPct + '% FINAL, ' + (100 - finalPct) + '% ' + pass + ' workbench'
      );
      tagFinal.classList.toggle('is-hidden', clamped < 12);
      tagWork.classList.toggle('is-hidden', clamped > 88);
      draw();
    }

    function setSplitFromClientX(clientX) {
      var rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      setSplit(((clientX - rect.left) / rect.width) * 100, true);
    }

    function syncTimeUI(overrideTime) {
      var t = typeof overrideTime === 'number' ? overrideTime : video.currentTime || 0;
      var d = duration > 0 ? duration : 0;
      var clamped = d > 0 ? clamp(t, 0, d) : t;
      curEl.textContent = formatTime(clamped);
      if (d > 0) {
        var pct = (clamped / d) * 100;
        root.style.setProperty('--pa-progress', pct.toFixed(2) + '%');
        if (!isScrubbing || typeof overrideTime === 'number') {
          seek.value = clamped.toFixed(2);
        }
        seek.setAttribute(
          'aria-valuetext',
          formatTime(clamped) + ' of ' + formatTime(d)
        );
      }
    }

    function syncPlayUI() {
      var playing = !video.paused && !video.ended;
      playBtn.classList.toggle('is-playing', playing);
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      var label = playing ? 'Pause breakdown' : 'Play breakdown';
      playBtn.setAttribute('aria-label', label);
      playLabel.textContent = label;
    }

    function pauseOtherVideos() {
      var videos = document.querySelectorAll('video');
      for (var i = 0; i < videos.length; i += 1) {
        if (videos[i] !== video && !videos[i].paused) {
          videos[i].pause();
        }
      }
    }

    function stopFrameLoop() {
      if (vfcId !== null && hasVFC) {
        video.cancelVideoFrameCallback(vfcId);
        vfcId = null;
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function scheduleFrame() {
      stopFrameLoop();
      if (video.paused || video.ended) return;
      if (hasVFC) {
        vfcId = video.requestVideoFrameCallback(function () {
          vfcId = null;
          draw();
          if (!isScrubbing) syncTimeUI();
          scheduleFrame();
        });
      } else {
        rafId = requestAnimationFrame(function () {
          rafId = null;
          if (video.currentTime !== lastDrawnTime) {
            draw();
            if (!isScrubbing) syncTimeUI();
          }
          scheduleFrame();
        });
      }
    }

    function requestSeek(target) {
      if (duration <= 0) return;
      var clamped = clamp(target, 0, duration);
      if (video.seeking) {
        pendingSeek = clamped;
        return;
      }
      pendingSeek = null;
      video.currentTime = clamped;
    }

    function showError(message) {
      stopFrameLoop();
      playBtn.disabled = true;
      seek.disabled = true;
      errorText.textContent = message;
      errorBox.hidden = false;
      syncPlayUI();
    }

    function hideError() {
      errorBox.hidden = true;
    }

    function onLoadedMetadata() {
      if (!isFinite(video.duration) || video.duration <= 0) {
        showError('Breakdown video metadata could not be read.');
        return;
      }
      hideError();
      duration = video.duration;
      seek.max = duration.toFixed(2);
      durEl.textContent = formatTime(duration);
      playBtn.disabled = false;
      seek.disabled = false;

      if (!didInit) {
        didInit = true;
        var initialTime = Math.min(START_TIME, duration);
        video.pause();
        video.currentTime = initialTime;
        syncTimeUI(initialTime);
      } else {
        syncTimeUI();
      }
      syncPlayUI();
    }

    function syncFullscreenUI() {
      var active = getFullscreenElement() === root;
      fsBtn.classList.toggle('is-fullscreen', active);
      fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      fsBtn.setAttribute('aria-label', active ? 'Exit fullscreen' : 'Enter fullscreen');
    }

    // Pass switcher
    for (var i = 0; i < passBtns.length; i += 1) {
      passBtns[i].addEventListener('click', function () {
        var next = this.getAttribute('data-pa-pass');
        if (next === pass) return;
        pass = next;
        for (var j = 0; j < passBtns.length; j += 1) {
          var active = passBtns[j].getAttribute('data-pa-pass') === pass;
          passBtns[j].classList.toggle('is-active', active);
          passBtns[j].setAttribute('aria-pressed', active ? 'true' : 'false');
        }
        setSplit(split * 100, false);
      });
    }

    // Split overlay pointer, touch, and keyboard handling
    splitRange.addEventListener('input', function () {
      setSplit(parseFloat(splitRange.value) || 0, false);
    });

    splitRange.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      draggingSplit = true;
      if (e.pointerType === 'mouse') {
        e.preventDefault();
        splitRange.focus({ preventScroll: true });
        if (splitRange.setPointerCapture) {
          splitRange.setPointerCapture(e.pointerId);
        }
      }
      setSplitFromClientX(e.clientX);
    });

    splitRange.addEventListener('pointermove', function (e) {
      if (!draggingSplit) return;
      setSplitFromClientX(e.clientX);
    });

    function endSplitDrag(e) {
      if (!draggingSplit) return;
      draggingSplit = false;
      if (e && e.pointerType === 'mouse' && splitRange.releasePointerCapture) {
        try {
          splitRange.releasePointerCapture(e.pointerId);
        } catch (err) {}
      }
    }

    splitRange.addEventListener('pointerup', endSplitDrag);
    splitRange.addEventListener('pointercancel', endSplitDrag);

    // Playback controls
    playBtn.addEventListener('click', function () {
      if (video.paused || video.ended) {
        pauseOtherVideos();
        var p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function (err) {
            if (video.error) {
              showError('Unable to play breakdown video (assets/parachute-passes.mp4).');
            } else if (err && err.name !== 'AbortError') {
              syncPlayUI();
            }
          });
        }
      } else {
        video.pause();
      }
    });

    // Seek timeline (updates live while paused)
    function startScrub() {
      isScrubbing = true;
    }

    function endScrub() {
      isScrubbing = false;
      syncTimeUI();
    }

    seek.addEventListener('pointerdown', startScrub);
    seek.addEventListener('pointerup', endScrub);
    seek.addEventListener('pointercancel', endScrub);
    seek.addEventListener('change', endScrub);
    seek.addEventListener('input', function () {
      var target = parseFloat(seek.value);
      if (!isFinite(target)) return;
      syncTimeUI(target);
      requestSeek(target);
    });

    // Fullscreen
    var canFullscreen = !!(root.requestFullscreen || root.webkitRequestFullscreen);
    if (!canFullscreen || document.fullscreenEnabled === false) {
      fsBtn.hidden = true;
    } else {
      fsBtn.addEventListener('click', function () {
        if (getFullscreenElement() === root) {
          if (document.exitFullscreen) {
            document.exitFullscreen();
          } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
          }
        } else if (root.requestFullscreen) {
          root.requestFullscreen();
        } else if (root.webkitRequestFullscreen) {
          root.webkitRequestFullscreen();
        }
      });
      document.addEventListener('fullscreenchange', syncFullscreenUI);
      document.addEventListener('webkitfullscreenchange', syncFullscreenUI);
    }

    // Retry on error
    retryBtn.addEventListener('click', function () {
      hideError();
      didInit = false;
      pendingSeek = null;
      lastDrawnTime = -1;
      video.load();
    });

    // Video lifecycle
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('loadeddata', function () {
      draw();
      if (!isScrubbing) syncTimeUI();
    });
    video.addEventListener('seeked', function () {
      lastDrawnTime = -1;
      draw();
      if (pendingSeek !== null && Math.abs(video.currentTime - pendingSeek) > 0.005) {
        var next = pendingSeek;
        pendingSeek = null;
        video.currentTime = next;
      } else {
        pendingSeek = null;
        if (!isScrubbing) syncTimeUI();
      }
    });
    video.addEventListener('play', function () {
      pauseOtherVideos();
      syncPlayUI();
      scheduleFrame();
    });
    video.addEventListener('pause', function () {
      stopFrameLoop();
      syncPlayUI();
      draw();
      if (!isScrubbing) syncTimeUI();
    });
    video.addEventListener('ended', function () {
      stopFrameLoop();
      syncPlayUI();
      draw();
      syncTimeUI();
    });
    video.addEventListener('timeupdate', function () {
      if (!hasVFC && !isScrubbing) {
        syncTimeUI();
      }
    });
    video.addEventListener('error', function () {
      showError('Unable to load breakdown video (assets/parachute-passes.mp4).');
    });

    // Initialize divider state & handle cached metadata
    setSplit(50, true);
    if (video.readyState >= 1) {
      onLoadedMetadata();
    }
    if (video.readyState >= 2) {
      draw();
    }
  }

  var widgets = document.querySelectorAll('[data-pa-widget]');
  for (var i = 0; i < widgets.length; i += 1) {
    initWidget(widgets[i]);
    observePasses(widgets[i]);
  }

  function observePasses(widget) {
    var clip = widget.querySelector('.pa-video');
    function prepare() {
      if (clip.networkState === 0 || clip.networkState === 1) {
        clip.preload = 'auto';
        if (!clip.readyState && clip.paused) clip.load();
      }
    }
    if (!('IntersectionObserver' in window)) return prepare();
    var observer = new IntersectionObserver(function(entries) {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      prepare();
    }, {rootMargin: '400px 0px'});
    observer.observe(widget);
  }
})();
document.querySelector('#heroVideo').addEventListener('play', () => document.querySelector('.pa-video').pause());
document.querySelectorAll('[data-lightbox-index]').forEach(button=>button.addEventListener('click',()=>document.querySelector('.pa-video').pause()));
