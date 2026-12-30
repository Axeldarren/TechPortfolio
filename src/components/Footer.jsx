import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { profile } from '../data';
import { PageLink } from './PageLink';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const { search, state } = useLocation();
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a className="credit-link" href="/icons/CREDITS.txt" target="_blank" rel="noreferrer">Icon credits</a>
      <SocialLinks extended />
      <PageLink className="icon-btn" to={{ search, hash: '#root' }} state={state} aria-label="Back to top"><ArrowUp /></PageLink>
    </footer>
  );
}
