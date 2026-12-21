import { useEffect, useRef, useState } from 'react';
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

const cards = [
  { id: 'tcg', label: 'Pokémon TCG' },
  { id: 'music', label: 'Guitar & Piano' },
  { id: 'projects', label: 'Side Projects' },
  { id: 'business', label: 'Side Business' },
  { id: 'watch', label: 'Anime & Running Man' },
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

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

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
      <line x1="20" y1="34" x2="100" y2="34" stroke="currentColor" strokeWidth="3.5" />
      {[56, 78, 100, 122].map(y => (
        <line key={y} x1="20" y1={y} x2="100" y2={y} stroke="currentColor" strokeWidth="1" opacity="0.35" />
      ))}
      {[20, 36, 52, 68, 84, 100].map(x => (
        <line key={x} x1={x} y1="34" x2={x} y2="122" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
      ))}
      <text x="20" y="28" textAnchor="middle" className="chord-mark">×</text>
      <circle cx="68" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="84" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="100" cy="26" r="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="36" cy="89" r="5.5" className="chord-dot" />
      <circle cx="52" cy="67" r="5.5" className="chord-dot" />
    </svg>
  );
}

export default function HobbiesSection() {
  const trackRef = useRef(null);
  const plateRefs = useRef([]);
  const innerRefs = useRef([]);
  const lastActiveRef = useRef(0);
  const audioRef = useRef(null);

  const [active, setActive] = useState(0);
  const [activeNote, setActiveNote] = useState('');
  const [bizIdx, setBizIdx] = useState(1);
  const [watchTab, setWatchTab] = useState('Running Man');
  const [activeSpine, setActiveSpine] = useState(0);

  const total = cards.length;

  useEffect(() => {
    const mqDesktop = matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)');
    let raf = 0;

    function resetStatic() {
      plateRefs.current.forEach(el => {
        if (!el) return;
        el.style.transform = '';
        el.style.opacity = '';
        el.style.visibility = '';
        el.style.zIndex = '';
        el.style.pointerEvents = '';
      });
      innerRefs.current.forEach(el => {
        if (!el) return;
        el.style.opacity = '';
        el.style.filter = '';
      });
    }

    function update() {
      raf = 0;
      const track = trackRef.current;
      if (!track || !mqDesktop.matches) {
        resetStatic();
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / scrollable, 0, total - 1);

      plateRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = i - progress;
        const dist = Math.abs(p);
        const visible = dist <= 1.15;
        const tx = p * 54;
        const ty = dist * 10;
        const tz = -dist * 170;
        const ry = p * -7;
        const scale = Math.max(0.82, 1 - dist * 0.11);
        const outerOpacity = dist <= 0.92 ? 1 : clamp(1 - (dist - 0.92) / 0.23, 0, 1);

        el.style.visibility = visible ? 'visible' : 'hidden';
        el.style.opacity = outerOpacity.toFixed(3);
        el.style.zIndex = String(20 - Math.round(dist * 10));
        el.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.pointerEvents = visible && dist < 1.05 ? 'auto' : 'none';

        const inner = innerRefs.current[i];
        if (inner) {
          const innerOpacity = Math.max(0.38, 1 - dist * 0.62);
          const sat = Math.max(0.55, 1 - dist * 0.45);
          inner.style.opacity = innerOpacity.toFixed(3);
          inner.style.filter = `saturate(${sat.toFixed(2)})`;
        }
      });

      const rounded = Math.round(progress);
      if (rounded !== lastActiveRef.current) {
        lastActiveRef.current = rounded;
        setActive(rounded);
      }
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    mqDesktop.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      mqDesktop.removeEventListener('change', schedule);
    };
  }, [total]);

  function scrollToCard(idx) {
    const track = trackRef.current;
    if (!track) return;
    if (!matchMedia('(min-width: 861px) and (prefers-reduced-motion: no-preference)').matches) {
      plateRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const trackTop = track.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const step = scrollable / (total - 1);
    window.scrollTo({ top: trackTop + idx * step, behavior: 'smooth' });
  }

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

  function renderPlate(id, isFront) {
    switch (id) {
      case 'tcg':
        return (
          <div className="plate-split">
            <div className="plate-copy">
              <span className="plate-icon" aria-hidden="true"><Trophy size={18} /></span>
              <h3>Top 100 in Indonesia.</h3>
              <p>Competitive Pokémon TCG player and collector — always tuning meta decks and hunting favorite card art.</p>
              <div className="plate-foot">Peak Rank · Top 100 ID</div>
            </div>
            <div className="plate-visual pkmn-visual">
              <div
                className="pkmn-card"
                onPointerMove={isFront ? trackCardTilt : undefined}
                onPointerLeave={isFront ? resetCardTilt : undefined}
              >
                <div className="pkmn-sheen" aria-hidden="true" />
                <div className="pkmn-header">
                  <span className="pkmn-type">TRAINER · COMPETITIVE</span>
                  <span className="pkmn-hp">
                    <small>HP</small> <b>100</b>
                    <PokeballIcon size={18} />
                  </span>
                </div>
                <div className="pkmn-art">
                  <PokeballIcon size={76} className="pkmn-art-ball" />
                  <span className="pkmn-stamp">TOP 100 · INDONESIA</span>
                </div>
                <div className="pkmn-moves">
                  <div className="pkmn-move">
                    <div className="pkmn-move-head">
                      <PokeballIcon size={13} />
                      <b>Top 100 Indonesia</b>
                      <span className="pkmn-dmg">100</span>
                    </div>
                    <p>Highest national ranking achieved.</p>
                  </div>
                  <div className="pkmn-move">
                    <div className="pkmn-move-head">
                      <PokeballIcon size={13} />
                      <b>Deck &amp; Binder</b>
                      <span className="pkmn-dmg">★</span>
                    </div>
                    <p>Competitive play &amp; art collecting.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'music':
        return (
          <div className="plate-split">
            <div className="plate-copy">
              <span className="plate-icon" aria-hidden="true"><Music size={18} /></span>
              <h3>Strings &amp; keys after hours.</h3>
              <p>Playing acoustic guitar and piano whenever I want to step away from a screen and reset.</p>
              <div className="plate-foot">
                <button
                  type="button"
                  className="stage-link-btn"
                  tabIndex={isFront ? 0 : -1}
                  onClick={playChord}
                >
                  Strum Cmaj7 chord
                </button>
              </div>
            </div>
            <div className="plate-visual music-visual">
              <GuitarChordDiagram />
              <div className="braun-piano" role="group" aria-label="Minimal playable piano">
                <div className="braun-whites">
                  {whiteNotes.map(n => (
                    <button
                      key={n.label}
                      type="button"
                      className={'braun-key' + (activeNote === n.label ? ' is-down' : '')}
                      aria-label={'Play note ' + n.label}
                      tabIndex={isFront ? 0 : -1}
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
                        tabIndex={isFront ? 0 : -1}
                        onPointerDown={e => {
                          e.stopPropagation();
                          playTone(n.freq, n.label);
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="visual-caption">{activeNote ? `Playing ${activeNote}` : 'Tap any key to hear a note'}</p>
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="plate-split">
            <div className="plate-copy">
              <span className="plate-icon" aria-hidden="true"><Code2 size={18} /></span>
              <h3>Always tinkering on the side.</h3>
              <p>Coding small web tools, prototypes, and weekend experiments purely for the craft of building.</p>
              <div className="plate-foot">
                <a
                  className="stage-link-btn"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={isFront ? 0 : -1}
                >
                  Browse on GitHub <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="plate-visual spec-visual">
              <div className="spec-card">
                <div className="spec-cmd"><span>$</span> axel --builds</div>
                <div className="spec-tags">
                  <span>3D WebGL</span>
                  <span>AI Tools</span>
                  <span>Micro-UI</span>
                  <span>Automation</span>
                </div>
                <div className="spec-meta">
                  <div><small>Stack</small><b>React · Node · Three.js</b></div>
                  <div><small>Cadence</small><b>Weekends &amp; nights</b></div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'business':
        return (
          <div className="plate-split">
            <div className="plate-copy">
              <span className="plate-icon" aria-hidden="true"><Store size={18} /></span>
              <h3>Building a side business from zero.</h3>
              <p>Learning product, operations, pricing, and distribution hands-on by shipping something real.</p>
              <div className="plate-foot">
                <strong>{bizNodes[bizIdx].id}</strong> — {bizNodes[bizIdx].note}
              </div>
            </div>
            <div className="plate-visual map-visual">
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
                      tabIndex={isFront ? 0 : -1}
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
            </div>
          </div>
        );

      case 'watch':
      default:
        return (
          <div className="plate-split">
            <div className="plate-copy">
              <span className="plate-icon" aria-hidden="true">
                {watchTab === 'Books' ? <BookOpen size={18} /> : <Tv size={18} />}
              </span>
              <h3>Anime, Running Man &amp; books.</h3>
              <p>Late-night anime episodes, classic Running Man laughs, and a good book always open on the desk.</p>
              <div className="plate-foot watch-tabs" role="tablist" aria-label="Switch between Running Man, Anime, and Books">
                {['Running Man', 'Anime', 'Books'].map(tab => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={watchTab === tab}
                    tabIndex={isFront ? 0 : -1}
                    onClick={() => setWatchTab(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="plate-visual watch-visual">
              {watchTab === 'Running Man' && (
                <div key="rm" className="watch-view">
                  <div className="rm-nametag" aria-label="Running Man style nametag for Axel">
                    <div className="rm-badge">R</div>
                    <div className="rm-name">
                      <span>AXEL</span>
                      <small>RUNNING MAN</small>
                    </div>
                  </div>
                  <p className="visual-caption">Go-to comfort show for variety chaos and easy laughs.</p>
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
                  <p className="visual-caption">Hooked on sharp pacing, animation craft, and soundtracks.</p>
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
                        tabIndex={isFront ? 0 : -1}
                        onMouseEnter={() => setActiveSpine(i)}
                        onFocus={() => setActiveSpine(i)}
                        onClick={() => setActiveSpine(i)}
                      >
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                  <p className="visual-caption">{bookSpines[activeSpine]?.note}</p>
                </div>
              )}
            </div>
          </div>
        );
    }
  }

  return (
    <section
      ref={trackRef}
      className="depth-track"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="depth-stage">
        <div className="depth-head wrap">
          <span className="depth-eyebrow">A little about me</span>
          <h2 id="about-heading">A few things that shape how I see the world.</h2>
        </div>

        <div className="depth-corridor">
          {cards.map((card, i) => {
            const isFront = active === i;
            return (
              <article
                key={card.id}
                ref={el => { plateRefs.current[i] = el; }}
                className={'depth-plate' + (isFront ? ' is-front' : '')}
                aria-hidden={!isFront}
                onClick={() => {
                  if (!isFront) scrollToCard(i);
                }}
              >
                <div ref={el => { innerRefs.current[i] = el; }} className="depth-plate-inner">
                  {renderPlate(card.id, isFront)}
                </div>
              </article>
            );
          })}
        </div>

        <div className="depth-footer wrap">
          <span className={'scroll-cue' + (active === 0 ? '' : ' is-hidden')}>
            Scroll to explore
          </span>
          <div className="depth-dots" role="tablist" aria-label="Jump to hobby">
            {cards.map((card, i) => (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active === i}
                aria-label={`Jump to ${card.label}`}
                onClick={() => scrollToCard(i)}
              />
            ))}
          </div>
          <p className="depth-count" aria-live="polite">
            <b>{String(active + 1).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}
          </p>
        </div>
      </div>
    </section>
  );
}
