import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaGithub, FaInfoCircle } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

function Projects() {
  const [placeholderNotice, setPlaceholderNotice] = useState(null);

  const handleMissingLinkClick = (projectTitle, linkType) => {
    setPlaceholderNotice({
      projectTitle,
      linkType,
      message: `${linkType} URL for "${projectTitle}" is currently a placeholder. Add the real URL in src/data/portfolioData.js once published.`,
    });
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">03 / Featured Projects</span>
          <h2 className="section-title">Academic &amp; Data Science Work</h2>
          <p className="section-subtitle">
            Hands-on projects combining full-stack Python web architecture, deep learning, and exploratory data analysis.
          </p>
        </motion.div>

        {placeholderNotice && (
          <div className="inline-notice" style={{ marginBottom: '24px' }} role="status">
            <FaInfoCircle className="inline-notice-icon" />
            <span>{placeholderNotice.message}</span>
          </div>
        )}

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className="glass-card project-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div>
                <div className="project-top-row">
                  <span className="project-number">PROJECT {project.number}</span>
                  <span className="project-category-badge">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-impl-heading">Implementation Highlights</div>
                <ul className="project-impl-list">
                  {project.implementation.map((point) => (
                    <li key={point} className="project-impl-item">
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="project-impl-heading">Technologies</div>
                <div className="project-tech-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-actions">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <FaGithub /> GitHub Repository
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-placeholder btn-sm"
                    onClick={() => handleMissingLinkClick(project.title, 'GitHub repository')}
                    title="Placeholder: add repository URL in src/data/portfolioData.js"
                  >
                    <FaGithub /> GitHub (Link Pending)
                  </button>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FaExternalLinkAlt size={13} /> Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-placeholder btn-sm"
                    onClick={() => handleMissingLinkClick(project.title, 'Live Demo')}
                    title="Placeholder: add live demo URL in src/data/portfolioData.js"
                  >
                    <FaExternalLinkAlt size={13} /> Live Demo (Link Pending)
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
