import { motion } from 'framer-motion';
import {
  FaBrain,
  FaChartBar,
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaGlobe,
  FaHtml5,
  FaJs,
  FaLayerGroup,
  FaPython,
  FaReact,
  FaTerminal,
} from 'react-icons/fa';
import { SiMysql } from 'react-icons/si';
import { skillCategories } from '../data/portfolioData';

const SKILL_ICON_MAP = {
  python: FaPython,
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: FaJs,
  react: FaReact,
  mysql: SiMysql,
  vscode: FaCode,
  terminal: FaTerminal,
  git: FaGitAlt,
  github: FaGithub,
  web: FaGlobe,
  ml: FaLayerGroup,
  dl: FaBrain,
  data: FaChartBar,
};

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">02 / Technical Skills</span>
          <h2 className="section-title">Tools, Languages &amp; Domains</h2>
          <p className="section-subtitle">
            Technologies and technical areas applied across academic projects and continuous learning.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((group, index) => (
            <motion.article
              key={group.id}
              className="glass-card skill-category-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div>
                <div className="skill-category-head">
                  <h3 className="skill-category-title">{group.category}</h3>
                  <span className="skill-category-count">
                    {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>
                <p className="skill-category-desc">{group.description}</p>
              </div>

              <div className="skill-chips">
                {group.skills.map((skill) => {
                  const IconComponent = SKILL_ICON_MAP[skill.iconKey] || FaDatabase;
                  return (
                    <div key={skill.name} className="skill-chip">
                      <IconComponent className="skill-chip-icon" aria-hidden="true" />
                      <span>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
