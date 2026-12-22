import { lazy, Suspense } from 'react';

// The Markdown renderer is a separate chunk, so it stays off the first-paint path.
const MarkdownRenderer = lazy(() => import('./MarkdownRenderer'));

// Plain paragraphs while that chunk loads.
const plain = text => text.split(/\n{2,}/).map(block => block.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[#*_>`]/g, '').trim()).filter(Boolean);

export default function MarkdownContent({ children, className = '' }) {
  return <div className={`markdown-content ${className}`}>
    <Suspense fallback={plain(children || '').map((block, index) => <p key={index}>{block}</p>)}><MarkdownRenderer>{children}</MarkdownRenderer></Suspense>
  </div>;
}
