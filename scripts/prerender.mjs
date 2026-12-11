// Static, crawlable HTML of the published content, placed inside #root at build
// time. React's createRoot replaces it on load, so visitors see the normal site
// while crawlers and link previewers that skip JavaScript still read the text.
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const strip = markdown => String(markdown ?? '').replace(/\[video:[^\]]*\]\([^)]*\)/g, '').replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#*_>`]/g, '').replace(/\s+/g, ' ').trim();
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

export function prerender({ site, sections, projects, members, sponsors, posts }) {
  const named = group => members.filter(m => m.group === group).map(m => esc(m.placeholder ? m.role : `${m.name}, ${m.role}`));
  return `<div class="prerender">
<header><h1>${esc(site.name)}</h1><p>${esc(site.tagline)} ${esc(strip(site.body))}</p><p>${esc(site.location)}</p></header>
<section id="about"><h2>${esc(sections.about.title)}</h2><p>${esc(strip(sections.about.body))}</p>${list(sections.about.items.map(i => `<strong>${esc(i.title)}</strong> ${esc(strip(i.body))}`))}</section>
<section id="projects"><h2>${esc(sections.projects.title)}</h2><p>${esc(strip(sections.projects.body))}</p>${list(projects.map(p => `<h3>${esc(p.title)}${p.year ? ` (${esc(p.year)})` : ''}</h3><p>${esc(p.summary)}${p.result ? ` Result: ${esc(p.result)}.` : ''}${p.location ? ` Location: ${esc(p.location)}.` : ''}</p>`))}</section>
<section id="team"><h2>${esc(sections.team.title)}</h2><p>${esc(strip(sections.team.body))}</p><h3>Executive board</h3>${list(named('leadership'))}<h3>Faculty advisors</h3>${list(named('advisor'))}</section>
<section id="sponsors"><h2>${esc(sections.sponsors.title)}</h2>${list(sponsors.map(s => esc(s.name)))}</section>
${posts.length ? `<section id="blog"><h2>${esc(sections.blog.title)}</h2>${list(posts.map(p => `<a href="#blog/${esc(p.slug)}">${esc(p.title)}</a>: ${esc(p.summary)}`))}</section>` : ''}
<section id="contact"><h2>${esc(sections.contact.title)}</h2><p>${esc(strip(sections.contact.body))}</p><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p></section>
</div>`;
}
