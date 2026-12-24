import PageTitle from '../components/PageTitle';
import { PageLink as Link } from '../components/PageLink';
import { ArrowRight, FileText, Mail, MapPin } from 'lucide-react';
import { profile, experiences, allProjects, groupCompanies } from '../data';
import Portrait from '../components/Portrait';
import SocialLinks from '../components/SocialLinks';
import ExperienceList from '../components/ExperienceList';
import ProjectGrid from '../components/ProjectGrid';
import HobbiesSection from '../components/HobbiesSection';
import useReveal from '../hooks/useReveal';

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

function CompanyStrip() {
  const ref = useReveal(0.12);
  return (
    <section ref={ref} className="teams reveal">
      <h2>Teams I’ve worked with</h2>
      <div>
        {groupCompanies(experiences).map(([{ company, logo, logoDark, shortName }]) => (
          <Link key={company} to={'/experience?company=' + encodeURIComponent(company)}
            aria-label={'Experience at ' + company}>
            {logo && (
              <>
                <img className={logoDark ? 'logo-light has-dark' : 'logo-light'} alt="" src={logo} />
                {logoDark && <img className="logo-dark" alt="" src={logoDark} />}
              </>
            )}
            {shortName || (!logo && company)}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const current = experiences.find(role => role.current);
  const featured = allProjects.filter(project => project.featured);
  const projectsRef = useReveal(0.1);
  const expRef = useReveal(0.1);
  const inviteRef = useReveal(0.15);

  return (
    <>
      <section className="hero">
        <div className="intro">
          <div className="location"><MapPin size={16} /> {profile.location}</div>
          <PageTitle path="/">Hi, I’m <span>{profile.name.split(' ')[0]}.</span></PageTitle>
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
      <CompanyStrip />
      {featured.length > 0 && (
        <section ref={projectsRef} className="home-section reveal">
          <SectionHeading title="Featured projects" path="/projects" />
          <ProjectGrid projects={featured} preview />
        </section>
      )}
      <section ref={expRef} className="home-section reveal">
        <SectionHeading title="Experience" path="/experience" />
        <ExperienceList items={experiences} preview />
      </section>
      <HobbiesSection />
      <section ref={inviteRef} className="invitation reveal">
        <h2>Let’s talk.</h2>
        <Link className="btn primary" to="/contact"><Mail /> Get in touch</Link>
      </section>
    </>
  );
}
