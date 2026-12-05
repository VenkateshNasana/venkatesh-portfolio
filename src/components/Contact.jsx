import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCheck,
  FaCopy,
  FaEnvelope,
  FaGithub,
  FaInfoCircle,
  FaLinkedin,
  FaPaperPlane,
  FaPhoneAlt,
} from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

function Contact() {
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    subject: '',
    message: '',
  });

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; direct links still work.
    }
  };

  const handleOpenMailClient = (event) => {
    event.preventDefault();
    const subject = formState.subject.trim() || 'Portfolio Inquiry';
    const senderLine = formState.name.trim() ? `From: ${formState.name.trim()}\n\n` : '';
    const body = `${senderLine}${formState.message.trim()}`;
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">09 / Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Available for Full Stack Python Developer, Python Developer, Software Developer, and entry-level engineering opportunities.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="glass-card contact-info-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <h3 className="contact-card-title">Direct Contact Details</h3>
            <p className="contact-card-subtitle">
              Reach out directly via email, phone, GitHub, or LinkedIn.
            </p>

            <div className="contact-methods">
              <div className="contact-method-row">
                <a href={personalInfo.emailHref} className="contact-method-left">
                  <span className="contact-method-icon" aria-hidden="true">
                    <FaEnvelope />
                  </span>
                  <span>
                    <span className="contact-method-label">Email</span>
                    <span className="contact-method-value">{personalInfo.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  aria-label="Copy email address"
                >
                  {copiedField === 'email' ? (
                    <>
                      <FaCheck /> Copied
                    </>
                  ) : (
                    <>
                      <FaCopy /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="contact-method-row">
                <a href={personalInfo.phoneHref} className="contact-method-left">
                  <span className="contact-method-icon" aria-hidden="true">
                    <FaPhoneAlt />
                  </span>
                  <span>
                    <span className="contact-method-label">Phone</span>
                    <span className="contact-method-value">{personalInfo.phone}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="contact-copy-btn"
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  aria-label="Copy phone number"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <FaCheck /> Copied
                    </>
                  ) : (
                    <>
                      <FaCopy /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="contact-social-buttons">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FaGithub /> GitHub Profile
              </a>
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <FaLinkedin /> Connect on LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div
            className="glass-card contact-composer-card"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
          >
            <h3 className="contact-card-title">Compose Email Draft</h3>
            <p className="contact-card-subtitle">
              Frontend-only email composer — opens your default email app with a pre-filled message to {personalInfo.email}.
            </p>

            <form className="contact-form" onSubmit={handleOpenMailClient}>
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  placeholder="Recruiter or Hiring Manager Name"
                  value={formState.name}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  placeholder="Python Developer / Entry-Level Role Inquiry"
                  value={formState.subject}
                  onChange={(e) => setFormState((prev) => ({ ...prev, subject: e.target.value }))}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Write your message here..."
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                <FaPaperPlane size={14} /> Open in Email Client
              </button>

              <div className="inline-notice" style={{ marginTop: '4px' }}>
                <FaInfoCircle className="inline-notice-icon" />
                <span className="form-disclaimer">
                  Note: This portfolio runs purely on the frontend with no backend mail server. Submitting composes a real <code>mailto:</code> draft in your local mail client.
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
