import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia?.('(pointer: fine)').matches;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return undefined;

    const ring = ringRef.current;
    const dot = dotRef.current;
    const labelEl = labelRef.current;
    if (!ring || !dot || !labelEl) return undefined;

    document.body.classList.add('has-custom-cursor');

    let visible = false;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;
    let targetScale = 1;
    let currentLabel = '';
    let isAccent = false;
    let raf = 0;

    const setHoverState = (target: EventTarget | null) => {
      const el = target instanceof HTMLElement ? target : null;
      if (!el) {
        targetScale = 1;
        currentLabel = '';
        isAccent = false;
        return;
      }

      const cursorHost = el.closest<HTMLElement>('[data-cursor]');
      const label = cursorHost?.getAttribute('data-cursor') || '';
      const interactive = el.closest('a, button, [role="button"], input, label');

      if (label) {
        currentLabel = label;
        targetScale = 2.15;
        isAccent = true;
      } else if (interactive) {
        currentLabel = '';
        targetScale = 1.45;
        isAccent = Boolean(interactive.classList.contains('bg-[#FACC15]'));
      } else {
        currentLabel = '';
        targetScale = 1;
        isAccent = false;
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        ring.style.opacity = '1';
        dot.style.opacity = '1';
      }
      setHoverState(e.target);
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const onDown = () => {
      targetScale = Math.max(0.8, targetScale * 0.85);
    };

    const onUp = (e: MouseEvent) => {
      setHoverState(e.target);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      scale += (targetScale - scale) * 0.2;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;

      if (currentLabel) {
        if (labelEl.textContent !== currentLabel) labelEl.textContent = currentLabel;
        labelEl.style.opacity = '1';
        ring.style.backgroundColor = 'rgba(17, 17, 16, 0.92)';
        ring.style.borderColor = '#FACC15';
        dot.style.opacity = '0';
      } else {
        if (labelEl.textContent !== '') labelEl.textContent = '';
        labelEl.style.opacity = '0';
        ring.style.backgroundColor = isAccent ? 'rgba(250, 204, 21, 0.22)' : 'transparent';
        ring.style.borderColor = isAccent ? '#111110' : 'rgba(17, 17, 16, 0.45)';
        if (visible) dot.style.opacity = '1';
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 hidden md:block">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-[#111110]/45 opacity-0 transition-[background-color,border-color,opacity] duration-150 will-change-transform"
      >
        <span
          ref={labelRef}
          className="text-[6.5px] font-semibold uppercase tracking-[0.08em] text-[#FACC15] opacity-0 transition-opacity duration-150 whitespace-nowrap"
        />
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#111110] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
