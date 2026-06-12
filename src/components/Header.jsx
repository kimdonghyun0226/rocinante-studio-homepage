import { ChevronDown, Compass, Menu, Sparkles, Wand2, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Philosophy', href: '#philosophy' },
  { label: 'Contact', href: '#contact' },
];

const menuItems = [
  {
    icon: Compass,
    title: 'Quixotic Direction',
    text: 'Imaginative products with a clear point of view.',
  },
  {
    icon: Sparkles,
    title: 'Playful Systems',
    text: 'Tools, interfaces, and rituals that make people return.',
  },
  {
    icon: Wand2,
    title: 'AI Craft Lab',
    text: 'Fast prototypes shaped into polished digital experiences.',
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Rocinante Studio home">
        <span className="brand-mark">
          <img src="/images/rocinante-logo.jpg" alt="" />
        </span>
        <span>Rocinante Studio</span>
      </a>

      <button
        className="mobile-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
        <div className="dropdown">
          <button className="dropdown-trigger" type="button">
            Studio
            <ChevronDown aria-hidden="true" />
          </button>
          <div className="dropdown-panel">
            {menuItems.map(({ icon: Icon, title, text }) => (
              <a href="#about" className="dropdown-item" key={title} onClick={() => setOpen(false)}>
                <Icon aria-hidden="true" />
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
