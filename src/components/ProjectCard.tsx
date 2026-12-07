import { ArrowUpRight } from 'lucide-react'
type Project = { name: string; type: string; description: string; contribution: string; scale: string; technologies: string[] }
export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <article className="project-card">
    <div className="project-top"><span className="project-number">0{index + 1}</span><span className="project-type">{project.type}</span></div>
    <h3>{project.name}</h3><p>{project.description}</p>
    <div className="contribution"><strong>My contribution</strong><p>{project.contribution}</p></div>
    <p className="scale-note">{project.scale}</p>
    <div className="tags">{project.technologies.map(t => <span key={t}>{t}</span>)}</div>
    <span className="case-note">Case study details can be expanded as approved information becomes available <ArrowUpRight size={14} /></span>
  </article>
}
