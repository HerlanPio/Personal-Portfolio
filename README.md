# Herlan Pio - Developer Portfolio

A responsive, recruiter-focused developer portfolio built with React and Vite.

**Live site:** https://herlan-portfolio.netlify.app/

## Overview

The portfolio presents my full stack development profile, strongest projects,
internship experience, technical skills, education, and contact information.
It is designed to help recruiters quickly understand my role, capabilities,
and project work.

## Featured Projects

- **SmartPM Dashboard** - React project management dashboard with protected
  authentication, project CRUD, Kanban status changes, search, filtering,
  sorting, pagination, and theme switching.
- **Blend** - Social discovery web app with stories, posts, profiles,
  messaging, privacy controls, Netlify Functions, and Supabase.
- **ShopMax** - Responsive e-commerce storefront with product search,
  category filters, sorting, and persistent cart state.
- **Personal Portfolio** - Responsive portfolio website with mobile
  navigation, typing animation, and scroll-reveal interactions.

## Tech Stack

- React 18
- Vite
- JavaScript (ES6+)
- CSS
- React Router
- React Context API
- Netlify

## Highlights

- Responsive desktop and mobile layouts
- Accessible semantic structure and keyboard focus states
- Sticky navigation with active-section highlighting
- Mobile navigation menu
- Reduced-motion support
- Project screenshots with descriptive alt text
- Direct GitHub, LinkedIn, email, and resume links
- Lightweight, component-based React structure

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Install and Run

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

### Production Build

```bash
npm run build
npm run preview
```

The production output is generated in the `dist` directory.

## Project Structure

```text
src/
├── App.jsx                 # Page sections and composition
├── components/
│   ├── Header.jsx          # Navigation and mobile menu
│   ├── Icon.jsx            # Reusable SVG icons
│   ├── ProjectCard.jsx     # Project case-study layout
│   └── SectionHeading.jsx  # Reusable section heading
├── data/
│   └── portfolio.js        # Projects, skills, experience, and education
├── main.jsx                # React entry point
└── styles.css              # Global layout and responsive styles

public/
├── images/                 # Project screenshots
└── resume.pdf              # Downloadable resume
```

## Updating Portfolio Content

Edit `src/data/portfolio.js` for project details, skills, experience, and
education. Update the direct profile and contact links in `src/App.jsx`.

Project screenshots belong in `public/images/` and should be referenced from
the project data as paths beginning with `/images/`.

## Deployment

The site is configured for static deployment on Netlify:

1. Push changes to the repository.
2. Create or select the Netlify project.
3. Set the build command to `npm run build`.
4. Set the publish directory to `dist`.

Vercel also supports this Vite setup with the standard build command and
`dist` output directory.

## Contact

- **Email:** herlansworkspace@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/herlan-pio-12012003hp
- **GitHub:** https://github.com/HerlanPio
- **Portfolio:** https://herlan-portfolio.netlify.app/
