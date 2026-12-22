import { useEffect } from 'react';
import { Navbar, Hero, Featured, About, Projects, Team, Sponsors, Contact, Footer, Blog, PostPage, ProjectPage, NotFound } from './components/sections';
import { posts, projects, site } from './content';
import { postPath } from './lib/club';
import useMotionSystem from './hooks/useMotionSystem';

// Journal entries used to live at #blog/<slug>; old shared links move to the real page.
if (window.location.hash.startsWith('#blog/')) window.location.replace(postPath(window.location.hash.slice(6)));

// Each project and journal entry is its own static page (built in scripts/static-pages.mjs).
const path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1);
const [, kind = path === '/' || path === '/index.html' ? 'home' : 'missing', slug] = path.match(/^\/(blog|projects)\/([^/]+)\/?$/) || [];
const record = kind === 'blog' ? posts.find(post => post.slug === slug) : kind === 'projects' ? projects.find(project => project.slug === slug) : null;

// Move focus and the viewport to the content without adding #main to the address.
const skipToContent = (event) => {
  event.preventDefault();
  const main = document.getElementById('main');
  main.focus({ preventScroll: true });
  main.scrollIntoView();
};

export default function App() {
  useMotionSystem(kind);
  useEffect(() => {
    if (kind !== 'home') document.title = `${record?.title || 'Page not found'} | ${site.name}`;
    // Arriving from another page at /#section: the section exists only once React has rendered,
    // and lazy text and fonts can still move it, so align again once they have settled.
    if (kind !== 'home' || !window.location.hash) return undefined;
    const align = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    align();
    const timer = setTimeout(align, 400);
    return () => clearTimeout(timer);
  }, []);
  return <>
    <a className="skip-link" href="#main" onClick={skipToContent}>Skip to content</a>
    <Navbar />
    <main id="main" tabIndex={-1}>
      {kind === 'home' ? <><Hero />
      <Featured />
      <About />
      <Projects />
      <Team />
      <Sponsors />
      <Blog />
      <Contact /></> : !record ? <NotFound /> : kind === 'blog' ? <PostPage post={record} /> : <ProjectPage project={record} />}
    </main>
    <Footer />
  </>;
}
