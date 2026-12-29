(() => {
  const initCarChase = () => {
    const widgets = document.querySelectorAll('[data-cc-compare]');

    widgets.forEach((widget) => {
      const range = widget.querySelector('.cc-compare-range');
      if (!range) return;

      const sync = () => {
        const raw = Number(range.value);
        const value = Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 50;
        const wirePct = Math.round(value);
        const finalPct = 100 - wirePct;

        widget.style.setProperty('--cc-split', `${value}%`);
        range.setAttribute(
          'aria-valuetext',
          `${wirePct} percent wireframe, ${finalPct} percent final render`
        );
      };

      const setFromClientX = (clientX) => {
        const rect = widget.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        range.value = String(Math.round(ratio * 100));
        sync();
      };

      const startDrag = (event) => {
        widget.classList.add('cc-is-dragging');
        if (typeof event.clientX === 'number') {
          setFromClientX(event.clientX);
        }
      };

      const endDrag = () => {
        widget.classList.remove('cc-is-dragging');
      };

      sync();

      range.addEventListener('input', sync);
      range.addEventListener('change', sync);

      range.addEventListener('pointerdown', (event) => {
        startDrag(event);
        if (typeof range.setPointerCapture === 'function') {
          try {
            range.setPointerCapture(event.pointerId);
          } catch (_) {
            /* ignore unsupported pointer capture */
          }
        }
      });

      range.addEventListener('pointermove', (event) => {
        if (!widget.classList.contains('cc-is-dragging')) return;
        setFromClientX(event.clientX);
      });

      range.addEventListener('pointerup', endDrag);
      range.addEventListener('pointercancel', endDrag);
      range.addEventListener('lostpointercapture', endDrag);

      range.addEventListener('focus', () => {
        widget.classList.add('cc-is-focused');
      });

      range.addEventListener('blur', () => {
        widget.classList.remove('cc-is-focused');
        endDrag();
      });

      range.addEventListener('keydown', (event) => {
        if (!event.shiftKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
          event.preventDefault();
          range.value = String(Math.max(0, Number(range.value) - 10));
          sync();
        } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
          event.preventDefault();
          range.value = String(Math.min(100, Number(range.value) + 10));
          sync();
        }
      });
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarChase, { once: true });
  } else {
    initCarChase();
  }
})();
