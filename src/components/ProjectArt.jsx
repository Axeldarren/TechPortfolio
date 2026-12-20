import { Check, FileText, Folder, KeyRound, LockKeyhole, Send } from 'lucide-react';
import './project-art.css';

const layouts = {
  '/projects/mobile-approval.png': 'approval',
  '/projects/ITList.webp': 'dashboard',
  '/projects/PRDify.webp': 'brief',
  '/projects/Genlingo.webp': 'chat',
  '/projects/Hyve.webp': 'notebook',
  '/projects/SkinCancer.webp': 'diagram',
  '/projects/Password.webp': 'terminal',
  '/projects/tedx.png': 'pass',
};

function Phones() {
  return (
    <>
      <div className="art-phone art-phone-left">
        <div className="art-finance-icon"><img alt="" loading="lazy" src="/projects/mobile-approval.jpg" /></div>
        <b>Approval Digital</b>
        <div className="art-input" /><div className="art-input" />
        <div className="art-login">Login</div>
      </div>
      <div className="art-phone art-phone-right">
        <b>History Pengajuan</b>
        {[0, 1, 2].map(index => (
          <div className="art-request" key={index}>
            <FileText /><div className="art-lines" /><Check />
          </div>
        ))}
      </div>
    </>
  );
}

function Artwork({ layout, image }) {
  const shot = <img src={image} alt="" decoding="async" />;
  switch (layout) {
    case 'approval':
      return <Phones />;
    case 'dashboard':
      return <div className="art-window"><div className="art-window-bar" />{shot}</div>;
    case 'brief':
      return (
        <div className="art-paper">
          <div className="art-clip" />
          <div className="art-logo">{shot}</div>
          <div className="art-lines" />
        </div>
      );
    case 'chat':
      return (
        <div className="art-chat-window">
          <div className="art-logo">{shot}</div>
          <div className="art-ask">What does “no cap” mean?</div>
          <div className="art-reply">It means “for real.”</div>
          <div className="art-message"><Send /></div>
        </div>
      );
    case 'notebook':
      return <div className="art-book"><div className="art-logo">{shot}</div></div>;
    case 'diagram':
      return <div className="art-sheet"><div>{shot}</div></div>;
    case 'terminal':
      return (
        <>
          <div className="art-window"><div className="art-window-bar" />{shot}</div>
          <div className="art-key"><KeyRound /></div>
        </>
      );
    case 'pass':
      return <div className="art-ticket">{shot}<div className="art-barcode" /></div>;
    case 'private':
      return <div className="art-envelope"><div><LockKeyhole /></div></div>;
    default:
      return image ? shot : <Folder />;
  }
}

// The crops belong to these exact source assets. New CMS images use the full frame.
export default function ProjectArt({ project }) {
  const layout = project.confidential ? 'private' : layouts[project.image] || 'default';
  return (
    <div aria-hidden="true" className={`project-art art-${layout}`}>
      <Artwork layout={layout} image={project.confidential ? null : project.image} />
    </div>
  );
}
