# Nasana Naga Venkatesh — Developer Portfolio

A production-ready React.js + Vite developer portfolio built for **Nasana Naga Venkatesh** (Full Stack Python Developer), featuring a custom dark navy/charcoal theme with cyan and electric-blue accents, subtle Framer Motion animations, live GitHub REST API repository fetching, and clean custom CSS3 without CSS frameworks.

---

## Tech Stack

- **Frontend:** React.js (ES6+ functional components & hooks)
- **Build Tool:** Vite
- **Styling:** Custom CSS3 (`global.css`, `navbar.css`, `hero.css`, `sections.css`, `responsive.css`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** React Icons
- **GitHub Integration:** GitHub Public REST API (`https://api.github.com/users/VenkateshNasana`)
- **Deployment Target:** Vercel (`vercel.json` included)

---

## Project Structure

```text
venkatesh-portfolio/
├── public/
│   ├── assets/
│   │   └── resume/
│   │       └── README.txt        # Place Venkatesh-Resume.pdf here
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   └── brand-mark.svg
│   │   └── images/
│   │       └── README.txt
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── GitHub.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── Experience.jsx
│   │   ├── Resume.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── portfolioData.js      # Central editable portfolio content
│   ├── services/
│   │   ├── githubService.js      # Public GitHub REST API client
│   │   └── resumeService.js      # Resume PDF availability & download helper
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── sections.css
│   │   └── responsive.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## Local Development

### Prerequisites
- Node.js 18+ (tested with Node v24.15.0)
- npm 9+

### Setup & Run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Adding Your Real Assets & Links

1. **Resume PDF:**
   Place your resume PDF at:
   `public/assets/resume/Venkatesh-Resume.pdf`
   The Download Resume buttons in both the Hero and Resume sections automatically detect and download the file once added.

2. **Project GitHub / Demo Links & Certifications:**
   Edit `src/data/portfolioData.js` to fill in `githubUrl`, `liveDemoUrl`, `credentialUrl`, or `verifiedExperiences`.

---

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Vite (`Build Command: npm run build`, `Output Directory: dist`).
4. Click **Deploy**. `vercel.json` handles SPA rewrites automatically.
