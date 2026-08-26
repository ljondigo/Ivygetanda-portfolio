import { useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About Me' },
  { href: '#projects', label: 'Projects' },
  { href: '#researches', label: 'Researches' },
  { href: '#contact', label: 'Contact' },
];

const SOCIALS = [
  { href: 'https://x.com/getandaivy?t=ZCLI0tWizkTD0Kl2DBmKOQ&s=09', icon: '/icons/Twitter.png', label: 'Twitter / X' },
  { href: 'https://www.facebook.com/share/1BQX2C3tzD/', icon: '/icons/Facebook.png', label: 'Facebook' },
  { href: 'https://www.researchgate.net/profile/Ivy-Getanda', icon: '/icons/ResearchGate.png', label: 'ResearchGate' },
  { href: 'https://bit.ly/43u54Uo', icon: '/icons/LinkedIn.png', label: 'LinkedIn' },
];

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <div id="home" className="w-full bg-navy scroll-mt-20">
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'bg-navy/90 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between py-4">
          <a href="#home" className="text-accent font-bold text-xl tracking-wide">
            Ivy Getanda
          </a>

          <button
            onClick={toggleMenu}
            id="menu-btn"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            className="md:hidden text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            <img
              src={isMenuOpen ? '/icons/open-menu.png' : '/icons/close-menu.png'}
              alt=""
              aria-hidden="true"
              className="w-7 h-7"
            />
          </button>

          <nav className="hidden md:flex">
            <ul className="text-muted flex flex-row gap-8">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-accent font-semibold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile overlay */}
        <div
          onClick={closeMenu}
          className={`fixed inset-0 bg-black/60 z-40 md:hidden transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        />

        {/* Mobile slide-out menu */}
        <div
          className={`fixed top-0 right-0 h-full w-3/4 max-w-xs bg-navy-light text-white z-50 transform transition-transform duration-300 ease-in-out shadow-2xl
          ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}
        >
          <ul className="flex flex-col mt-24 gap-6 px-8 text-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-lg font-semibold hover:text-accent transition-colors" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center gap-10 px-4 md:px-6 py-12 md:py-20">
        <div className="text-left w-full md:w-1/2">
          <p className="text-white text-2xl sm:text-3xl md:text-4xl mb-3">Hello, I'm</p>
          <h1 className="text-[#E7ECF5] text-4xl sm:text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
            Ivy Mwango Getanda
          </h1>

          <TypeAnimation
            sequence={[
              'I am a Graduate Civil Engineer',
              1000,
              '',
              500,
              'a Technical Researcher',
              1200,
              '',
              500,
              'and a Passionate Mentor',
              1200,
              '',
              500,
              'I design, implement, supervise and',
              500,
              'evaluate innovative engineering projects',
              1500,
              '',
            ]}
            wrapper="h2"
            cursor
            repeat={Infinity}
            style={{ fontSize: '1.35rem', color: '#08DADA', fontWeight: 600, minHeight: '2.2rem' }}
          />

          <p className="text-muted font-medium text-justify mt-6 mb-8 sm:text-base text-sm leading-relaxed max-w-xl">
            A registered Graduate Engineer with the Engineers Board of Kenya (EBK), equipped with a
            solid academic foundation in engineering principles and a strong commitment to
            professional growth. Demonstrates hands-on experience in designing, implementing, and
            evaluating engineering projects while adhering to industry standards and safety regulations.
            Possesses excellent problem-solving skills, analytical thinking, and a keen eye for detail,
            enabling the successful execution of complex technical assignments. Proven ability to work
            collaboratively in multidisciplinary teams and communicate effectively with stakeholders at
            all levels.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="rounded-full transition hover:ring-2 hover:ring-accent hover:-translate-y-0.5"
              >
                <img src={s.icon} alt="" aria-hidden="true" className="w-8 h-8 rounded-full" />
              </a>
            ))}
            <a href="https://drive.google.com/drive/folders/1Aeg-TSFQbGfnNeGxOCMATrnojStefQpc" target="_blank" rel="noopener noreferrer">
              <button className="bg-accent text-navy px-5 py-2.5 rounded-lg font-semibold hover:bg-accent-dark hover:-translate-y-0.5 transition shadow-card">
                Download CV
              </button>
            </a>
          </div>
        </div>

        <div className="flex w-full md:w-1/2 justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-accent/20 blur-2xl scale-110" aria-hidden="true" />
            <img
              src="/images/profilepic1.jpeg"
              alt="Ivy Mwango Getanda"
              className="relative rounded-full object-cover w-[220px] h-[220px] md:w-[360px] md:h-[360px] ring-4 ring-accent/60"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
