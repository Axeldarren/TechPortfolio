import { ChevronDown } from 'lucide-react';
import useReveal from '../hooks/useReveal';
import { profile } from '../data';
import Recognition from './Recognition';
import './product-spotlight.css';

export default function ProductSpotlight({ role }) {
  const { spotlight: item, bullets: [firstPoint, ...notes] } = role;
  const diagram = useReveal();
  const hasDiagram = item.fromValue && item.toValue && item.fromLabel && item.toLabel;

  return (
    <section className="product-spotlight" id="work" tabIndex={-1} aria-labelledby="spotlight-title">
      <div className="product-decision">
        <div>
          <p className="product-company">{profile.headline || role.role} · {role.company}</p>
          <h2 id="spotlight-title">{item.title}</h2>
          <p>{item.summary || firstPoint}</p>
        </div>
        {hasDiagram && (
          <div className="product-diagram" ref={diagram}>
            <div><strong>{item.fromValue}</strong>{item.fromLabel}</div>
            <svg viewBox="0 0 118 56" fill="none" aria-hidden="true">
              <path d="M6 37Q47 6 111 27 M91 6Q96 16 112 27Q95 33 84 46" />
            </svg>
            <div>
              <strong>{item.toValue}
                <svg viewBox="0 0 100 14" fill="none" aria-hidden="true">
                  <path d="M3 10Q45 1 96 6M17 12Q47 7 75 8" />
                </svg>
              </strong>
              {item.toLabel}
            </div>
          </div>
        )}
      </div>
      {notes.length > 0 && (
        <details className="product-notes">
          <summary>Research and proposals <ChevronDown aria-hidden="true" size={17} /></summary>
          <ul>{notes.map((text, index) => <li key={index}>{text}</li>)}</ul>
        </details>
      )}
      <Recognition groups={item.recognition} />
    </section>
  );
}
