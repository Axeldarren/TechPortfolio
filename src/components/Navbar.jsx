import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data';

const links = [['/', 'Home'], ['/experience', 'Experience'], ['/projects', 'Projects'], ['/contact', 'Contact']];

export default function Navbar({ theme, onToggle }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  return (
    <header className="site-header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <div className="wrap toolbar">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <img src="/axel.svg" alt="" width="34" height="34" />
          {profile.name}
        </Link>
        <button ref={toggle} className="icon-btn menu-toggle" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-nav"
          onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-nav" aria-label="Main" className={open ? 'is-open' : ''}>
          {links.map(([path, label]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <button className="icon-btn theme-toggle" onClick={onToggle}
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          {theme === 'dark' ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}
