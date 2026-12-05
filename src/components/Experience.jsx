import { motion } from 'framer-motion';
import { FaBriefcase, FaLinkedin } from 'react-icons/fa';
import { personalInfo, verifiedExperiences } from '../data/portfolioData';

function Experience() {
  const hasVerifiedExperience = verifiedExperiences.length > 0;

  return (
    <section id="experience" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">07 / Experience</span>
          <h2 className="section-title">Career Readiness &amp; Experience</h2>
          <p className="section-subtitle">
            Transparent record of professional readiness, ready to list verified internships and engineering roles.
          </p>
        </motion.div>

        {hasVerifiedExperience ? (
          <div className="timeline-wrapper">
            {verifiedExperiences.map((exp, index) => (
              <motion.article
                key={exp.id}
                className="timeline-item"
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="glass-card timeline-card">
                  <div className="timeline-top">
                    <div>
                      <h3 className="timeline-degree">{exp.role}</h3>
                      <div className="timeline-institution">{exp.organization}</div>
                    </div>
                    <div className="timeline-badges">
                      <span className="timeline-pill">{exp.duration}</span>
                      {exp.location && <span className="timeline-pill">{exp.location}</span>}
                    </div>
                  </div>
                  <ul className="timeline-highlights">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="timeline-highlight-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            className="glass-card experience-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div className="experience-empty-head">
              <span className="experience-icon-box" aria-hidden="true">
                <FaBriefcase />
              </span>
              <div>
                <h3 className="experience-title">
                  Entry-Level Candidate — Seeking First Industry Role
                </h3>
                <p className="experience-desc">
                  Currently completing B.Tech in Artificial Intelligence (2023–2026) and building hands-on academic projects in Python, React.js, Flask, MySQL, Machine Learning, Deep Learning, and Data Analysis. No prior corporate employment is listed here; this section is structured to display verified internships and software roles as they are added.
                </p>
              </div>
            </div>

            <div className="experience-readiness-grid">
              <div className="experience-readiness-item">
                <div className="experience-readiness-label">Target Roles</div>
                <div className="experience-readiness-text">
                  Full Stack Python Developer, Python Developer, Software Developer
                </div>
              </div>
              <div className="experience-readiness-item">
                <div className="experience-readiness-label">Project Experience</div>
                <div className="experience-readiness-text">
                  Academic full-stack web apps, deep learning pipelines, and EDA workflows
                </div>
              </div>
            </div>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FaLinkedin /> Connect on LinkedIn
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}

export default Experience;
