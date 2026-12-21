import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Music,
  Store,
  Trophy,
  Tv,
} from 'lucide-react';
import { profile } from '../data';
import './hobbies.css';

const items = [
  { id: 'tcg', num: '01', title: 'Pokémon TCG & Collecting', sub: 'Peak Top 100 in Indonesia', icon: Trophy },
  { id: 'music', num: '02', title: 'Guitar & Piano', sub: 'Acoustic strings & late-night keys', icon: Music },
  { id: 'projects', num: '03', title: 'Coding Side Projects', sub: '3D WebGL, AI tools & weekend builds', icon: Code2 },
  { id: 'business', num: '04', title: 'Side Business', sub: 'Building from zero — product, ops & sales', icon: Store },
  { id: 'watch', num: '05', title: 'Anime, Running Man & Books', sub: 'Late-night episodes, variety & good reads', icon: Tv },
];

const whiteNotes = [
  { label: 'C', freq: 261.63 },
  { label: 'D', freq: 293.66 },
  { label: 'E', freq: 329.63 },
  { label: 'F', freq: 349.23 },
  { label: 'G', freq: 392.00 },
  { label: 'A', freq: 440.00 },
  { label: 'B', freq: 493.88 },
];

const blackNotes = [
  { label: 'C#', freq: 277.18, left: '14.28%' },
  { label: 'D#', freq: 311.13, left: '28.57%' },
  { label: 'F#', freq: 369.99, left: '57.14%' },
  { label: 'G#', freq: 415.30, left: '71.43%' },
  { label: 'A#', freq: 466.16, left: '85.71%' },
];

const bizNodes = [
  { id: 'Idea', x: 76, y: 196, note: 'Spotting real gaps and validating demand before building.' },
  { id: 'Product', x: 162, y: 108, note: 'Shaping the core offer through fast customer feedback.' },
  { id: 'Ops', x: 252, y: 178, note: 'Designing repeatable fulfillment and quality workflows.' },
  { id: 'Growth', x: 328, y: 74, note: 'Learning pricing, positioning, and sales hands-on.' },
];

const bookSpines = [
  { title: 'Product', color: '#2b3f5c', h: '92%', note: 'Product strategy and systems thinking reads.' },
  { title: 'Sci-Fi', color: '#4d5d53', h: '84%', note: 'Thoughtful sci-fi worlds that stay with you.' },
  { title: 'Design', color: '#8f4f3e', h: '98%', note: 'Craft, typography, and everyday UX classics.' },
  { title: 'Memoir', color: '#a17c47', h: '80%', note: 'Honest stories from builders and makers.' },
  { title: 'Essays', color: '#47434a', h: '89%', note: 'Short pieces on clarity and decision making.' },
  { title: 'Next Up', color: '#6e2e39', h: '86%', lean: true, note: 'Always keeping one book open on the desk.' },
];

function PokeballIcon({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="18" cy="18" r="16" fill="#f8fafc" stroke="#18181b" strokeWidth="2.4" />
      <path d="M2 18a16 16 0 0 1 32 0Z" fill="#dc2626" stroke="#18181b" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="2" y="16.2" width="32" height="3.6" fill="#18181b" />
      <circle cx="18" cy="18" r="5.2" fill="#f8fafc" stroke="#18181b" strokeWidth="2.4" />
      <circle cx="18" cy="18" r="2" fill="#e2e8f0" />
    </svg>
  );
}

function GuitarChordDiagram() {
  return (
    <svg viewBox="0 0 120 132" className="guitar-chord-svg" aria-label="Guitar Cmaj7 chord diagram">
      <text x="60" y="16" textAnchor="middle" className="chord-title">Cmaj7</text>
      {/* Nut */}
      <line x1="20" y1="34" x2="100" y2="34" stroke="currentColor" strokeWidth="3.5" />
      {/* Frets */}
      {[56, 78, 100, 122].map(y => (
        <line key={y} x1="20" y1={y} x2="100" y2={y} stroke="currentColor" strokeWidth="1" opacity="0.35" />
      ))}
      {/* Strings */}
      {[20, 36, 52, 68, 84, 100].map(x => (
        <line key={x} x1={x} y1="34" x2={x} y2="122" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      ))}
      {/* Mute E, Open G/B/e */}
      <text x="20" y="28" textAnchor="middle" className="chord-mark">×</text>
      <circle cx="68" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="84" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {/* Finger dots: A3 (3rd fret), D2 (2nd fret) */}
      <circle cx="36" cy="89" r="5.5" className="chord-dot" />
      <circle cx="52" cy="67" r="5.5" className="chord-dot" />
    </svg>
  );
}

