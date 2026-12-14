import { useState } from 'react';

const root = document.documentElement;

export default function ThemeToggle() {
  const [red, setRed] = useState(() => root.dataset.theme === 'red');
  const toggle = (event) => {
    const next = !red;
    const apply = () => {
      if (next) root.dataset.theme = 'red'; else delete root.dataset.theme;
      setRed(next);
      try { localStorage.setItem('theme', next ? 'red' : 'default'); } catch { /* private mode: theme just won't persist */ }
    };
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    // The new theme grows as a circle from the button.
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2, y = top + height / 2;
    root.style.setProperty('--reveal-x', `${x}px`);
    root.style.setProperty('--reveal-y', `${y}px`);
    root.style.setProperty('--reveal-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`);
    const transition = document.startViewTransition(apply);
    // A view transition waits for a rendered frame; if none comes (hidden tab), switch without animation.
    setTimeout(() => { if ((root.dataset.theme === 'red') !== next) { transition.skipTransition(); apply(); } }, 500);
  };
  return <button type="button" className="theme-toggle" aria-pressed={red} aria-label="Red theme" title={red ? 'Switch to black theme' : 'Switch to red theme'} onClick={toggle} />;
}
