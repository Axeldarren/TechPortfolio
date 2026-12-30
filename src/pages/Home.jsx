import PageTitle from '../components/PageTitle';
import { PageLink as Link } from '../components/PageLink';
import ProductSpotlight from '../components/ProductSpotlight';
import { ArrowDown, FileText, Mail, MapPin } from 'lucide-react';
import { profile, experiences } from '../data';
import Portrait from '../components/Portrait';
import SocialLinks from '../components/SocialLinks';
import HobbiesSection from '../components/HobbiesSection';
import Career from '../components/Career';
import SelectedProjects from '../components/SelectedProjects';
import './home.css';

export default function HomePage() {
  const current = experiences.find(role => role.current);
  const showSpotlight = current?.spotlight?.title && current.spotlight.summary;

  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="location"><MapPin size={16} /> {profile.location}</div>
          <PageTitle path="/">Hi, I’m <span>{profile.name.split(' ')[0]}.</span></PageTitle>
          {current && (
            <p className="role">{profile.headline || current.role} <br />at <Link to="/experience">{current.company}</Link></p>
          )}
          <p className="bio">{profile.intro}</p>
          <div className="hero-actions">
            {showSpotlight
              ? <a className="btn primary" href="#work">See my work <ArrowDown /></a>
              : <Link className="btn primary" to="/contact"><Mail /> Get in touch</Link>}
            <a className="btn" href={profile.cv} target="_blank" rel="noreferrer"><FileText /> View CV</a>
            <SocialLinks />
          </div>
        </div>
        <Portrait />
      </section>
      {showSpotlight && <ProductSpotlight role={current} />}
      <Career />
      <SelectedProjects />
      <HobbiesSection />
      <section className="invitation">
        <h2>Let’s talk.</h2>
        <Link className="btn primary" to="/contact"><Mail /> Get in touch</Link>
      </section>
    </>
  );
}
