# Sanjana A K — Developer Portfolio

A responsive, multi-page portfolio for showcasing Sanjana's background, skills, projects, and contact details. Built with React and Vite; it uses client-side hash navigation and does not require a backend or contact form service.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL after startup.

## Pages

- **Home** — introduction and profile photo.
- **About** — developer background and values.
- **Projects** — two independent projects, followed by clearly identified collaborative internship projects.
- **Experience** — internship experience, skills, education, and training.
- **Contact** — email, phone, LinkedIn, and GitHub links.

Navigation uses URL hashes, for example `/#projects`.

## Featured independent projects

- **CricTrackerPro** — live demo, homepage screenshot, and separate frontend/backend GitHub repositories.
- **HungerHub** — live demo, homepage screenshot, and GitHub repository.

Internship projects are presented separately as team contributions, not as individual projects.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`. Deploy that directory to a static hosting provider such as Vercel, Netlify, or GitHub Pages; no application server or backend is needed.

## Project assets

- `public/profile.jpg` — profile photo on the Home page.
- `public/projects/crictrackerpro-home.png` — CricTrackerPro homepage preview.
- `public/projects/hungerhub-home.png` — HungerHub homepage preview.
- `public/favicon.svg` — browser tab icon.

Project content, contact information, navigation, and social links are maintained in `src/App.jsx`. Page styling is in `src/App.css` and `src/index.css`; page title and description are in `index.html`.
