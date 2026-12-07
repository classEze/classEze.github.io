import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { experience, highlights, profile, projects, skillGroups } from './data/portfolio'
import ProjectCard from './components/ProjectCard'
import SectionTitle from './components/SectionTitle'

export default function App() {
  return <main>
    <nav className="nav shell">
      <a className="wordmark" href="#top">OC<span>.</span></a>
      <div className="nav-links"><a href="#work">Work</a><a href="#experience">Experience</a><a href="#skills">Capabilities</a><a href="#contact">Contact</a></div>
      <a className="nav-cta" href={`mailto:${profile.email}`}>Let’s talk <ArrowUpRight size={15}/></a>
    </nav>

    <section className="hero shell" id="top">
      <div className="hero-copy">
        <p className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SELECT OPPORTUNITIES</p>
        <h1>Building software<br/><em>that does the work.</em></h1>
        <p className="hero-summary">{profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">Explore selected work <ArrowDown size={16}/></a>
          <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16}/></a>
        </div>
        <div className="location"><MapPin size={15}/>{profile.location}</div>
      </div>
      <aside className="hero-aside">
        <div className="monogram">OC<span>.</span></div>
        <p className="aside-label">ENGINEERING FOCUS</p>
        <p className="aside-focus">Full-stack<br/>Backend systems<br/>Cloud delivery</p>
        <div className="aside-rule"/>
        <p className="aside-small">From product requirements to production operations.</p>
      </aside>
    </section>

    <section className="proof-band">
      <div className="shell proof-grid">{highlights.map(h => <div className="proof-item" key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>)}</div>
    </section>

    <section className="section shell" id="work">
      <SectionTitle eyebrow="01 / SELECTED WORK" title="Products with real-world context." description="A selection of enterprise products I have contributed to. The case studies should be expanded with approved architecture details and clearly attributed personal contributions."/>
      <div className="project-grid">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i}/>)}</div>
    </section>

    <section className="section section-tint" id="experience">
      <div className="shell">
        <SectionTitle eyebrow="02 / EXPERIENCE" title="A decade of building and shipping." description="Professional experience across fintech, agritech, insurance and enterprise software."/>
        <div className="timeline">{experience.map((item, i) => <article className="timeline-item" key={item.company}>
          <div className="timeline-index">0{i + 1}</div><div className="timeline-content"><div className="timeline-heading"><h3>{item.company}</h3><span>{item.period}</span></div><h4>{item.role}</h4><p>{item.detail}</p></div>
        </article>)}</div>
      </div>
    </section>

    <section className="section shell" id="skills">
      <SectionTitle eyebrow="03 / CAPABILITIES" title="A broad engineering toolkit." description="A practical mix of application engineering, backend systems and production delivery."/>
      <div className="skills-grid">{skillGroups.map(group => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
      <p className="skill-footnote">Additional experience: Go (working knowledge), C#, Python, PHP and related tooling.</p>
    </section>

    <section className="contact-section" id="contact"><div className="shell contact-inner">
      <p className="eyebrow">04 / CONTACT</p><h2>Have a meaningful<br/><em>engineering problem?</em></h2>
      <p className="contact-copy">I’m open to senior software engineering opportunities across full-stack, backend and software delivery roles.</p>
      <a className="button button-light" href={`mailto:${profile.email}`}>Start a conversation <Mail size={16}/></a>
      <div className="socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a></div>
    </div></section>
    <footer className="shell footer"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed to communicate the work, not just the tools.</span></footer>
  </main>
}
