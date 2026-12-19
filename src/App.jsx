import { useEffect } from 'react';
import Header from './components/Header';
import Icon from './components/Icon';
import ProjectCard from './components/ProjectCard';
import SectionHeading from './components/SectionHeading';
import {
  education,
  experience,
  projects,
  skillGroups,
  strengths,
} from './data/portfolio';

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      document.querySelectorAll('.reveal').forEach((element) => {
        element.classList.add('is-visible');
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />

      <main id="main-content">
        <section className="hero section-shell" id="top">
          <div className="hero__copy">
            <p className="availability">
              <span aria-hidden="true" />
              Available for entry-level opportunities
            </p>
            <p className="hero__role">Full Stack Developer</p>
            <h1>
              Chellappa <em>Herlan Pio.</em>
            </h1>
            <p className="hero__intro">
              I build responsive web applications with React.js, Java, Spring Boot,
              MySQL and REST APIs.
            </p>
            <ul className="hero__skills" aria-label="Key skills">
              <li>React.js</li>
              <li>Java</li>
              <li>Spring Boot</li>
              <li>MySQL</li>
            </ul>
            <div className="hero__actions">
              <a className="button button--primary" href="#projects">
                View projects
                <Icon name="arrow" size={18} />
              </a>
              <a className="button button--secondary" href="#contact">
                Contact me
                <Icon name="mail" size={18} />
              </a>
            </div>
            <a className="hero__resume" href="/resume.pdf" download>
              <Icon name="download" size={17} />
              Download resume
            </a>
            <div className="social-row" aria-label="Social links">
              <a
                href="https://github.com/HerlanPio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
              >
                <Icon name="github" size={19} />
              </a>
              <a
                href="https://www.linkedin.com/in/herlan-pio-12012003hp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
              >
                <Icon name="linkedin" size={19} />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=herlansworkspace%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Gmail to send an email"
              >
                <Icon name="mail" size={19} />
              </a>
            </div>
          </div>

          <div className="hero__panel reveal" aria-label="Current development focus">
            <div className="hero-panel__top">
              <span>Developer profile</span>
              <span>HP / 01</span>
            </div>
            <div className="hero-panel__body">
              <p className="hero-panel__label">Current focus</p>
              <p className="hero-panel__statement">
                Turning strong fundamentals into reliable full-stack products.
              </p>
              <dl>
                <div>
                  <dt>Role</dt>
                  <dd>Full Stack Developer</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>B.Sc. Computer Science</dd>
                </div>
                <div>
                  <dt>Location</dt>
                  <dd>Nagercoil, Tamil Nadu, India</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section-shell projects-section" id="projects">
          <SectionHeading
            index="01"
            eyebrow="Selected work"
            title="Projects built to practice real product thinking."
            description="Four projects covering project management, social discovery, e-commerce and a personal portfolio."
          />
          <div className="projects-list">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="section-shell experience-section" id="experience">
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Software Engineer Intern at Abhyaz."
            description={`${experience.dates}`}
          />
          <ul className="experience-list reveal">
            {experience.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        </section>

        <section className="section-shell skills-section" id="skills">
          <SectionHeading
            index="03"
            eyebrow="Technical skills"
            title="A practical full-stack toolkit."
            description="Core technologies I use to build and understand applications from interface to data."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <article className="skill-card reveal" key={group.title}>
                <div className="skill-card__top">
                  <span>0{index + 1}</span>
                  <span>{group.eyebrow}</span>
                </div>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell about-section" id="about">
          <SectionHeading
            index="04"
            eyebrow="About"
            title="A grounded approach to development."
          />
          <div className="about-grid reveal">
            <p className="about-grid__lead">
              I’m a Computer Science graduate who enjoys understanding a problem
              before choosing the tools to solve it.
            </p>
            <div className="about-grid__copy">
              <p>
                I build web applications with React.js, Java, Spring Boot and
                MySQL. My work includes responsive user interfaces, RESTful APIs
                and database-backed features.
              </p>
              <p>
                I learn by building, reviewing my work and improving one detail at
                a time. I use Git and GitHub to manage code and collaborate.
              </p>
            </div>
          </div>
        </section>

        <section className="section-shell education-section" id="education">
          <SectionHeading
            index="05"
            eyebrow="Education and certification"
            title="Computer Science foundation."
          />
          <div className="education-records">
            <article className="education-row reveal">
              <div>
                <p className="education-row__year">{education.dates}</p>
                <h3>{education.degree}</h3>
              </div>
              <p>
                {education.institution}
                <br />
                CGPA: {education.cgpa}
              </p>
            </article>
            <article className="education-row education-row--certification reveal">
              <div>
                <p className="education-row__year">
                  {education.certificationDates}
                </p>
                <h3>{education.certification}</h3>
              </div>
              <p>
                {education.certificationProvider}
                <br />
                {education.certificationDetails}
              </p>
            </article>
          </div>
        </section>

        <section className="section-shell strengths-section">
          <SectionHeading
            index="06"
            eyebrow="What I bring"
            title="The habits behind the code."
          />
          <div className="strengths-grid">
            {strengths.map((strength, index) => (
              <div className="strength reveal" key={strength}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{strength}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section-shell contact-section" id="contact">
          <div className="contact-section__inner reveal">
            <p className="contact-section__kicker">Start a conversation</p>
            <h2>Interested in a motivated junior developer?</h2>
            <p>
              I’m open to entry-level software development opportunities and
              conversations about practical web products.
            </p>
            <div className="contact-actions">
              <a
                className="button button--primary"
                href="https://mail.google.com/mail/?view=cm&fs=1&to=herlansworkspace%40gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Email me
                <Icon name="mail" size={18} />
              </a>
              <a
                className="text-link"
                href="https://www.linkedin.com/in/herlan-pio-12012003hp"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <Icon name="external" size={16} />
              </a>
            </div>
            <p className="contact-email">
              Or email me at{' '}
              <a href="mailto:herlansworkspace@gmail.com">
                herlansworkspace@gmail.com
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Herlan Pio</p>
        <p>Built with React and focused intent.</p>
        <div>
          <a
            href="https://github.com/HerlanPio"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/herlan-pio-12012003hp"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="/resume.pdf" download>
            Resume
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;