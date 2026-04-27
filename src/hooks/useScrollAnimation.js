import { useEffect, useRef } from 'react';

/**
 * Hook: triggers CSS animation classes when elements enter the viewport.
 * Usage: const ref = useScrollAnimation();  =>  <div ref={ref} className="reveal">
 */
const useScrollAnimation = (options = {}) => {
  const { threshold = 0.15, rootMargin = '0px 0px -60px 0px' } = options;

  useEffect(() => {
    const elements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-stagger > *'
    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  });
};

export default useScrollAnimation;
