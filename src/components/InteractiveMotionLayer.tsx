import React, { useEffect } from 'react';

const SPOTLIGHT_SELECTOR =
  'button, a[href], article, [data-interactive-surface]';

export const InteractiveMotionLayer: React.FC = () => {
  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let activeSurface: HTMLElement | null = null;

    const resetSurface = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.removeProperty('--tx');
      el.style.removeProperty('--ty');
      el.removeAttribute('data-pointer-active');
    };

    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const surfaceEl = target?.closest<HTMLElement>(SPOTLIGHT_SELECTOR) ?? null;

      if (activeSurface && activeSurface !== surfaceEl) {
        resetSurface(activeSurface);
      }
      activeSurface = surfaceEl;

      if (surfaceEl) {
        const rect = surfaceEl.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        surfaceEl.style.setProperty('--mx', `${relX.toFixed(1)}px`);
        surfaceEl.style.setProperty('--my', `${relY.toFixed(1)}px`);
        surfaceEl.setAttribute('data-pointer-active', 'true');

        // Subtle magnetic attraction strictly on compact action buttons
        const isMagneticButton =
          (surfaceEl.tagName === 'BUTTON' || surfaceEl.tagName === 'A') &&
          !surfaceEl.hasAttribute('data-no-magnet') &&
          rect.width <= 360 &&
          rect.height <= 72;

        if (isMagneticButton) {
          const offsetX = (relX / rect.width - 0.5) * 6;
          const offsetY = (relY / rect.height - 0.5) * 4;
          surfaceEl.style.setProperty('--tx', `${offsetX.toFixed(2)}px`);
          surfaceEl.style.setProperty('--ty', `${offsetY.toFixed(2)}px`);
        }
      }
    };

    const handlePointerLeave = () => {
      resetSurface(activeSurface);
      activeSurface = null;
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      resetSurface(activeSurface);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return null;
};
