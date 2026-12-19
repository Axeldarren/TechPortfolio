import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data';

export default function SocialLinks({ extended = false }) {
  const links = [
    ['LinkedIn', profile.linkedin, Linkedin],
    ['GitHub', profile.github, Github],
  ];
  if (extended) links.push(['Instagram', profile.instagram, Instagram], ['Email', 'mailto:' + profile.email, Mail]);

  return (
    <div className="socials">
      {links.map(link => {
        const [title, href, Icon] = link;
        return href && (
          <a key={title} className="icon-btn" href={href} target="_blank" rel="noreferrer" aria-label={title} title={title}>
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
