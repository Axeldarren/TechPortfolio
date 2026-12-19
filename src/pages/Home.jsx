import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';
import { profile, experiences, allProjects } from '../data';
import Portrait from '../components/Portrait';
import SocialLinks from '../components/SocialLinks';
import ExperienceList from '../components/ExperienceList';
import ProjectGrid from '../components/ProjectGrid';

function SectionHeading({ title, path }) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      <Link className="text-link" to={path} aria-label={'View all ' + title.toLowerCase()}>
        View all <ArrowRight size={17} />
      </Link>
    </div>
  );
}

export default function HomePage() {
  const current = experiences.find(role => role.current);
  const featured = allProjects.filter(project => project.featured);

  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="location"><MapPin size={16} /> {profile.location}</div>
          <h1>Hi, I’m <span>{profile.name.split(' ')[0]}.</span></h1>
          {current && (
            <p className="role">{current.role} <br />at <Link to="/experience">{current.company}</Link></p>
          )}
          <p className="bio">{profile.intro}</p>
          <div className="hero-actions">
            <Link className="btn primary" to="/contact"><Mail /> Get in touch</Link>
            <a className="btn" href={profile.cv} target="_blank" rel="noreferrer"><FileText /> View CV</a>
            <SocialLinks />
          </div>
        </div>
        <Portrait />
      </section>
      <section className="home-section">
        <SectionHeading title="Experience" path="/experience" />
        <ExperienceList items={experiences} preview />
      </section>
      {featured.length > 0 && (
        <section className="home-section">
          <SectionHeading title="Featured projects" path="/projects" />
          <ProjectGrid projects={featured} preview />
        </section>
      )}
      <section className="invitation">
        <h2>Let’s talk.</h2>
        <Link className="btn primary" to="/contact"><Mail /> Get in touch</Link>
      </section>
    </>
  );
}
