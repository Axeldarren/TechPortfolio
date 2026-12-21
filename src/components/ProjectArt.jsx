import {
  BatteryFull, Bell, Bookmark, Check, ChevronLeft, Clock3,
  FileText, Folder, Image as ImageIcon, KeyRound, LockKeyhole, Play,
  Send, Signal, Sparkles, Timer, Wifi,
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
    <div className="itlist-app">
      <aside className="itlist-side">
        <div className="itlist-brand">ITLIST</div>
        <div className="itlist-team">IT TEAM</div>
        <div className="itlist-nav">
          <span>Home</span>
          <span>Reporting</span>
          <span>Timeline</span>
        </div>
        <div className="itlist-projects-label">PROJECTS</div>
        <div className="itlist-proj active">Delta</div>
        <div className="itlist-proj">Echo</div>
      </aside>
      <div className="itlist-main">
        <div className="itlist-topbar">
          <b>Delta</b>
          <div className="itlist-actions">
            <span className="pill-blue">Start Project</span>
            <span className="pill-purple">Report</span>
          </div>
        </div>
        <div className="itlist-cols">
          <div className="col-todo">
            <div className="col-head">To Do <i>1</i></div>
            <div className="task-card">
              <div className="task-tags"><span className="tag-high">High</span><span className="tag-topic">Planning</span></div>
              <b>Task 4</b>
              <small>Outline workflow</small>
            </div>
          </div>
          <div className="col-wip">
            <div className="col-head">In Progress <i>2</i></div>
            <div className="task-card">
              <div className="task-tags"><span className="tag-urgent">Urgent</span><span className="tag-api">API</span></div>
              <b>Task 25</b>
              <small>Third-party sync</small>
            </div>
          </div>
          <div className="col-review">
            <div className="col-head">Review <i>1</i></div>
            <div className="task-card">
              <div className="task-tags"><span className="tag-topic">QA</span></div>
              <b>Task 18</b>
              <small>Verify PDF export</small>
            </div>
          </div>
        </div>
      </div>
      <div className="active-timer"><Timer />Delta <b>01:24:08</b><i /></div>
    </div>
  );
}

function HyveLogoMark() {
  return (
    <svg viewBox="0 0 28 24" aria-hidden="true" className="hyve-mark">
      <rect x="7" y="1" width="14" height="3.2" rx="1.6" fill="#f59e0b" />
      <rect x="3" y="5.8" width="22" height="3.2" rx="1.6" fill="#fbbf24" />
      <rect x="0.5" y="10.6" width="27" height="3.2" rx="1.6" fill="#f59e0b" />
      <rect x="3" y="15.4" width="22" height="3.2" rx="1.6" fill="#fbbf24" />
      <rect x="7" y="20.2" width="14" height="3.2" rx="1.6" fill="#f59e0b" />
    </svg>
  );
}

function StudyLibrary() {
  return (
    <div className="hyve-app">
      <div className="hyve-nav">
        <div className="hyve-brand"><HyveLogoMark /> Hyve</div>
        <div className="hyve-links"><span>Home</span><span>Trending</span></div>
        <div className="hyve-nectar">Nectar: 85</div>
      </div>
      <div className="hyve-hero">
        <b>Knowledge, Shared Instantly</b>
        <div className="hyve-tiers">
          <div className="tier worker"><b>Worker</b><small>0–9</small></div>
          <div className="tier soldier"><b>Soldier</b><small>10–49</small></div>
          <div className="tier royal active"><b>Royal</b><small>50–99</small></div>
          <div className="tier queen"><b>Queen</b><small>100+</small></div>
        </div>
      </div>
      <div className="hyve-cats">
        <span className="active">All Posts</span>
        <span>Development</span>
        <span>Databases</span>
      </div>
      <div className="hyve-notes">
        <div><span className="hyve-idx">01</span><b>Data Structures Summary</b><Bookmark /></div>
        <div><span className="hyve-idx">02</span><b>SQL Indexing &amp; Joins</b><Bookmark /></div>
      </div>
      <div className="saved-note"><Sparkles /> +15 Nectar · Royal Bee</div>
    </div>
  );
}

function Brief() {
  return (
    <div className="art-paper">
      <div className="art-clip" />
      <div className="brief-brand">PRD<span>ify</span></div>
      <b>Checkout v2 PRD</b>
      <small>Company template</small>
      <span>Standardized scope, goals &amp; KPIs across squads.</span>
      <small>Review checklist</small>
      <div className="brief-line"><Check /> User stories &amp; edge cases</div>
      <div className="brief-line"><Check /> Engineering sign-off ready</div>
      <div className="brief-badge"><Sparkles /> Standardized</div>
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
