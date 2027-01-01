import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Mail, X } from 'lucide-react';
import HobbiesSection from '../components/HobbiesSection';
import { PageLink } from '../components/PageLink';
import { profile } from '../data';
import './about.css';

const graduation = profile.graduationPhotos || [];
const friends = profile.workPhotos || [];
const photos = [...graduation, ...friends];

function PhotoViewer({ dialog, index, setIndex }) {
  const photo = photos[index];
  const swipeStart = useRef(null);
  const step = delta => setIndex(i => (i + delta + photos.length) % photos.length);

  function finishSwipe({ changedTouches }) {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = changedTouches[0].clientX - start.clientX;
    const dy = changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
  }

  return (
    <dialog ref={dialog} className="photo-viewer" aria-label="Photo album"
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <button type="button" className="close-photo" aria-label="Close photo" onClick={() => dialog.current.close()}>
        <X />
      </button>
      <figure>
        <img key={photo.image} src={photo.image} alt={photo.alt}
          onTouchStart={({ touches }) => { swipeStart.current = touches.length === 1 ? touches[0] : null; }}
          onTouchEnd={finishSwipe} />
        <figcaption>
          <button type="button" aria-label="Previous photo" onClick={() => step(-1)}><ArrowLeft /></button>
          <span aria-live="polite" aria-atomic="true">{photo.caption} <small>{index + 1} / {photos.length}</small></span>
          <button type="button" aria-label="Next photo" onClick={() => step(1)}><ArrowRight /></button>
        </figcaption>
      </figure>
    </dialog>
  );
}

export default function AboutPage() {
  const interests = profile.hobbies?.filter(item => !['trophy', 'music'].includes(item.icon));
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);

  function openPhoto(index) {
    setIndex(index);
    dialog.current.showModal();
  }

  return (
    <div className="page about-page">
      <header className="about-intro">
        <div className="about-copy">
          <h1>About <em>me</em></h1>
          <p className="about-lead">I’m {profile.name.split(' ')[0]}, an {profile.headline} based in {profile.location}.</p>
          {profile.about?.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          <PageLink className="text-link" to="/experience">My experience <ArrowRight size={17} /></PageLink>
        </div>
        {graduation.length > 0 && (
          <button type="button" className="grad-prints" onClick={() => openPhoto(0)} aria-haspopup="dialog"
            aria-label="Open photo album, starting with graduation day">
            {graduation[1] && <img className="second-print" src={graduation[1].image} alt="" />}
            <span className="instant">
              <img src={graduation[0].image} alt={graduation[0].alt} fetchPriority="high" />
              <span>{graduation[0].caption}<Expand aria-hidden="true" /></span>
            </span>
          </button>
        )}
      </header>
      {friends.length > 0 && (
        <section className="friends" aria-labelledby="friends-heading">
          <h2 id="friends-heading">Friends at <em>TRANSSION</em></h2>
          <div className="photo-row">
            {friends.map((photo, i) => (
              <button key={photo.image} type="button" onClick={() => openPhoto(graduation.length + i)}
                aria-haspopup="dialog" aria-label={'Enlarge photo, ' + photo.caption}>
                <img src={photo.image} alt={photo.alt} loading="lazy" />
                <span>{photo.caption}</span>
              </button>
            ))}
          </div>
        </section>
      )}
      {photos.length > 0 && <PhotoViewer dialog={dialog} index={index} setIndex={setIndex} />}
      <HobbiesSection onAboutPage />
      {interests?.length > 0 && (
        <section className="about-notes" aria-label="More interests">
          {interests.map(item => (
            <div key={item.title}>
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
              {item.icon === 'code' && (
                <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
                  My GitHub <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          ))}
        </section>
      )}
      <section className="invitation">
        <h2>Let’s talk.</h2>
        <PageLink className="btn primary" to="/contact"><Mail /> Get in touch</PageLink>
      </section>
    </div>
  );
}
