import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';
import { educationTimeline } from '../data/portfolioData';

function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">05 / Education</span>
          <h2 className="section-title">Academic Timeline</h2>
          <p className="section-subtitle">
            Undergraduate degree specializing in Artificial Intelligence.
          </p>
        </motion.div>

        <div className="timeline-wrapper">
          {educationTimeline.map((edu, index) => (
            <motion.article
              key={edu.id}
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
                    <h3 className="timeline-degree">
                      <FaGraduationCap
                        style={{
                          display: 'inline',
                          marginRight: '10px',
                          verticalAlign: '-2px',
                          color: 'var(--accent-cyan)',
                        }}
                        aria-hidden="true"
                      />
                      {edu.degree}
                    </h3>
                    <div className="timeline-institution">{edu.institution}</div>
                  </div>

                  <div className="timeline-badges">
                    <span className="timeline-pill">{edu.duration}</span>
                    <span className="timeline-pill timeline-pill-score">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </div>

                <ul className="timeline-highlights">
                  {edu.highlights.map((item) => (
                    <li key={item} className="timeline-highlight-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
