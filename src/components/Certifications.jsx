import { motion } from 'framer-motion';
import { FaAward, FaExternalLinkAlt } from 'react-icons/fa';
import { certifications } from '../data/portfolioData';

function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">06 / Certifications</span>
          <h2 className="section-title">Verified Courses &amp; Credentials</h2>
          <p className="section-subtitle">
            Completed certifications and technical workshop participation across AI, Python Data Science, IoT, and Android.
          </p>
        </motion.div>

        <div className="certifications-grid">
          {certifications.map((cert, index) => (
            <motion.article
              key={cert.id}
              className="glass-card cert-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
            >
              <div className="cert-main">
                <span className="cert-icon-box" aria-hidden="true">
                  <FaAward />
                </span>

                <div>
                  <span className="cert-badge">{cert.badge}</span>
                  <h3 className="cert-title">{cert.title}</h3>
                  <p className="cert-issuer">{cert.issuer}</p>

                  <div className="cert-action-row">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        View Credential <FaExternalLinkAlt size={12} />
                      </a>
                    ) : (
                      <span className="cert-slot-note">
                        Certificate image / PDF link slot ready
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
