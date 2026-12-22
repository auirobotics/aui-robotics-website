import { ArrowLeft, ArrowUpRight, Circle } from 'lucide-react';
import { posts, sections } from '../../content';
import { assetUrl, mailLink, postPath, sectionHref } from '../../lib/club';
import MarkdownContent from '../ui/MarkdownContent';
import Button from '../ui/Button';

export default function ProjectPage({ project }) {
  const log = posts.filter(post => post.project === project.slug);
  const facts = [['Stage', project.stage], ['Result', project.result], ['Location', project.location], ...project.facts.map(fact => [fact.label, fact.value])].filter(([, value]) => value);
  return <article id="top" className="section tone-light post-page project-page"><div className="post-inner">
    <a className="text-link" href={sectionHref('projects')}><ArrowLeft size={18} />All projects</a>
    <header className="post-header">
      <p className="small-label">{[project.category, project.year].filter(Boolean).join(' / ')}</p>
      <h1>{project.title}</h1>
      <p className="post-summary">{project.summary}</p>
      <div className="post-meta"><span className="project-status"><Circle size={6} fill="currentColor" aria-hidden="true" />{project.status}</span><span>Updated <time dateTime={project.updated}>{project.updated}</time></span></div>
    </header>
    {project.image && <figure className="project-cover"><img src={assetUrl(project.image.slice(1))} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} />{project.imageCaption && <figcaption>{project.imageCaption}</figcaption>}</figure>}
    <MarkdownContent>{project.body}</MarkdownContent>
    {facts.length > 0 && <dl className="project-facts">{facts.map(([label, value]) => <div key={label}><dt className="small-label">{label}</dt><dd>{value}</dd></div>)}</dl>}
    {project.tags.length > 0 && <div className="project-stack"><span className="small-label">Built with</span><ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>}
    {log.length > 0 && <div className="project-stack project-log"><span className="small-label">Journal</span><ul>{log.map(post => <li key={post.slug}><a href={postPath(post.slug)}><time dateTime={post.date}>{post.date}</time> {post.title}</a></li>)}</ul></div>}
    <div className="project-page-actions">
      {project.featured && <Button href={mailLink(`Sponsorship: ${project.title}`)}>{sections.featured.ctaLabel} <ArrowUpRight size={18} /></Button>}
      {project.repository && <a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">Repository <ArrowUpRight size={18} /></a>}
    </div>
  </div></article>;
}
