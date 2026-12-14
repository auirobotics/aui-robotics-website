import { ArrowDown, ArrowUpRight, Circle, Download } from 'lucide-react';
import { projects, sections } from '../../content';
import { assetUrl, mailLink } from '../../lib/club';
import FadeContent from '../ui/FadeContent';
import SectionHeader from '../ui/SectionHeader';
import MarkdownContent from '../ui/MarkdownContent';
import Button from '../ui/Button';

const content = sections.featured;
const proposal = sections.sponsors.proposal;
const featured = projects.filter(project => project.featured);

// Opens the full record in the project explorer below.
const showDetails = slug => window.dispatchEvent(new CustomEvent('select-project', { detail: slug }));

export default function Featured() {
  if (!featured.length) return null;
  return <section id="featured" tabIndex={-1} className="section tone-grey featured" data-pattern="staggered-reveal"><div className="section-inner">
    <SectionHeader number="00" eyebrow={content.eyebrow} />
    <div className="editorial-heading"><FadeContent><h2>{content.title}</h2></FadeContent><FadeContent delay={0.08}><MarkdownContent className="lead-copy">{content.body}</MarkdownContent>{proposal && <a className="text-link" href={assetUrl(proposal.slice(1))} download>Sponsorship proposal (PDF) <Download size={17} aria-hidden="true" /></a>}</FadeContent></div>
    <div className="featured-grid">{featured.map((project, index) => <FadeContent key={project.slug} delay={index * 0.08}><article className="featured-card">
      {project.image && <figure><img src={assetUrl(project.image.slice(1))} alt={project.imageAlt} width={project.imageWidth} height={project.imageHeight} loading="lazy" />{project.imageCaption && <figcaption>{project.imageCaption}</figcaption>}</figure>}
      <div className="featured-body">
        <p className="featured-meta"><span className="project-status"><Circle size={6} fill="currentColor" aria-hidden="true" />{project.status}</span>{project.stage && <span>{project.stage}</span>}</p>
        <h3>{project.title}</h3><p className="small-label">{project.category}</p>
        <p className="featured-summary">{project.summary}</p>
        {project.facts.length > 0 && <dl className="featured-facts">{project.facts.map(fact => <div key={fact.label}><dt className="small-label">{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>}
        <div className="featured-actions"><Button href={mailLink(`Sponsorship: ${project.title}`)}>{content.ctaLabel} <ArrowUpRight size={18} /></Button><a className="text-link" href="#projects" onClick={() => showDetails(project.slug)}>Project details <ArrowDown size={17} /></a></div>
      </div>
    </article></FadeContent>)}</div>
  </div></section>;
}
