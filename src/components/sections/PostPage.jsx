import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { posts, projects } from '../../content';
import { assetUrl, postPath, projectPath, sectionHref } from '../../lib/club';
import MarkdownContent from '../ui/MarkdownContent';

export default function PostPage({ post }) {
  const next = posts[posts.indexOf(post) + 1];
  const project = projects.find(entry => entry.slug === post.project);
  return <article id="top" className="section tone-light post-page"><div className="post-inner">
    <a className="text-link" href={sectionHref('blog')}><ArrowLeft size={18} />Back to journal</a>
    <header className="post-header"><p className="small-label">{project && <><a href={projectPath(project.slug)}>{project.title}</a>{post.tags.length > 0 && ' / '}</>}{post.tags.join(' / ') || (!project && 'Journal')}</p><h1>{post.title}</h1><p className="post-summary">{post.summary}</p><div className="post-meta"><span>{post.author}</span><time dateTime={post.date}>{post.date}</time>{post.updated && <span>Updated <time dateTime={post.updated}>{post.updated}</time></span>}</div></header>
    {post.image && <img className="post-cover" src={assetUrl(post.image.slice(1))} alt={post.imageAlt} />}
    <MarkdownContent>{post.body}</MarkdownContent>
    {next && <a className="post-next text-link" href={postPath(next.slug)}>{next.title}<ArrowUpRight size={18} /></a>}
  </div></article>;
}
