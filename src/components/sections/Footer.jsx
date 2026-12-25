import { ArrowUp, Download } from 'lucide-react';
import Logo from '../ui/Logo';
import { navigation, assetUrl, sectionHref } from '../../lib/club';
import ShadedBackdrop from '../ui/ShadedBackdrop';
import { site } from '../../content';
import SocialLinks from '../ui/SocialLinks';

const brandKit = [
  ['Logotype guidelines (PDF)', 'aui-robotics-club-logotype-guidelines-v1.1.pdf'],
  ['Logo, black (PNG)', 'aui-robotics-club-logo-black.png'],
  ['Logo, white (PNG)', 'aui-robotics-club-logo-white.png'],
  ['Logo, red (PNG)', 'aui-robotics-club-logo-red.png'],
  ['Logo on red (PNG)', 'aui-robotics-club-logo-white-on-red.png'],
  ['Logo on black (PNG)', 'aui-robotics-club-logo-white-on-black.png'],
];

export default function Footer() {
  return <footer className="site-footer tone-dark"><ShadedBackdrop images={site.footerImages} className="footer-backdrop" /><div className="section-inner"><div className="footer-top"><a className="brand-home" href={sectionHref('top')} aria-label="AUI Robotics Club home"><Logo inverse className="brand-lockup--footer" /></a><p>{site.tagline}</p><SocialLinks className="footer-social" /><a className="back-to-top" href="#top">Back to top <ArrowUp size={17} /></a></div>
    <nav className="brand-kit" aria-label="Brand kit downloads"><p className="small-label">Brand kit</p><ul>{brandKit.map(([label, file]) => <li key={file}><a href={assetUrl(`brand/kit/${file}`)} download>{label}<Download size={14} aria-hidden="true" /></a></li>)}</ul></nav>
    <div className="footer-bottom"><p>{site.location}</p><nav aria-label="Footer navigation">{navigation.map(([id, label, href]) => <a key={id} href={href ?? sectionHref(id)}>{label}</a>)}</nav><p>&copy; {new Date().getFullYear()} {site.name}</p></div></div></footer>;
}
