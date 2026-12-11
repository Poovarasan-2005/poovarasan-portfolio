# Poovarasan S — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Modern CSS**, and **Lucide Icons**, showcasing academic background, technical skills, featured AI & full-stack projects, and certifications.

## Overview

- **Profile**: Poovarasan S — B.E. Computer Science and Engineering (Sona College of Technology, Salem, Class of 2027)
- **Sections**: Hero, About Me, Technical Skills, Featured Projects, Certifications (with category filter), Education, Resume, Contact (with validation), and Custom 404 route handling
- **UI/UX Features**: Dark/light theme toggle with persistence, sticky navigation bar with active section highlighting, responsive mobile drawer, smooth scroll-to-top button, SEO & Open Graph metadata, and accessible keyboard navigation

## Tech Stack

- **Frontend**: React 18, Vite 6
- **Styling**: Custom CSS variables, glassmorphism cards, CSS Grid / Flexbox, dark & light themes
- **Icons**: `lucide-react`

## Local Development

### Prerequisites

- Node.js 18+ and npm 9+

### Installation & Run

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
npm run preview
```

## Customizing Editable Placeholders

All personal data, links, and placeholders are centralized in `src/data/portfolioData.js`:

1. **Email Address**: Replace `links.emailPlaceholder` and set `links.isEmailConfigured: true`.
2. **Resume PDF**: Save your real PDF at `public/resume/Poovarasan_S_Resume.pdf` and set `resume.isConfigured: true`.
3. **Project Screenshots**: Replace the local SVG architecture previews by saving real screenshots in `public/assets/projects/` and updating `previewImage` in `PROJECTS`.
4. **Certificate Images**: Add certificate image files in `public/assets/certificates/` and set `imagePath` on each entry in `CERTIFICATIONS`.
5. **Contact Form Delivery** *(optional)*: Connect the validated `handleSubmit` handler in `src/components/Contact.jsx` to a static form provider such as Formspree or EmailJS.

## Deployment

### Option 1: Vercel

1. Push this directory to a GitHub repository.
2. Go to [Vercel](https://vercel.com/) and click **Add New Project**, then import the repository.
3. Vercel automatically detects `vercel.json` (`npm run build`, output directory `dist`).
4. Click **Deploy**.

Alternatively, deploy via CLI:

```bash
npm i -g vercel
vercel --prod
```

### Option 2: Netlify

1. Push this directory to a GitHub repository.
2. Go to [Netlify](https://www.netlify.com/) and click **Add new site -> Import an existing project**.
3. Netlify reads `netlify.toml` (`npm run build`, publish directory `dist`, SPA redirect rule).
4. Click **Deploy site**.

Alternatively, deploy via CLI:

```bash
npm i -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Environment Variables

No environment variables or API keys are required to build or run the portfolio. If you integrate a third-party form endpoint later, reference `.env.example` and never commit private API keys to frontend `VITE_*` variables.
