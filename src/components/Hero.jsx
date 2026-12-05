import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaArrowDown,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaGraduationCap,
  FaInfoCircle,
  FaLinkedin,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { useResumeActions } from '../services/resumeService';

function Hero() {
  const titles = personalInfo.animatedTitles;
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const { resumeReady, resumeNotice, onDownloadResume, onViewResume } = useResumeActions();

  useEffect(() => {
    const currentFullTitle = titles[titleIndex];
    let timeoutId;

    if (!isDeleting && displayedText.length < currentFullTitle.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentFullTitle.slice(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText.length === currentFullTitle.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentFullTitle.slice(0, displayedText.length - 1));
      }, 38);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, titleIndex, titles]);

  return (
    <section id="home" className="hero-section">
      {/* Subtle abstract grid, ambient gradients & geometric background */}
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-glow hero-glow-primary" aria-hidden="true" />
      <div className="hero-glow hero-glow-secondary" aria-hidden="true" />

      <div className="hero-geometry" aria-hidden="true">
        <svg viewBox="0 0 600 600" fill="none" className="hero-geometry-svg">
          <circle
            cx="330"
            cy="280"
            r="220"
            stroke="url(#heroGeoGrad1)"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="330" cy="280" r="155" stroke="url(#heroGeoGrad2)" strokeWidth="1" />
          <circle cx="330" cy="280" r="90" stroke="#22D3EE" strokeOpacity="0.16" strokeWidth="1" />
          <polygon
            points="330,86 498,376 162,376"
            stroke="#3B82F6"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <line x1="80" y1="280" x2="570" y2="280" stroke="#94A3B8" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="330" y1="40" x2="330" y2="530" stroke="#94A3B8" strokeOpacity="0.08" strokeWidth="1" />
          <circle cx="330" cy="60" r="3.5" fill="#22D3EE" fillOpacity="0.5" />
          <circle cx="485" cy="280" r="3.5" fill="#3B82F6" fillOpacity="0.55" />
          <circle cx="215" cy="390" r="3" fill="#22D3EE" fillOpacity="0.4" />
          <defs>
            <linearGradient id="heroGeoGrad1" x1="110" y1="60" x2="550" y2="500" gradientUnits="userSpaceOnUse">
              <stop stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="1" stopColor="#3B82F6" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="heroGeoGrad2" x1="175" y1="125" x2="485" y2="435" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity="0.05" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-status-pill">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>Open to Entry-Level Python &amp; Software Developer Roles</span>
          </div>

          <p className="hero-greeting">Hello, I&apos;m</p>

          <h1 className="hero-heading">
            <span className="hero-name-highlight">{personalInfo.displayName}</span>
          </h1>

          <div className="hero-title-block">
            <span className="hero-primary-title">{personalInfo.professionalTitle}</span>
            <span className="hero-title-divider" aria-hidden="true" />
            <div className="hero-role-row" aria-live="polite">
              <span className="hero-role-prompt" aria-hidden="true">
                &gt;_
              </span>
              <span>{displayedText}</span>
              <span className="hero-typing-cursor" aria-hidden="true" />
            </div>
          </div>

          <p className="hero-description">{personalInfo.heroIntro}</p>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              View Projects <FaArrowDown size={14} />
            </a>

            {resumeReady ? (
              <>
                <a
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeFilename}
                  className="btn btn-secondary"
                >
                  <FaDownload size={14} /> Download Resume
                </a>
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <FaExternalLinkAlt size={13} /> View Resume
                </a>
              </>
            ) : (
              <>
                <button type="button" onClick={onDownloadResume} className="btn btn-secondary">
                  <FaDownload size={14} /> Download Resume
                </button>
                <button type="button" onClick={onViewResume} className="btn btn-ghost">
                  <FaExternalLinkAlt size={13} /> View Resume
                </button>
              </>
            )}

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaGithub size={17} /> GitHub
            </a>

            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FaLinkedin size={17} /> LinkedIn
            </a>
          </div>

          {resumeNotice && (
            <div className="inline-notice inline-notice-warning" style={{ marginBottom: '20px', maxWidth: '680px' }} role="status">
              <FaInfoCircle className="inline-notice-icon" />
              <span>{resumeNotice}</span>
            </div>
          )}

          <div className="hero-meta-strip">
            <span className="hero-meta-item">
              <FaGraduationCap /> B.Tech AI (2023–2026)
            </span>
            <span className="hero-meta-item">
              <FaMapMarkerAlt /> Narasaraopet, India
            </span>
            <a href={personalInfo.emailHref} className="hero-meta-item">
              <FaEnvelope /> {personalInfo.email}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
