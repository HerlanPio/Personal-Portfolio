import { useEffect, useState } from 'react';
import Icon from './Icon';
import { navItems } from '../data/portfolio';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -60%', threshold: [0.1, 0.35] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Herlan Pio, back to top">
        <span>HP</span>
        <span className="brand-dot">.</span>
      </a>

      <button
        type="button"
        className="menu-button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
      </button>

      <nav
        id="primary-navigation"
        className={`primary-navigation ${menuOpen ? 'is-open' : ''}`}
        aria-label="Primary navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={activeSection === item.href.slice(1) ? 'is-active' : ''}
            onClick={closeMenu}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-resume" href="/resume.pdf" download onClick={closeMenu}>
          Resume
        </a>
      </nav>
    </header>
  );
}

export default Header;
