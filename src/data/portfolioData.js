/**
 * Central, editable portfolio data for Nasana Naga Venkatesh.
 * Update repository URLs, demo URLs, certificate links, or verified experience entries here.
 */

export const personalInfo = {
  fullName: 'Nasana Naga Venkatesh',
  displayName: 'NASANA NAGA VENKATESH',
  initials: 'NV',
  professionalTitle: 'Full Stack Python Developer',
  animatedTitles: [
    'Python Developer',
    'Full Stack Developer',
    'Software Developer',
  ],
  targetRoles: [
    'Full Stack Python Developer',
    'Python Developer',
    'Software Developer',
    'Entry-Level Software Engineering',
  ],
  phone: '+91 6300076821',
  phoneHref: 'tel:+916300076821',
  email: 'venkateshnasana9@gmail.com',
  emailHref: 'mailto:venkateshnasana9@gmail.com',
  githubUrl: 'https://github.com/VenkateshNasana',
  githubUsername: 'VenkateshNasana',
  linkedinUrl: 'https://www.linkedin.com/in/venkatesh-nasana-b90642363/',
  resumePath: '/assets/resume/Venkatesh-Resume.pdf',
  resumeFilename: 'Venkatesh-Resume.pdf',
  summary:
    'Computer Science Engineering graduate specializing in Artificial Intelligence with knowledge of Python, MySQL, HTML, CSS, JavaScript. Hands-on experience in Web Development, Machine Learning, Deep Learning, and Data Analysis through academic projects. Seeking an entry-level Python Developer / Software Developer role to apply technical skills and contribute to real-world projects.',
  heroIntro:
    'Computer Science Engineering graduate specializing in Artificial Intelligence, building responsive web applications and data-driven Python solutions.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const skillCategories = [
  {
    id: 'programming',
    category: 'Programming',
    description: 'Core backend, scripting, and analytical problem-solving language.',
    skills: [{ name: 'Python', iconKey: 'python' }],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Building responsive, accessible, and interactive user interfaces.',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React.js', iconKey: 'react' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Relational schema design, querying, and structured data management.',
    skills: [{ name: 'MySQL', iconKey: 'mysql' }],
  },
  {
    id: 'tools',
    category: 'Developer Tools',
    description: 'Daily development workflow, database shell, and version control.',
    skills: [
      { name: 'Visual Studio Code', iconKey: 'vscode' },
      { name: 'MySQL Shell', iconKey: 'terminal' },
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
    ],
  },
  {
    id: 'domains',
    category: 'Technical Domains',
    description: 'Applied areas practiced through coursework and academic projects.',
    skills: [
      { name: 'Web Development', iconKey: 'web' },
      { name: 'Machine Learning', iconKey: 'ml' },
      { name: 'Deep Learning', iconKey: 'dl' },
      { name: 'Data Analysis', iconKey: 'data' },
    ],
  },
];

export const projects = [
  {
    id: 'e-learning-emotion-system',
    number: '01',
    title: 'Deep Learning-Driven Responsive E-Learning System',
    category: 'Academic Project',
    description:
      'Developed a responsive web application for emotion detection using facial images and text inputs.',
    technologies: [
      'Python',
      'Flask',
      'React.js',
      'TensorFlow',
      'Keras',
      'OpenCV',
      'NLTK',
      'NumPy',
      'Pandas',
      'ResNet-50',
      'Bi-LSTM',
    ],
    implementation: [
      'Built the frontend using React.js.',
      'Developed the backend using Flask.',
      'Implemented deep learning models for facial emotion recognition.',
      'Implemented text-based sentiment analysis.',
      'Performed data preprocessing to improve model performance and prediction accuracy.',
    ],
    // Replace null with actual repository and live demo URLs when available
    githubUrl: null,
    liveDemoUrl: null,
  },
  {
    id: 'salary-data-analysis',
    number: '02',
    title: 'Salary Data Analysis Using Python & Machine Learning',
    category: 'Data Analysis Project',
    description:
      'Analyzed salary datasets to identify salary trends and compensation patterns.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    implementation: [
      'Handled missing values and removed duplicate records.',
      'Performed Exploratory Data Analysis.',
      'Identified salary trends across experience levels, job roles, company sizes and remote work.',
      'Created data visualizations.',
      'Applied rule-based outlier detection.',
    ],
    // Replace null with actual repository and live demo URLs when available
    githubUrl: null,
    liveDemoUrl: null,
  },
];

export const educationTimeline = [
  {
    id: 'nec-btech-ai',
    institution: 'Narasaraopeta Engineering College, Narasaraopet',
    degree: 'B.Tech in Artificial Intelligence',
    duration: '2023–2026',
    scoreLabel: 'CGPA',
    scoreValue: '7.8/10',
    highlights: [
      'Computer Science Engineering specialization in Artificial Intelligence.',
      'Applied coursework across Python, MySQL, Web Development, Machine Learning, Deep Learning, and Data Analysis.',
    ],
  },
];

export const certifications = [
  {
    id: 'ai-call-agent',
    title: 'AI Call Agent',
    issuer: '10K Coders',
    badge: 'Certification',
    // Optional: set credentialUrl to a verified certificate link or PDF path in public/assets/
    credentialUrl: null,
    imageUrl: null,
  },
  {
    id: 'data-science-python-edx',
    title: 'Introduction to Data Science with Python',
    issuer: 'edX',
    badge: 'Certification',
    credentialUrl: null,
    imageUrl: null,
  },
  {
    id: 'iot-nptel',
    title: 'Internet of Things',
    issuer: 'NPTEL',
    badge: 'Certification',
    credentialUrl: null,
    imageUrl: null,
  },
  {
    id: 'android-app-dev',
    title: 'Android App Development',
    issuer: 'Participation Certificate',
    badge: 'Participation',
    credentialUrl: null,
    imageUrl: null,
  },
];

/**
 * Verified Experience Entries
 * Keep empty until verified internships or employment roles are supplied.
 * Example entry structure:
 * {
 *   id: 'role-id',
 *   role: 'Python Developer Intern',
 *   organization: 'Company Name',
 *   duration: 'Month Year – Month Year',
 *   location: 'City / Remote',
 *   responsibilities: ['Verified bullet point 1', 'Verified bullet point 2'],
 * }
 */
export const verifiedExperiences = [];
