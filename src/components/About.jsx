import { motion } from 'framer-motion';
import { FaCode, FaGraduationCap, FaLaptopCode, FaUserTie } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">01 / About Me</span>
          <h2 className="section-title">Engineering Foundation &amp; Focus</h2>
          <p className="section-subtitle">
            Combining Python engineering, database fundamentals, and frontend development with AI coursework.
          </p>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="glass-card about-main-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <p className="about-summary-text">{personalInfo.summary}</p>

            <div className="about-roles-block">
              <div className="about-roles-label">Target Roles</div>
              <div className="tag-list">
                {personalInfo.targetRoles.map((role) => (
                  <span key={role} className="tag-pill tag-pill-accent">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.aside
            className="glass-card about-side-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            aria-label="Profile Snapshot"
          >
            <div className="about-fact-list">
              <div className="about-fact-item">
                <span className="about-fact-icon" aria-hidden="true">
                  <FaUserTie />
                </span>
                <div>
                  <span className="about-fact-label">Primary Title</span>
                  <span className="about-fact-value">{personalInfo.professionalTitle}</span>
                </div>
              </div>

              <div className="about-fact-item">
                <span className="about-fact-icon" aria-hidden="true">
                  <FaGraduationCap />
                </span>
                <div>
                  <span className="about-fact-label">Degree</span>
                  <span className="about-fact-value">B.Tech in Artificial Intelligence</span>
                </div>
              </div>

              <div className="about-fact-item">
                <span className="about-fact-icon" aria-hidden="true">
                  <FaCode />
                </span>
                <div>
                  <span className="about-fact-label">Core Stack</span>
                  <span className="about-fact-value">Python, React.js, MySQL, HTML/CSS/JS</span>
                </div>
              </div>

              <div className="about-fact-item">
                <span className="about-fact-icon" aria-hidden="true">
                  <FaLaptopCode />
                </span>
                <div>
                  <span className="about-fact-label">Applied Domains</span>
                  <span className="about-fact-value">Web Dev, ML, Deep Learning &amp; Data Analysis</span>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

export default About;
