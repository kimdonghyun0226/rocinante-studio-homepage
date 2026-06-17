import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    name: 'RunningSlate',
    type: 'Movie & Drama Review Platform',
    text: 'A review platform where movies, dramas, reactions, and taste feel social, quick, and alive.',
  },
  {
    name: 'whatis',
    type: 'AI-powered Visual Understanding Tool',
    text: 'A visual understanding tool that turns images into clear answers, context, and playful discovery.',
  },
  {
    name: 'Joy Lab',
    type: 'Experimental Creative Projects',
    text: 'A small experimental lab for prototypes, interactive toys, AI ideas, and strange delightful moments.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Playful projects, built with discipline.</h2>
      </div>
      <div className="studio-card-grid project-grid">
        {projects.map((project, index) => (
          <article className="studio-card project-card" key={project.name}>
            <div>
              <p className="card-kicker project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p>{project.text}</p>
            </div>
            <a href="#contact" aria-label={`${project.name} inquiry`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
