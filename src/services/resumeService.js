import { useEffect, useState } from 'react';
import { personalInfo } from '../data/portfolioData';

/**
 * Checks whether the real PDF exists at public/assets/resume/Venkatesh-Resume.pdf.
 * Vite's SPA fallback serves index.html (text/html) for missing paths, so we verify
 * that the Content-Type is actually application/pdf.
 */
export async function checkResumeExists() {
  try {
    const response = await fetch(personalInfo.resumePath, { method: 'HEAD' });
    if (!response.ok) return false;
    const contentType = response.headers.get('content-type') || '';
    return contentType.toLowerCase().includes('application/pdf');
  } catch {
    return false;
  }
}

/**
 * Triggers browser download if the PDF exists, or returns { available: false }
 * so the UI can inform the user without downloading an HTML fallback page.
 */
export async function handleResumeDownload() {
  const available = await checkResumeExists();
  if (!available) {
    return { available: false };
  }

  const link = document.createElement('a');
  link.href = personalInfo.resumePath;
  link.download = personalInfo.resumeFilename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return { available: true };
}

/**
 * Opens the resume PDF in a new tab if available, or returns { available: false }.
 */
export async function handleResumeView() {
  const available = await checkResumeExists();
  if (!available) {
    return { available: false };
  }

  window.open(personalInfo.resumePath, '_blank', 'noopener,noreferrer');
  return { available: true };
}

/**
 * Shared React hook for Resume availability, View Resume, and Download Resume actions.
 */
export function useResumeActions() {
  const [resumeReady, setResumeReady] = useState(null);
  const [resumeNotice, setResumeNotice] = useState('');

  useEffect(() => {
    let active = true;
    checkResumeExists().then((exists) => {
      if (active) setResumeReady(exists);
    });
    return () => {
      active = false;
    };
  }, []);

  const missingNotice =
    'Resume PDF has not been placed at public/assets/resume/Venkatesh-Resume.pdf yet. Add your final PDF (with the public Vercel Portfolio link) to enable Download Resume and View Resume.';

  const onDownloadResume = async () => {
    setResumeNotice('');
    const result = await handleResumeDownload();
    if (!result.available) {
      setResumeReady(false);
      setResumeNotice(missingNotice);
    } else {
      setResumeReady(true);
    }
  };

  const onViewResume = async () => {
    setResumeNotice('');
    const result = await handleResumeView();
    if (!result.available) {
      setResumeReady(false);
      setResumeNotice(missingNotice);
    } else {
      setResumeReady(true);
    }
  };

  return {
    resumeReady,
    resumeNotice,
    onDownloadResume,
    onViewResume,
  };
}
