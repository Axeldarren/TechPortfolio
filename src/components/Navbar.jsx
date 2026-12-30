import { useEffect, useRef, useState } from 'react';
import { PageLink as Link, PageNavLink as NavLink } from './PageLink';
import { profile } from '../data';
import { Moon, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { beginSectionFlight, useSectionFlight } from './sectionFlight';

const links = [
  ['/', 'Home', '01'],
  ['/experience', 'Experience', '02'],
  ['/projects', 'Projects', '03'],
  ['/contact', 'Contact', '04'],
];

function SectionLink({ path, label, num, open, onClose }) {
  const { pathname } = useLocation();
  const flight = useSectionFlight(path);
  return <NavLink to={path} end={path === '/'} tabIndex={open ? 0 : -1}
    onClick={event => { beginSectionFlight(event, path, pathname); onClose(); }}>
    <span className="section-menu-num">{num}</span>
    <span data-section-flight={flight && pathname !== path || undefined}>{label}</span>
  </NavLink>;
}

export default function Navbar({ theme, onToggle }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = event => {
      if (event.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => {
      panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    }, 120);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
    };
  }, [open]);

  if (pathname === '/') {
    return (
      <header className="wrap home-nav">
        <a className="home-brand" href="#root" aria-label={profile.name + ', back to top'}>
          <img src="/portfolio-mark.svg" width="32" height="32" alt="" />
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <Link to="/contact">Contact</Link>
          <button type="button" className="icon-btn theme-toggle" onClick={onToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
    );
  }

  return (
    <header onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} className={'section-menu' + (open ? ' is-open' : '')}>
      <button
        type="button"
        className="section-menu-scrim"
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <div className="section-menu-controls">
        <button
          type="button"
          className="glass-circle theme-toggle"
          onClick={onToggle}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          ref={btnRef}
          type="button"
          className="section-menu-button"
          aria-expanded={open}
          aria-controls="section-menu-panel"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(v => !v)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div
        ref={panelRef}
        id="section-menu-panel"
        className="section-menu-panel"
        aria-hidden={!open}
      >
        <p className="section-menu-label">Navigation</p>
        <nav aria-label="Main">
          <ol>
            {links.map(([path, label, num], i) => (
              <li key={path} style={{ '--i': i }}>
                <SectionLink path={path} label={label} num={num} open={open} onClose={() => setOpen(false)} />
              </li>
            ))}
          </ol>
        </nav>
        <div className="section-menu-foot">
          <span>Jakarta, ID</span>
          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onToggle}
          >
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>
      </div>
    </header>
  );
}
