import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function NotFound() {
  useDocumentMeta({ title: 'Page not found | Ivy Mwango Getanda', description: 'This page could not be found.', path: '/404' });
  return (
    <section className="blueprint flex min-h-[100svh] items-center bg-night pt-[var(--nav-h)]">
      <div className="frame">
        <p className="annot text-steel-300">Error 404 · Element not found</p>
        <h1 className="mt-6 font-display text-display-lg font-medium text-ivory">
          This page isn’t <em className="text-teal">on the drawings.</em>
        </h1>
        <Link to="/" className="btn-primary mt-10">
          Return home <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
