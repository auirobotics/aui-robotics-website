// After the build, gives every published project and journal entry its own
// crawlable page (/projects/<slug>/, /blog/<slug>/) with its own title, description,
// canonical URL and structured data, plus a 404 page and the sitemap.
import fs from 'node:fs';
import path from 'node:path';
import { esc, prerender, prerenderPost, prerenderProject, SITE_URL } from './prerender.mjs';

const organization = { '@id': `${SITE_URL}/#organization` };
const describe = text => text.length <= 160 ? text : `${text.slice(0, 157).replace(/\s+\S*$/, '')}...`;

export function pages({ site, projects, posts }) {
  const crumbs = (label, id, name, url) => ({ '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: site.name, item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: label, item: `${SITE_URL}/#${id}` },
    { '@type': 'ListItem', position: 3, name, item: url },
  ] });
  return [
    ...projects.map(project => {
      const url = `${SITE_URL}/projects/${project.slug}/`;
      return { url, title: `${project.title} | ${site.name}`, description: describe(project.summary), lastmod: project.updated, body: prerenderProject(project, posts),
        schema: [{ '@type': 'CreativeWork', name: project.title, description: project.summary, url, dateModified: project.updated, creator: organization, ...(project.image && { image: SITE_URL + project.image }), ...(project.location && { locationCreated: { '@type': 'Place', name: project.location } }) }, crumbs('Projects', 'projects', project.title, url)] };
    }),
    ...posts.map(post => {
      const url = `${SITE_URL}/blog/${post.slug}/`;
      return { url, title: `${post.title} | ${site.name}`, description: describe(post.summary), lastmod: post.updated || post.date, type: 'article', body: prerenderPost(post, projects),
        schema: [{ '@type': 'BlogPosting', headline: post.title, description: post.summary, url, mainEntityOfPage: url, datePublished: post.date, dateModified: post.updated || post.date, author: { '@type': post.author === site.name ? 'Organization' : 'Person', name: post.author }, publisher: organization, ...(post.image && { image: SITE_URL + post.image }) }, crumbs('Journal', 'blog', post.title, url)] };
    }),
  ];
}

function withHead(html, { url, title, description, type = 'website', schema, noindex }) {
  const set = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
    html = html.replace(pattern, (_, start, end) => `${start}${esc(value)}${end}`);
  };
  const meta = (key, value) => set(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`), value);
  set(/(<title>)[^<]*(<\/title>)/, title);
  set(/(<link rel="canonical" href=")[^"]*(")/, url);
  meta('description', description);
  for (const key of ['og:title', 'twitter:title']) meta(key, title);
  for (const key of ['og:description', 'twitter:description']) meta(key, description);
  meta('og:url', url);
  meta('og:type', type);
  if (noindex) meta('robots', 'noindex');
  // Escape "<" so content can never close the script element.
  if (schema) html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c')}</script>\n</head>`);
  return html;
}

export function writeStaticPages(outDir, content) {
  const home = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
  const homeBody = prerender(content);
  if (!home.includes(homeBody)) throw new Error('Built index.html does not contain the prerendered home content');
  // Replacer functions below, so a "$" in the content is never read as a replacement pattern.
  const write = (file, html) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, html); };
  const all = pages(content);
  for (const page of all) write(path.join(outDir, new URL(page.url).pathname, 'index.html'), withHead(home.replace(homeBody, () => page.body), page));
  write(path.join(outDir, '404.html'), withHead(home.replace(homeBody, () => '<article class="prerender"><h1>Page not found</h1><p><a href="/">AUI Robotics Club home</a></p></article>'), { url: `${SITE_URL}/`, title: `Page not found | ${content.site.name}`, description: 'This page may have moved or been unpublished.', noindex: true }));
  const latest = [...all.map(page => page.lastmod)].sort().at(-1);
  const entries = [{ url: `${SITE_URL}/`, lastmod: latest }, ...all];
  write(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.map(e => `  <url><loc>${esc(e.url)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
  return entries.map(e => e.url);
}
