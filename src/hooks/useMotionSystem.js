import { useEffect } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function useMotionSystem(route = 'home') {
  const reduced = useReducedMotion();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let disposed = false;
    let cleanup = () => {};
    // Smooth scrolling is an enhancement, so its libraries load after the page renders.
    Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([{ default: gsap }, { ScrollTrigger }, { default: Lenis }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      // allowNestedScroll leaves the wheel to scrollable children (the message field, wide tables, code blocks).
      const lenis = new Lenis({ duration: 1, smoothWheel: true, allowNestedScroll: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      const context = gsap.context(() => {
        gsap.to('.reading-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });
      });
      const navigate = (event) => {
        const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
        // A link that already handled its own click (the skip link) is left alone.
        if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const target = document.getElementById(anchor.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        // Lenis reads the root scroll padding, so the header offset is applied once.
        lenis.scrollTo(target, { onComplete: () => target.focus({ preventScroll: true }) });
        if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
      };
      document.addEventListener('click', navigate);
      document.fonts.ready.then(() => { if (!disposed) ScrollTrigger.refresh(); });
      cleanup = () => {
        document.removeEventListener('click', navigate);
        context.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => { disposed = true; cleanup(); };
  }, [reduced, route]);
}