export default function HobbiesSection() {
  const [active, setActive] = useState(0);
  const [activeNote, setActiveNote] = useState('');
  const [bizIdx, setBizIdx] = useState(1);
  const [watchTab, setWatchTab] = useState('Running Man');
  const [activeSpine, setActiveSpine] = useState(0);
  const audioRef = useRef(null);

  const current = items[active];

  function trackCardTilt(e) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    e.currentTarget.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
    e.currentTarget.style.setProperty('--ry', `${((px - 0.5) * 14).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--rx', `${(-(py - 0.5) * 10).toFixed(2)}deg`);
  }

  function resetCardTilt(e) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }

  function playTone(freq, label, duration = 0.65) {
    setActiveNote(label);
    window.setTimeout(() => setActiveNote(curr => (curr === label ? '' : curr)), 220);
    try {
      if (!audioRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) audioRef.current = new AudioCtx();
      }
      const ctx = audioRef.current;
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.04);
    } catch { /* Audio blocked or unsupported. */ }
  }

  function playChord() {
    [
      { label: 'C', freq: 261.63 },
      { label: 'E', freq: 329.63 },
      { label: 'G', freq: 392.00 },
      { label: 'B', freq: 493.88 },
    ].forEach((n, i) => window.setTimeout(() => playTone(n.freq, n.label, 0.9), i * 80));
  }

  function renderStage() {
    switch (current.id) {
      case 'tcg':
        return (
          <div key="tcg" className="stage-panel tcg-stage">
            <div
              className="pkmn-card"
              onPointerMove={trackCardTilt}
              onPointerLeave={resetCardTilt}
            >
              <div className="pkmn-sheen" aria-hidden="true" />
              <div className="pkmn-header">
                <span className="pkmn-type">TRAINER · COMPETITIVE</span>
                <span className="pkmn-hp">
                  <small>HP</small> <b>100</b>
                  <PokeballIcon size={20} />
                </span>
              </div>

              <div className="pkmn-art">
                <div className="pkmn-art-bg" aria-hidden="true">
                  <PokeballIcon size={92} className="pkmn-art-ball" />
                </div>
                <span className="pkmn-stamp">TOP 100 · INDONESIA</span>
              </div>

              <div className="pkmn-moves">
                <div className="pkmn-move">
                  <div className="pkmn-move-head">
                    <span className="pkmn-cost"><PokeballIcon size={14} /></span>
                    <b>Top 100 Indonesia</b>
                    <span className="pkmn-dmg">100</span>
                  </div>
                  <p>Highest national competitive ranking achieved.</p>
                </div>
                <div className="pkmn-move">
                  <div className="pkmn-move-head">
                    <span className="pkmn-cost"><PokeballIcon size={14} /></span>
                    <b>Deck &amp; Binder</b>
                    <span className="pkmn-dmg">★</span>
                  </div>
                  <p>Tuning meta matchups &amp; collecting favorite artworks.</p>
                </div>
              </div>

              <div className="pkmn-foot">
                <span>★ ★ ★</span>
                <span>Competitive Player &amp; Collector</span>
              </div>
            </div>
            <p className="stage-caption">Tilt the card — competitive Pokémon TCG player &amp; art collector.</p>
          </div>
        );

      case 'music':
        return (
          <div key="music" className="stage-panel music-stage">
            <div className="music-grid">
              <div className="guitar-box">
                <GuitarChordDiagram />
                <button type="button" className="stage-link-btn" onClick={playChord}>
                  Strum Cmaj7 chord
                </button>
              </div>
              <div className="piano-box">
                <div className="braun-piano" role="group" aria-label="Minimal playable piano">
                  <div className="braun-whites">
                    {whiteNotes.map(n => (
                      <button
                        key={n.label}
                        type="button"
                        className={'braun-key' + (activeNote === n.label ? ' is-down' : '')}
                        aria-label={'Play note ' + n.label}
                        onPointerDown={() => playTone(n.freq, n.label)}
                      >
                        {n.label}
                      </button>
                    ))}
                    <div className="braun-sharps">
                      {blackNotes.map(n => (
                        <button
                          key={n.label}
                          type="button"
                          className={'braun-sharp' + (activeNote === n.label ? ' is-down' : '')}
                          style={{ left: n.left }}
                          aria-label={'Play note ' + n.label}
                          onPointerDown={e => {
                            e.stopPropagation();
                            playTone(n.freq, n.label);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="stage-caption">
                  {activeNote ? `Playing ${activeNote}` : 'Tap any key to hear a note'}
                </p>
              </div>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div key="projects" className="stage-panel spec-stage">
            <div className="spec-card">
              <div className="spec-cmd">
                <span>$</span> axel --builds
              </div>
              <div className="spec-tags">
                <span>3D WebGL</span>
                <span>AI Tools</span>
                <span>Micro-UI</span>
                <span>Automation</span>
              </div>
              <div className="spec-meta">
                <div><small>Stack</small><b>React · Node · Three.js</b></div>
                <div><small>Cadence</small><b>Weekends &amp; late nights</b></div>
              </div>
              <a className="stage-link-btn" href={profile.github} target="_blank" rel="noreferrer">
                Browse side projects on GitHub <ArrowUpRight size={14} />
              </a>
            </div>
            <p className="stage-caption">Small tools, prototypes, and experiments built purely for the craft.</p>
          </div>
        );

      case 'business':
        return (
          <div key="business" className="stage-panel map-stage">
            <svg viewBox="0 0 400 250" className="dot-route-svg" aria-label="Side business stages">
              <path
                d="M 76 196 C 104 104, 136 114, 162 108 C 198 100, 208 198, 252 178 C 288 160, 294 94, 328 74"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeDasharray="6 8"
                strokeLinecap="round"
              />
              {bizNodes.map((node, i) => {
                const selected = bizIdx === i;
                return (
                  <g
                    key={node.id}
                    className={'route-node' + (selected ? ' is-selected' : '')}
                    transform={`translate(${node.x}, ${node.y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={node.id + ': ' + node.note}
                    aria-pressed={selected}
                    onClick={() => setBizIdx(i)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setBizIdx(i);
                      }
                    }}
                  >
                    <circle r="22" fill="transparent" />
                    <circle r={selected ? '9' : '6'} className="route-ring" />
                    <text y="28" textAnchor="middle">{node.id}</text>
                  </g>
                );
              })}
            </svg>
            <p className="stage-caption">
              <strong>{bizNodes[bizIdx].id}</strong> — {bizNodes[bizIdx].note}
            </p>
          </div>
        );

      case 'watch':
      default:
        return (
          <div key="watch" className="stage-panel watch-stage">
            <div className="watch-tabs" role="tablist" aria-label="Switch between Running Man, Anime, and Books">
              {['Running Man', 'Anime', 'Books'].map(tab => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={watchTab === tab}
                  onClick={() => setWatchTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {watchTab === 'Running Man' && (
              <div key="rm" className="watch-view">
                <div className="rm-nametag" aria-label="Running Man style nametag for Axel">
                  <div className="rm-badge">R</div>
                  <div className="rm-name">
                    <span>AXEL</span>
                    <small>RUNNING MAN</small>
                  </div>
                </div>
                <p className="stage-caption">
                  My go-to comfort show for variety chaos, name-tag ripping, and easy laughs after a long week.
                </p>
              </div>
            )}

            {watchTab === 'Anime' && (
              <div key="anime" className="watch-view">
                <div className="anime-ticket">
                  <div className="anime-ticket-main">
                    <span className="anime-eyebrow"><Tv size={13} /> Late-night watch</span>
                    <b>Anime &amp; Animation</b>
                    <div className="anime-genres">
                      <span>Shonen</span>
                      <span>Seinen</span>
                      <span>Sci-Fi</span>
                      <span>Movies</span>
                    </div>
                  </div>
                  <div className="anime-stub" aria-hidden="true">
                    <span>EP</span>
                    <b>01</b>
                  </div>
                </div>
                <p className="stage-caption">
                  Always hooked on great pacing, expressive animation, and unforgettable soundtracks.
                </p>
              </div>
            )}

            {watchTab === 'Books' && (
              <div key="books" className="watch-view">
                <div className="curated-shelf">
                  {bookSpines.map((item, i) => (
                    <button
                      key={item.title}
                      type="button"
                      className={
                        'curated-spine' +
                        (item.lean ? ' is-leaning' : '') +
                        (activeSpine === i ? ' is-selected' : '')
                      }
                      style={{ background: item.color, '--h': item.h }}
                      aria-pressed={activeSpine === i}
                      onMouseEnter={() => setActiveSpine(i)}
                      onFocus={() => setActiveSpine(i)}
                      onClick={() => setActiveSpine(i)}
                    >
                      <span>{item.title}</span>
                    </button>
                  ))}
                </div>
                <p className="stage-caption">
                  <BookOpen size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                  {bookSpines[activeSpine]?.note}
                </p>
              </div>
            )}
          </div>
        );
    }
  }

  return (
    <section className="home-section about-section" aria-labelledby="about-heading">
      <div className="about-head">
        <span className="about-eyebrow">A little about me</span>
        <h2 id="about-heading">Outside of work.</h2>
      </div>

      <div className="about-split">
        <div
          className="about-index"
          role="tablist"
          aria-orientation="vertical"
          aria-label="Personal interests"
          onKeyDown={e => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setActive(i => (i + 1) % items.length);
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setActive(i => (i - 1 + items.length) % items.length);
            }
          }}
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            const selected = active === i;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={'about-row' + (selected ? ' is-active' : '')}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="about-num">{item.num}</span>
                <span className="about-row-copy">
                  <strong>{item.title}</strong>
                  <small>{item.sub}</small>
                </span>
                <Icon size={17} className="about-row-icon" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="about-stage" role="tabpanel" aria-live="polite">
          {renderStage()}
        </div>
      </div>
    </section>
  );
}
