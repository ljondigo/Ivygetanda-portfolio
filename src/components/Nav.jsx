import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SectionLink from './SectionLink';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV, PERSON } from '../data/content';
import { EASE } from './motion';


// Sections that count towards each nav item's "active" state.
const SECTION_TO_NAV = {
  home: 'home',
  about: 'about',
  foundation: 'about',
  approach: 'about',
  experience: 'experience',
  field: 'experience',
  projects: 'projects',
  capabilities: 'projects',
  record: 'projects',
  awards: 'projects',
  outlook: 'contact',
  contact: 'contact',
};

function useActiveSection(enabled) {
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!enabled) return;
    const els = Object.keys(SECTION_TO_NAV)
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(SECTION_TO_NAV[e.target.id]);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [enabled]);
  return active;
}

export default function Nav() {
  const { pathname } = useLocation();
  const onHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(onHome);
  const menuBtn = useRef(null);
  const firstLink = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) firstLink.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);
  const solid = scrolled || !onHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid ? 'border-b border-ivory/[0.07] bg-night/80 backdrop-blur-md' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-ivory focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to content
      </a>
      <div className="frame flex h-[var(--nav-h)] items-center justify-between">
        <Link to="/" className="group flex items-center gap-3 text-ivory" aria-label={`${PERSON.name} — home`}>
          <span className="grid h-9 w-9 place-items-center border border-ivory/40 font-display text-lg font-semibold leading-none transition-colors duration-300 group-hover:border-teal group-hover:text-teal">
            {PERSON.monogram}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-lg font-semibold">{PERSON.shortName}</span>
            <span className="annot text-mist/80">Engineer · Project Manager</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => {
              const isActive = onHome && active === item.id;
              return (
                <li key={item.id}>
                  <SectionLink
                    id={item.id}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative block px-4 py-2 text-[0.8125rem] font-medium tracking-wide transition-colors duration-300 ${
                      isActive ? 'text-ivory' : 'text-mist hover:text-ivory'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-4 -bottom-px h-px origin-left bg-teal transition-transform duration-500 ease-arch ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </SectionLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={menuBtn}
          type="button"
          className="relative grid h-11 w-11 place-items-center text-ivory md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-500 ease-arch ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
            <span className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-500 ease-arch ${open ? 'w-6 -translate-y-1.5 -rotate-45' : 'w-4'}`} />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 top-[var(--nav-h)] z-40 bg-night blueprint md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile" className="frame flex h-full flex-col justify-between pb-10 pt-10">
              <ul className="space-y-1">
                {NAV.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE, delay: 0.15 + i * 0.06 }}
                  >
                    <SectionLink
                      ref={i === 0 ? firstLink : undefined}
                      id={item.id}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-5 border-b border-ivory/10 py-4 text-ivory"
                    >
                      <span className="annot text-steel-300">0{i + 1}</span>
                      <span className="font-display text-4xl font-medium">{item.label}</span>
                    </SectionLink>
                  </motion.li>
                ))}
              </ul>
              <p className="annot text-mist">{PERSON.name} · {PERSON.location}</p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
