import { FaEnvelope, FaGithub, FaLinkedin, FaPhoneAlt } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="footer-name">{personalInfo.displayName}</div>
          <p className="footer-copy">
            &copy; {currentYear} {personalInfo.fullName}. {personalInfo.professionalTitle}.
          </p>
        </div>

        <div className="footer-links" aria-label="Footer Quick Links">
          <a href={personalInfo.emailHref} className="footer-link">
            <FaEnvelope size={14} /> Email
          </a>
          <a href={personalInfo.phoneHref} className="footer-link">
            <FaPhoneAlt size={13} /> Call
          </a>
          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <FaGithub size={15} /> GitHub
          </a>
          <a
            href={personalInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            <FaLinkedin size={15} /> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
