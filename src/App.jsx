import { useEffect, useState } from 'react';
import { Navbar, Hero, Featured, About, Projects, Team, Sponsors, Contact, Footer, Blog, PostPage } from './components/sections';
import { posts, site } from './content';
import useMotionSystem from './hooks/useMotionSystem';

// The SEO title lives in index.html; keep it when returning from a post.
const homeTitle = document.title;

// The hash is the route, so following "#main" would close an open journal entry
// and replace its address. Move focus and the viewport without changing the URL.
const skipToContent = (event) => {
  event.preventDefault();
  const main = document.getElementById('main');
  main.focus({ preventScroll: true });
  main.scrollIntoView();
};

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const postSlug = hash.startsWith('#blog/') ? hash.slice(6) : null;
  const route = postSlug === null ? 'home' : `post:${postSlug}`;
  useMotionSystem(route);
  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => { window.removeEventListener('hashchange', sync); window.removeEventListener('popstate', sync); };
  }, []);
  useEffect(() => {
    document.title = postSlug === null ? homeTitle :`${posts.find(post => post.slug === postSlug)?.title || 'Entry not found'} | ${site.name}`;
    const frame = requestAnimationFrame(() => {
      if (postSlug !== null) { window.scrollTo(0, 0); document.getElementById('main')?.focus({ preventScroll: true }); }
      else if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);
  return <>
    <a className="skip-link" href="#main" onClick={skipToContent}>Skip to content</a>
    <Navbar key={route} />
    <main id="main" tabIndex={-1}>
      {postSlug !== null ? <PostPage key={postSlug} slug={postSlug} /> : <><Hero />
      <Featured />
      <About />
      <Projects />
      <Team />
      <Sponsors />
      <Blog />
      <Contact /></>}
    </main>
    <Footer />
  </>;
}
