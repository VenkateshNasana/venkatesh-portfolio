import { motion } from 'framer-motion';
import { FaDownload, FaExternalLinkAlt, FaFilePdf, FaInfoCircle } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useResumeActions } from '../services/resumeService';

function Resume() {
  const { resumeReady, resumeNotice, onDownloadResume, onViewResume } = useResumeActions();

  return (
    <section id="resume" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">08 / Resume</span>
          <h2 className="section-title">Curriculum Vitae</h2>
          <p className="section-subtitle">
            View online or download a formatted PDF copy of my academic background, projects, skills, and certifications.
          </p>
        </motion.div>

        <motion.div
          className="glass-card resume-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <h3 className="resume-title">View or Download Resume PDF</h3>
            <p className="resume-desc">
              Served directly from the portfolio static asset path below. Open it in a new browser tab or download a copy with one click.
            </p>
            <code className="resume-path-code">public/assets/resume/Venkatesh-Resume.pdf</code>
          </div>

          <div className="resume-action-panel">
            <div className="resume-file-meta">
              <span className="resume-file-icon" aria-hidden="true">
                <FaFilePdf />
              </span>
              <div>
                <div className="resume-file-name">{personalInfo.resumeFilename}</div>
                <div className="resume-file-status">
                  {resumeReady === null && 'Checking file availability...'}
                  {resumeReady === true && 'PDF ready to view & download'}
                  {resumeReady === false && 'Awaiting final PDF in public/assets/resume/'}
                </div>
              </div>
            </div>

            <div className="resume-button-group">
              {resumeReady ? (
                <>
                  <a
                    href={personalInfo.resumePath}
                    download={personalInfo.resumeFilename}
                    className="btn btn-primary"
                  >
                    <FaDownload size={14} /> Download Resume
                  </a>
                  <a
                    href={personalInfo.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <FaExternalLinkAlt size={13} /> View Resume
                  </a>
                </>
              ) : (
                <>
                  <button type="button" onClick={onDownloadResume} className="btn btn-primary">
                    <FaDownload size={14} /> Download Resume
                  </button>
                  <button type="button" onClick={onViewResume} className="btn btn-secondary">
                    <FaExternalLinkAlt size={13} /> View Resume
                  </button>
                </>
              )}
            </div>

            {resumeNotice && (
              <div className="inline-notice inline-notice-warning" role="status">
                <FaInfoCircle className="inline-notice-icon" />
                <span>{resumeNotice}</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Resume;
