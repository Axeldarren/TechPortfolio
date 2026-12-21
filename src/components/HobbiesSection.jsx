import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Code2,
  Music,
  Store,
  Tv,
} from 'lucide-react';
import { profile } from '../data';
import './hobbies.css';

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

const initialBuilds = [
  { id: 'webgl', label: '3D WebGL worlds', tag: 'Done', done: true },
  { id: 'ai', label: 'AI workflow tools', tag: 'Active', done: false },
  { id: 'ui', label: 'Weekend micro-UI', tag: 'Ideas', done: false },
];

const bizSteps = [
  { num: '01', text: 'Product & core offer' },
  { num: '02', text: 'Ops & fulfillment' },
  { num: '03', text: 'Pricing & sales' },
];

const bookSpines = [
  { title: 'Product', color: '#2b3f5c', h: '92%' },
  { title: 'Sci-Fi', color: '#4d5d53', h: '80%' },
  { title: 'Design', color: '#8f4f3e', h: '98%' },
  { title: 'Memoir', color: '#a17c47', h: '76%' },
];

function PokeballIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="16" fill="#f8fafc" stroke="#18181b" strokeWidth="2.5" />
      <path d="M2 18a16 16 0 0 1 32 0Z" fill="#dc2626" stroke="#18181b" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="2" y="16.2" width="32" height="3.6" fill="#18181b" />
      <circle cx="18" cy="18" r="5.2" fill="#f8fafc" stroke="#18181b" strokeWidth="2.4" />
    </svg>
  );
}

export default function HobbiesSection() {
  const audioRef = useRef(null);
  const [activeNote, setActiveNote] = useState('');
  const [builds, setBuilds] = useState(initialBuilds);

  function playTone(freq, label, duration = 0.6) {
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
      gain.gain.exponentialRampToValueAtTime(0.15, now + 0.015);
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
    ].forEach((n, i) => window.setTimeout(() => playTone(n.freq, n.label, 0.85), i * 80));
  }

  function toggleBuild(id) {
    setBuilds(prev => prev.map(item => (item.id === id ? { ...item, done: !item.done } : item)));
  }

  return (
    <section className="home-section craft-about" id="about" aria-labelledby="about-heading">
      <div className="craft-canvas">
        <div className="craft-intro">
          <span className="craft-eyebrow">Outside of work</span>
          <h2 id="about-heading">Life away from the screen</h2>
          <p>
            When I’m not shaping AI features or shipping code, I’m tuning Pokémon TCG decks,
            unwinding with guitar and piano, building on the side, or catching up on anime and Running Man.
          </p>
          <Link className="craft-pill-btn" to="/contact">Say hi</Link>
        </div>

        <div className="craft-grid">
          {/* 1. Pokémon TCG */}
          <article className="craft-card">
            <div className="craft-card-head">
              <PokeballIcon size={22} />
              <h3>Pokémon TCG</h3>
            </div>
            <div className="craft-pkmn-mini">
              <div className="craft-pkmn-top">
                <span className="craft-pkmn-type">TRAINER</span>
                <span className="craft-pkmn-hp"><small>HP</small> <b>100</b></span>
              </div>
              <div className="craft-pkmn-band">
                <PokeballIcon size={28} />
                <span className="craft-pkmn-stamp">TOP 100 · INDONESIA</span>
              </div>
              <p>Competitive player &amp; art collector</p>
            </div>
          </article>

          {/* 2. Guitar & Piano */}
          <article className="craft-card">
            <div className="craft-card-head">
              <span className="craft-icon" aria-hidden="true"><Music size={20} strokeWidth={1.9} /></span>
              <h3>Guitar &amp; Piano</h3>
            </div>
            <div className="craft-piano-block">
              <div className="craft-piano" role="group" aria-label="Mini playable piano">
                <div className="craft-whites">
                  {whiteNotes.map(n => (
                    <button
                      key={n.label}
                      type="button"
                      className={'craft-key' + (activeNote === n.label ? ' is-down' : '')}
                      aria-label={'Play note ' + n.label}
                      onPointerDown={() => playTone(n.freq, n.label)}
                    />
                  ))}
                  <div className="craft-sharps">
                    {blackNotes.map(n => (
                      <button
                        key={n.label}
                        type="button"
                        className={'craft-sharp' + (activeNote === n.label ? ' is-down' : '')}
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
              <button type="button" className="craft-blue-pill" onClick={playChord}>
                {activeNote ? `♪ Playing ${activeNote}` : '♪ Strum Cmaj7'}
              </button>
            </div>
          </article>

          {/* 3. Side Projects — Craft Tasks checklist */}
          <article className="craft-card">
            <div className="craft-card-head">
              <span className="craft-icon" aria-hidden="true"><Code2 size={20} strokeWidth={1.9} /></span>
              <h3>Side Projects</h3>
            </div>
            <div className="craft-tasks">
              {builds.map(item => (
                <button
                  key={item.id}
                  type="button"
                  className={'craft-task' + (item.done ? ' is-done' : '')}
                  aria-pressed={item.done}
                  onClick={() => toggleBuild(item.id)}
                >
                  <span className="craft-check" aria-hidden="true">
                    {item.done && <Check size={11} strokeWidth={3} />}
                  </span>
                  <span className="craft-task-label">{item.label}</span>
                  <span className={'craft-tag' + (item.tag === 'Active' ? ' is-blue' : '')}>
                    {item.tag}
                  </span>
                </button>
              ))}
              <a className="craft-blue-pill" href={profile.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </article>

          {/* 4. Side Business — Craft Reminders timeline */}
          <article className="craft-card">
            <div className="craft-card-head">
              <span className="craft-icon" aria-hidden="true"><Store size={20} strokeWidth={1.9} /></span>
              <h3>Side Business</h3>
            </div>
            <div className="craft-reminders">
              <span className="craft-status-pill">Building now</span>
              <ul>
                {bizSteps.map(step => (
                  <li key={step.num}>
                    <span>{step.num}</span>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 5. Anime, Running Man & Books (full-width balanced bottom card) */}
          <article className="craft-card is-wide">
            <div className="craft-card-head">
              <span className="craft-icon" aria-hidden="true"><Tv size={20} strokeWidth={1.9} /></span>
              <h3>Anime, Running Man &amp; Books</h3>
            </div>
            <div className="craft-media-row">
              <div className="craft-rm-tag" aria-label="Running Man style nametag for Axel">
                <span className="craft-rm-r">R</span>
                <div>
                  <b>AXEL</b>
                  <small>RUNNING MAN</small>
                </div>
              </div>

              <div className="craft-anime-pill">
                <span className="craft-anime-label">Late-night Anime</span>
                <div className="craft-anime-tags">
                  <span>Shonen</span>
                  <span>Seinen</span>
                  <span>Sci-Fi</span>
                </div>
              </div>

              <div className="craft-shelf" aria-label="Bookshelf">
                {bookSpines.map(book => (
                  <span
                    key={book.title}
                    className="craft-spine"
                    style={{ background: book.color, height: book.h }}
                    title={book.title}
                  >
                    <span>{book.title}</span>
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
