import { ChevronDown, Menu, X } from 'lucide-react';
import { useRef, useState } from 'react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Lab', href: '#lab' },
  { label: 'Contact', href: '#contact' },
];

const menuItems = [
  { label: 'About', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Philosophy', href: '#philosophy' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const pointerOpeningRef = useRef(false);

  const closeMenus = () => {
    setOpen(false);
    setStudioOpen(false);
  };

  const closeStudioOnBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setStudioOpen(false);
    }
  };

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Rocinante Studio home">
        <span className="brand-mark">
          <img src="/images/rocinante-logo.jpg" alt="" />
        </span>
        <span className="brand-text">
          <span className="brand-name">Rocinante</span>
          <span className="brand-studio">Studio</span>
        </span>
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
        <div
          className={studioOpen ? 'dropdown is-open' : 'dropdown'}
          onPointerEnter={() => setStudioOpen(true)}
          onPointerLeave={() => setStudioOpen(false)}
          onFocus={() => {
            if (!pointerOpeningRef.current) {
              setStudioOpen(true);
            }
          }}
          onBlur={closeStudioOnBlur}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setStudioOpen(false);
            }
          }}
        >
          <button
            className="dropdown-trigger"
            type="button"
            aria-expanded={studioOpen}
            aria-controls="studio-menu"
            aria-haspopup="true"
            onPointerDown={() => {
              pointerOpeningRef.current = true;
            }}
            onClick={() => {
              setStudioOpen((value) => (pointerOpeningRef.current && value ? true : !value));
              pointerOpeningRef.current = false;
            }}
          >
            Studio
            <ChevronDown aria-hidden="true" />
          </button>
          <div className="dropdown-panel" id="studio-menu">
            {menuItems.map((item) => (
              <a href={item.href} className="dropdown-item" key={item.label} onClick={closeMenus}>
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenus}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
