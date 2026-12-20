import {
  BatteryFull, Bell, BookMarked, Bookmark, Check, ChevronLeft, Clock3,
  FileText, Folder, Image as ImageIcon, KeyRound, LockKeyhole, Play,
  Search, Send, Signal, Sparkles, Timer, Wifi,
} from 'lucide-react';
import './project-art.css';

// All screens in these illustrations use example data.
function ApprovalScreen({ step }) {
  const reviewed = step === 2;
  return (
    <div className="phone-screen">
      <div className="phone-status">9:41 <Signal /><Wifi /><BatteryFull /></div>
      <div className="phone-nav"><ChevronLeft />{['Pengajuan', 'Persetujuan', 'Riwayat'][step]}<Bell /></div>
      <div className="phone-amount">
        <span>Kasbon</span>
        <b>Rp1.250.000</b>
        <small>Perjalanan dinas</small>
      </div>
      <div className="phone-body">
        <b>{['Detail pengajuan', 'Dokumen', 'Status pengajuan'][step]}</b>
        {step === 0 && <><div>Keperluan<b>Kunjungan cabang</b></div><div>Tujuan<b>Bandung</b></div></>}
        {step === 1 && <>
          <div className="document"><FileText /> Formulir kasbon</div>
          <div>Tanda tangan
            <svg viewBox="0 0 110 30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
              <path d="M11 22Q46 -3 34 12T44 17Q62 8 55 16T74 15L82 16M22 27Q50 22 100 21" />
            </svg>
          </div>
        </>}
        {reviewed && ['Diajukan', 'Ditinjau', 'Disetujui'].map(label => (
          <div className="reviewed" key={label}><Check /> {label}</div>
        ))}
      </div>
      <div className="phone-action">{['Ajukan kasbon', 'Setujui', 'Lihat dokumen'][step]}</div>
    </div>
  );
}

function Approval({ step }) {
  if (step != null) return <div className="art-phone single"><ApprovalScreen step={step} /></div>;
  return (
    <>
      <div className="art-phone left"><ApprovalScreen step={0} /></div>
      <div className="art-phone right"><ApprovalScreen step={1} /></div>
      <div className="approval-stamp"><Check /> Disetujui</div>
    </>
  );
}

function Dashboard() {
  return (
    <div className="work-board">
      <div className="board-nav"><b>ITList</b><span>Workspace</span> <span>Reports</span></div>
      <b>Project board</b>
      <div className="board-cols">
        {[
          ['To do', 'Review wireframes', 'Update docs'],
          ['In progress', 'Build dashboard', 'Test filters'],
          ['Done', 'Set up database', 'Define API'],
        ].map(([label, ...tasks]) => (
          <div key={label}><b>{label}</b>{tasks.map(task => <div key={task}>{task}</div>)}</div>
        ))}
      </div>
      <div className="active-timer"><Timer />Build dashboard <b>01:24:08</b><i /></div>
    </div>
  );
}

function StudyLibrary() {
  return (
    <div className="study-library">
      <div className="library-title"><BookMarked /> Hyve</div>
      <div className="library-search"><Search /> Data structures</div>
      <div className="note-list">
        {['Linked lists', 'Stacks and queues', 'Sorting algorithms'].map(title => (
          <div key={title}><FileText /><b>{title}</b><Bookmark /></div>
        ))}
      </div>
      <div className="saved-note"><Check /> Saved to Midterms</div>
    </div>
  );
}

function Brief() {
  return (
    <div className="art-paper">
      <div className="art-clip" />
      <div className="brief-brand">PRD<span>ify</span></div>
      <b>Saved notes</b>
      <small>User story</small>
      <span>As a student, I want to revisit notes before an exam.</span>
      <small>Acceptance criteria</small>
      <div className="brief-line"><Check /> Save from search results</div>
      <div className="brief-line"><Check /> Open a saved note</div>
      <div className="brief-badge"><Sparkles /> Draft</div>
    </div>
  );
}

function Artwork({ layout, image, step }) {
  switch (layout) {
    case 'approval':
      return <Approval step={step} />;
    case 'dashboard':
      return <Dashboard />;
    case 'brief':
      return <Brief />;
    case 'chat':
      return (
        <div className="art-chat-window">
          <b>GenLingo <span>· Zoey</span></b>
          <div className="art-ask">What does “no cap” mean?</div>
          <div className="art-reply">It means “for real.”</div>
          <div className="art-message"><Send /></div>
        </div>
      );
    case 'notebook':
      return <StudyLibrary />;
    case 'diagram':
      return (
        <div className="model-flow">
          <div><ImageIcon />Image input<small>224 × 224</small></div>
          <div><Play />Inference<small>TensorFlow.js</small></div>
          <div><Clock3 />History<small>Firestore</small></div>
        </div>
      );
    case 'terminal':
      return (
        <>
          <div className="art-window">
            <div className="art-window-bar" />
            <div className="terminal-content"><b>$ ./vault</b><span>Saved accounts</span><span>01  School</span><span>02  Library</span><b>&gt; _</b></div>
          </div>
          <div className="art-key"><KeyRound /></div>
        </>
      );
    case 'pass':
      return <div className="art-ticket"><img src={image} alt="" /><div className="art-barcode" /></div>;
    case 'private':
      return <div className="art-envelope"><div><LockKeyhole /></div></div>;
    default:
      return image ? <img src={image} alt="" decoding="async" /> : <Folder />;
  }
}

export default function ProjectArt({ project, step }) {
  let layout = project.artwork || 'default';
  if (project.image) layout = project.image === '/projects/tedx.png' ? 'pass' : 'default';
  if (project.confidential) layout = 'private';
  return (
    <div aria-hidden="true" className={'project-art art-' + layout}>
      <Artwork layout={layout} image={project.confidential ? null : project.image} step={step} />
    </div>
  );
}
