import { Moon, Sun } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { profile } from '../data';
import { PageLink } from './PageLink';
import './navigation.css';

const links = [
  ['/#work', 'Work'],
  ['/experience', 'Experience'],
  ['/projects', 'Projects'],
  ['/#about', 'About'],
  ['/contact', 'Contact'],
];

export default function Navbar({ theme, onToggle }) {
  const { pathname, hash } = useLocation();
  const home = pathname === '/';
  const current = home ? '/' + hash : '/' + pathname.split('/')[1];
  const activeType = home || pathname !== current ? 'location' : 'page';

  return (
    <header className="site-header">
      <div className="wrap home-nav">
        <PageLink className="home-brand" to={home ? '/#root' : '/'}
          aria-label={profile.name + (home ? ', back to top' : ', home')}>
          <img src="/portfolio-mark.svg" width="32" height="32" alt="" />
          <span>{profile.name}</span>
        </PageLink>
        <nav aria-label="Main">
          {links.map(([to, label]) => (
            <PageLink key={to} to={to} aria-current={current === to ? activeType : undefined}>
              {label}
            </PageLink>
          ))}
          <button type="button" className="icon-btn theme-toggle" onClick={onToggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
            {theme === 'dark' ? <Sun /> : <Moon />}
          </button>
        </nav>
      </div>
    </header>
  );
}
