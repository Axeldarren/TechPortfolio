import { ArrowUp } from 'lucide-react';
import { profile } from '../data';
import SocialLinks from './SocialLinks';

export default function Footer() {
  return (
    <footer className="wrap footer">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <a className="credit-link" href="/icons/CREDITS.txt" target="_blank" rel="noreferrer">Icon credits</a>
      <SocialLinks extended />
      <a className="icon-btn" href="#root" aria-label="Back to top"><ArrowUp /></a>
    </footer>
  );
}
