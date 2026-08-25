import React, { useEffect } from 'react';

export default function SmoothScroll({ children }) {
  useEffect(() => {
    let lenisInstance = null;
    let animationFrameId = null;

    const initLenis = async () => {
      try {
        // Disable Lenis on touch/mobile devices to prevent native scroll hijacking
        if ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768) {
          return;
        }

        const LenisModule = await import('lenis');
        const Lenis = LenisModule.default || LenisModule;

        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.1,
          touchMultiplier: 0, // Never hijack touch on mobile
        });

        function raf(time) {
          if (lenisInstance) {
            lenisInstance.raf(time);
            animationFrameId = requestAnimationFrame(raf);
          }
        }

        animationFrameId = requestAnimationFrame(raf);
      } catch (err) {
        console.warn('Lenis smooth scroll fallback:', err);
      }
    };

    initLenis();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (lenisInstance) {
        try {
          lenisInstance.destroy();
        } catch (e) {
          // Ignore destruction errors
        }
      }
    };
  }, []);

  return <>{children}</>;
}
