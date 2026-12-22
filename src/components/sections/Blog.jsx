import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { posts, projects, sections } from '../../content';
import { assetUrl, postPath } from '../../lib/club';
import MarkdownContent from '../ui/MarkdownContent';
import FadeContent from '../ui/FadeContent';
import SectionHeader from '../ui/SectionHeader';

const projectTitle = Object.fromEntries(projects.map(project => [project.slug, project.title]));
const logged = projects.filter(project => posts.some(post => post.project === project.slug));

export default function Blog() {
  const content = sections.blog;
  const [filter, setFilter] = useState('all');
  const visible = posts.filter(post => filter === 'all' || post.project === filter);
  return <section id="blog" tabIndex={-1} className="section tone-light journal" data-pattern="staggered-reveal"><div className="section-inner">
    <SectionHeader number="05" eyebrow={content.eyebrow} />
    <div className="editorial-heading"><h2>{content.title}</h2><MarkdownContent className="lead-copy">{content.body}</MarkdownContent></div>
    {logged.length > 0 && <div className="project-filters journal-filters" role="group" aria-label="Filter the journal by project">{[['all', 'All'], ...logged.map(project => [project.slug, project.title])].map(([id, label]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}</div>}
    <div className="journal-index">{visible.length ? visible.map(post => <FadeContent key={post.slug}><article className="journal-entry">
      <div className="journal-meta"><time dateTime={post.date}>{post.date}</time>{post.project && <span className="journal-project">{projectTitle[post.project]}</span>}<span>{post.tags.join(' / ')}</span></div>
      {post.image && <a href={postPath(post.slug)} tabIndex={-1} aria-hidden="true"><img src={assetUrl(post.image.slice(1))} alt="" loading="lazy" /></a>}
      <div><h3><a href={postPath(post.slug)}>{post.title}<ArrowUpRight size={24} aria-hidden="true" /></a></h3><p>{post.summary}</p><span className="journal-author">{post.author}</span></div>
    </article></FadeContent>) : <p className="empty-state">No journal entries published yet.</p>}</div>
  </div></section>;
}
