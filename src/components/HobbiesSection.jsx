import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Play } from 'lucide-react';
import { profile } from '../data';
import './hobbies.css';

function FlipCard({ badge }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button type="button" className="deck" aria-pressed={flipped}
      aria-label={'Flip Nusantara card, Pokémon TCG peak rank ' + badge}
      onClick={() => setFlipped(!flipped)}>
      <span className="collector">
        <span className="collector-inner" aria-hidden="true">
          <span className="collector-side front">
            <span className="card-title">Nusantara <span>✦</span></span>
            <img width="1240" height="800" loading="lazy" src="/projects/nusantara-world.webp" alt="" />
            <span className="card-signature">Axel Darren</span>
            <span className="card-edition">Indonesia <span>✦ ✦ ✦</span> 001</span>
          </span>
          <span className="collector-side back">
            <span>Pokémon TCG</span>
            <span className="rank">
              <span>✦</span>
              <b>{badge}</b>
              <span>✦</span>
            </span>
            <span>Peak ranking</span>
          </span>
        </span>
      </span>
      <span aria-hidden="true" className="annotation flip-hint">
        Flip me
        <svg viewBox="0 0 76 51">
          <path d="M70 4Q66 37 5 40M20 27Q15 34 5 40L21 48" />
        </svg>
      </span>
    </button>
  );
}

// Semitones above middle C, in playing order for keyboard navigation.
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const chord = [0, 4, 7, 11];

function Piano() {
  const audio = useRef(null);
  const timers = useRef(new Set());
  const [playing, setPlaying] = useState([]);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const pending = timers.current;
    return () => {
      pending.forEach(clearTimeout);
      audio.current?.close();
      audio.current = null;
    };
  }, []);

  function play(keys) {
    const pending = timers.current;
    pending.forEach(clearTimeout);
    pending.clear();
    setPlaying([keys[0]]);
    keys.slice(1).forEach((key, i) => {
      pending.add(setTimeout(() => setPlaying(active => [...active, key]), (i + 1) * 80));
    });
    pending.add(setTimeout(() => setPlaying([]), keys.length > 1 ? 520 : 190));
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = audio.current ??= new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume().catch(() => setMuted(true));
      keys.forEach((key, i) => {
        const start = ctx.currentTime + i * 0.08;
        const tone = ctx.createOscillator();
        const gain = ctx.createGain();
        tone.frequency.value = 261.63 * 2 ** (key / 12);
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.12, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.95);
        tone.connect(gain).connect(ctx.destination);
        tone.start(start);
        tone.stop(start + 1);
      });
    } catch {
      setMuted(true);
    }
  }

  return (
    <div className="piano" role="group" aria-label="Playable piano">
      <div className="instrument" data-playing={playing.length > 0}>
        <div className="piano-panel">
          <img src="/icons/music-note.svg" alt="" width="24" height="24" />
          <span className="speaker" aria-hidden="true" />
          <button type="button" className="chord" aria-label="Play C major seventh chord"
            onClick={() => play(chord)}>
            <Play fill="currentColor" size={12} /> Cmaj7
          </button>
        </div>
        <div className="keybed">
          {notes.map((note, key) => {
            const sharp = note.endsWith('#');
            return (
              <button key={note} type="button" className={sharp ? 'sharp' : 'ivory'}
                data-active={playing.includes(key)} aria-label={'Play ' + note.replace('#', ' sharp')}
                onPointerDown={e => { if (e.button === 0) play([key]); }}
                onClick={e => { if (e.detail === 0) play([key]); }}>
                {!sharp && note}
              </button>
            );
          })}
        </div>
      </div>
      <span aria-hidden="true" className="annotation play-hint">
        <svg viewBox="0 0 74 47">
          <path d="M71 40Q23 44 6 4M3 21L6 4Q13 9 24 12" />
        </svg>
        Play a note
      </span>
      {muted && <span role="status">Audio unavailable on this device</span>}
    </div>
  );
}

export default function HobbiesSection() {
  const interests = profile.hobbies || [];
  const cards = interests.find(item => item.icon === 'trophy');
  const music = interests.find(item => item.icon === 'music');
  const more = interests.filter(item => item !== cards && item !== music);
  return (
    <section className="outside" id="about" tabIndex={-1} aria-labelledby="about-heading">
      <div className="outside-story">
        <h2 id="about-heading">Outside of <em>work</em></h2>
        {cards && <p>{cards.detail}</p>}
        {music && <p>{music.detail}</p>}
        {more.length > 0 && (
          <details>
            <summary className="text-link">More about me <ChevronDown size={17} /></summary>
            {more.map(({ title, detail }) => <p key={title}>{detail}</p>)}
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
              My GitHub <ArrowUpRight size={16} />
            </a>
          </details>
        )}
      </div>
      <div className="keepsakes">
        {cards?.badge && <FlipCard badge={cards.badge} />}
        <Piano />
      </div>
    </section>
  );
}
