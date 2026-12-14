import { Instagram, Linkedin, ArrowUpRight } from 'lucide-react';
import { site } from '../../content';

const icons = { linkedin: Linkedin, instagram: Instagram };

export default function SocialLinks({ className = '' }) {
  if (!site.social.length) return null;
  return <ul className={`social-links ${className}`}>{site.social.map(({ label, href }) => {
    const Icon = icons[label.toLowerCase()] || ArrowUpRight;
    return <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${site.name} on ${label} (opens in a new tab)`}><Icon size={18} aria-hidden="true" /><span>{label}</span></a></li>;
  })}</ul>;
}
