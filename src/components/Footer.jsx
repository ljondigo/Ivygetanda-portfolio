import { Link } from 'react-router-dom';
import SectionLink from './SectionLink';
import { NAV, PERSON, SOCIALS } from '../data/content';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ivory/10 bg-night pb-10 pt-20">
      <div className="frame">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <Link to="/" className="inline-block font-display text-[clamp(2.5rem,1.5rem+4vw,4.5rem)] font-medium leading-none text-ivory">
              Ivy Mwango <em className="text-teal">Getanda</em>
            </Link>
            <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed">
              Civil engineer and project manager. {PERSON.registration}.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="annot mb-4 text-steel-300">Index</p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.id}>
                  <SectionLink id={n.id} className="link-underline text-[0.9375rem] text-ivory/85 hover:text-ivory">
                    {n.label}
                  </SectionLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="annot mb-4 text-steel-300">Profiles</p>
            <ul className="space-y-2.5">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline text-[0.9375rem] text-ivory/85 hover:text-ivory">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="annot text-mist/80">© {new Date().getFullYear()} {PERSON.name}</p>
          <SectionLink id={'home'} className="annot inline-flex items-center gap-2 text-mist hover:text-teal">
            Back to top <span aria-hidden="true">↑</span>
          </SectionLink>
        </div>
      </div>
    </footer>
  );
}
