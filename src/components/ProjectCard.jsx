import Icon from './Icon';

function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-entry reveal ${index % 2 ? 'project-entry--reverse' : ''}`}
    >
      <div
        className="project-entry__visual"
        aria-hidden={project.screenshot ? undefined : true}
      >
        {project.screenshot ? (
          <img
            className="project-screenshot"
            src={project.screenshot}
            alt={project.screenshotAlt}
            loading="lazy"
          />
        ) : (
          <div className="project-window">
            <div className="project-window__bar">
              <span />
              <span />
              <span />
            </div>
            <div className="project-window__body">
              <span className="project-window__number">{project.number}</span>
              <p className="project-window__title">{project.title}</p>
              <p className="project-window__subtitle">{project.subtitle}</p>
              <div className="project-window__grid">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="project-entry__content">
        <p className="project-kicker">{project.subtitle}</p>
        <h3>{project.title}</h3>
        <div className="project-story">
          <div>
            <span>Problem</span>
            <p>{project.problem}</p>
          </div>
          <div>
            <span>My contribution</span>
            <p>{project.contribution}</p>
          </div>
          <div>
            <span>Outcome</span>
            <p>{project.outcome}</p>
          </div>
        </div>

        <ul className="project-feature-list" aria-label={`${project.title} key features`}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <ul className="tag-list" aria-label={`${project.title} technologies`}>
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="project-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={18} />
            GitHub repository
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer">
            Live demo
            <Icon name="external" size={17} />
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
