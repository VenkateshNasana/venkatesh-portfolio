import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaCodeBranch,
  FaExternalLinkAlt,
  FaFolderOpen,
  FaGithub,
  FaRedo,
  FaStar,
} from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';
import { fetchGitHubPortfolioData } from '../services/githubService';

function GitHub() {
  const [status, setStatus] = useState('loading'); // loading | success | error
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const loadGitHubData = useCallback(async (signal) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const data = await fetchGitHubPortfolioData(personalInfo.githubUsername, signal);
      setProfile(data.profile);
      setRepos(data.repositories);
      setStatus('success');
    } catch (error) {
      if (error.name === 'AbortError') return;
      setErrorMessage(
        error.message || 'Unable to fetch public GitHub repositories right now.'
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadGitHubData(controller.signal);
    return () => controller.abort();
  }, [loadGitHubData]);

  return (
    <section id="github" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="section-eyebrow">04 / GitHub Integration</span>
          <h2 className="section-title">Open Source &amp; Public Repositories</h2>
          <p className="section-subtitle">
            Live public repository feed retrieved directly from the GitHub REST API for{' '}
            <code>@{personalInfo.githubUsername}</code>.
          </p>
        </motion.div>

        <div className="glass-card github-profile-banner">
          <div className="github-profile-identity">
            <span className="github-avatar-fallback" aria-hidden="true">
              <FaGithub />
            </span>

            <div>
              <div className="github-handle">
                {profile?.name || personalInfo.fullName} (@{personalInfo.githubUsername})
              </div>
              <div className="github-subtext">
                {profile?.bio || 'Public GitHub Profile — Python, Web Development & AI'}
              </div>
            </div>
          </div>

          <div className="github-stats-row">
            {typeof profile?.publicRepos === 'number' && (
              <span className="github-stat-pill">
                Public Repos: <strong>{profile.publicRepos}</strong>
              </span>
            )}
            {typeof profile?.followers === 'number' && (
              <span className="github-stat-pill">
                Followers: <strong>{profile.followers}</strong>
              </span>
            )}

            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FaGithub /> GitHub Profile
            </a>
          </div>
        </div>

        {status === 'loading' && (
          <div className="github-repos-grid" aria-busy="true" aria-label="Loading GitHub repositories">
            {[1, 2, 3].map((item) => (
              <div key={item} className="github-skeleton" />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="glass-card github-state-card" role="alert">
            <h3 className="github-state-title">GitHub Feed Temporarily Unavailable</h3>
            <p className="github-state-desc">{errorMessage}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => loadGitHubData()}
              >
                <FaRedo size={13} /> Retry Fetch
              </button>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <FaGithub /> Open GitHub Profile
              </a>
            </div>
          </div>
        )}

        {status === 'success' && repos.length === 0 && (
          <div className="glass-card github-state-card">
            <FaFolderOpen
              size={28}
              style={{ color: 'var(--accent-cyan)', margin: '0 auto 12px' }}
              aria-hidden="true"
            />
            <h3 className="github-state-title">No Public Repositories Yet</h3>
            <p className="github-state-desc">
              This GitHub account does not currently list public repositories. Visit the profile directly for updates.
            </p>
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <FaGithub /> Visit GitHub Profile
            </a>
          </div>
        )}

        {status === 'success' && repos.length > 0 && (
          <div className="github-repos-grid">
            {repos.map((repo, index) => (
              <motion.a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card repo-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: index * 0.05 }}
              >
                <div>
                  <div className="repo-header">
                    <h3 className="repo-name">{repo.name}</h3>
                    <FaExternalLinkAlt className="repo-external-icon" size={13} aria-hidden="true" />
                  </div>
                  <p className="repo-description">
                    {repo.description || 'No repository description provided.'}
                  </p>
                </div>

                <div className="repo-footer">
                  <div className="repo-meta-group">
                    {repo.language && (
                      <span className="repo-meta-item">
                        <span className="repo-lang-dot" aria-hidden="true" />
                        {repo.language}
                      </span>
                    )}
                    <span className="repo-meta-item" title="Stars">
                      <FaStar aria-hidden="true" /> {repo.stargazersCount}
                    </span>
                    <span className="repo-meta-item" title="Forks">
                      <FaCodeBranch aria-hidden="true" /> {repo.forksCount}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        )}

        <div className="github-footer-cta">
          <a
            href={`${personalInfo.githubUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <FaGithub /> View All Repositories <FaExternalLinkAlt size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default GitHub;
