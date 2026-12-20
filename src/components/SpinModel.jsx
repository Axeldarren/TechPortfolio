import { useEffect, useRef, useState } from 'react';
import { profile } from '../data';

// A still frame loads first, so the controls also work before WebGL is ready.
export default function SpinModel({ scene, poster, label }) {
  const canvas = useRef(null);
  const model = useRef(null);
  const angle = useRef(0);
  const frame = useRef(0);
  const drag = useRef(null);
  const [back, setBack] = useState(false);
  const [ready, setReady] = useState(false);
  const camera = scene === 'camera';

  const [requested, setRequested] = useState(!camera);

  useEffect(() => {
    if (!requested) return;
    let active = true;
    async function load() {
      const module = camera ? await import('./camera') : await import('./island');
      if (!active) return;
      model.current = camera
        ? module.createCamera(canvas.current, profile.photo)
        : module.createIsland(canvas.current, scene);
      if (model.current) {
        model.current.draw(angle.current);
        setReady(true);
      }
    }
    load().catch(() => { /* Keep the static artwork on devices without WebGL. */ });
    return () => {
      active = false;
      cancelAnimationFrame(frame.current);
      model.current?.dispose();
      model.current = null;
    };
  }, [scene, camera, requested]);

  function draw(value) {
    angle.current = value;
    model.current?.draw(value);
    if (!model.current && camera) setBack(Math.cos((value - 25) * Math.PI / 180) < 0);
  }

  function turn(step) {
    cancelAnimationFrame(frame.current);
    const start = angle.current;
    const time = performance.now();
    if (!ready || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(start + step);
      return;
    }
    function animate(now) {
      const t = Math.min(1, (now - time) / 580);
      draw(start + step * (1 - (1 - t) ** 3));
      if (t < 1) frame.current = requestAnimationFrame(animate);
    }
    frame.current = requestAnimationFrame(animate);
  }

  return (
    <button className={'spin ' + scene} disabled={!camera && !ready} aria-label={label}
      onPointerEnter={() => setRequested(true)} onFocus={() => setRequested(true)}
      onPointerDown={e => {
        setRequested(true);
        if (!e.isPrimary || e.button !== 0) return;
        cancelAnimationFrame(frame.current);
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, from: angle.current, moved: false };
      }}
      onPointerMove={e => {
        if (!drag.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const dx = e.clientX - drag.current.x;
        if (Math.abs(dx) > 4) drag.current.moved = true;
        if (drag.current.moved) draw(drag.current.from + dx * 320 / e.currentTarget.offsetWidth);
      }}
      onPointerCancel={() => { drag.current = null; }}
      onClick={e => {
        if (!e.detail || !drag.current?.moved) turn(camera ? 180 : 90);
        drag.current = null;
      }}
      onKeyDown={e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        turn((e.key === 'ArrowLeft' ? -1 : 1) * (ready ? 45 : 180));
      }}>
      <img hidden={ready} src={camera && back ? '/camera-back.png' : poster} draggable="false" alt="" />
      <canvas hidden={!ready} ref={canvas} aria-hidden="true" />
      {camera && <span aria-hidden="true">spin me
        <svg width="52" height="30" viewBox="0 0 52 30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M2 5Q9 35 47 12m-13-2 14 1-6 13" />
        </svg>
      </span>}
      {!camera && ready && <span>Drag to rotate</span>}
    </button>
  );
}
