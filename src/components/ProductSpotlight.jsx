import { useState } from 'react';
import Recognition from './Recognition';
import './product-spotlight.css';

function FieldNotes({ note }) {
  return (
    <figure className="field-notes">
      <div className="notebook">
        <div className="binding" aria-hidden="true">
          {Array.from({ length: 14 }, (_, index) => <i key={index} />)}
        </div>
        <div className="note-page" key={note.label}>
          <p>{note.title}</p>
          <div className="note-figures">
            <div><b>{note.fromValue}</b>{note.fromLabel}</div>
            <svg viewBox="0 0 102 56" fill="none" aria-hidden="true">
              <path d="M4 40Q40 4 96 26 M76 5Q83 16 97 26Q82 31 73 43" />
            </svg>
            <div>
              <b>{note.toValue}</b>{note.toLabel}
              <svg viewBox="0 0 100 14" fill="none" aria-hidden="true">
                <path d="M3 10Q45 1 96 6M17 12Q47 7 75 8" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="rollerball" aria-hidden="true"><i /></div>
    </figure>
  );
}

export default function ProductSpotlight({ role }) {
  const [index, setIndex] = useState(0);
  const { notes, recognition } = role.spotlight;
  const note = notes[index];

  return (
    <section className="product-spotlight" id="work" tabIndex={-1} aria-label={'My work at ' + role.company}>
      <div className="product-decision">
        {notes.length > 1 && (
          <div className="note-switch" role="radiogroup" aria-label="Product stories">
            {notes.map(({ label }, i) => (
              <label key={label}>
                <input type="radio" name="product-note" value={label}
                  checked={i === index} onChange={() => setIndex(i)} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        )}
        <div className="note-content" aria-live="polite" aria-atomic="true">
          <div className="note-story" key={note.label}>
            <h2>{note.heading} {note.emphasis && <em>{note.emphasis}</em>}</h2>
            <p>{note.summary}</p>
          </div>
          <FieldNotes note={note} />
        </div>
      </div>
      <Recognition groups={recognition} />
    </section>
  );
}
