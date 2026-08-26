const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#researches', label: 'Researches' },
];

const SOCIALS = [
  { href: 'https://www.facebook.com/share/1BQX2C3tzD/', icon: '/icons/Facebook.png', label: 'Facebook' },
  { href: 'https://bit.ly/43u54Uo', icon: '/icons/LinkedIn.png', label: 'LinkedIn' },
  { href: 'https://www.researchgate.net/profile/Ivy-Getanda', icon: '/icons/ResearchGate.png', label: 'ResearchGate' },
  { href: 'https://x.com/getandaivy?t=ZCLI0tWizkTD0Kl2DBmKOQ&s=09', icon: '/icons/Twitter.png', label: 'Twitter / X' },
];

function Footer() {
  return (
    <footer className="bg-navy-light text-muted px-4 py-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center gap-6">
        <div className="flex justify-center md:justify-start">
          <img
            src="/images/profilepic2.jpeg"
            alt="Ivy Mwango Getanda"
            className="h-16 w-16 rounded-full object-cover ring-2 ring-accent/50"
          />
        </div>

        <nav className="flex flex-col sm:flex-row items-center gap-6 text-sm font-bold">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-accent transition duration-300">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center md:justify-end gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="rounded-full transition hover:ring-2 hover:ring-accent"
            >
              <img src={s.icon} alt="" aria-hidden="true" className="w-8 h-8 rounded-full" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-6 text-center text-xs sm:text-sm text-muted/80">
        <p className="font-medium">&copy; {new Date().getFullYear()} Ivy Mwango Getanda. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
