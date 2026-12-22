import { ArrowLeft } from 'lucide-react';
import { assetUrl } from '../../lib/club';

export default function NotFound() {
  return <section id="top" className="section tone-light post-page"><div className="post-inner">
    <a className="text-link" href={assetUrl('')}><ArrowLeft size={18} />Home</a>
    <header className="post-header"><h1>Page not found.</h1><p className="post-summary">This page may have moved or been unpublished.</p></header>
  </div></section>;
}
