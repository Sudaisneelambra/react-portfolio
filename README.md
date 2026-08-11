# Sudais N — Portfolio (React + Vite)

Personal portfolio of **Sudais N**, Full-Stack Web Developer. Built with React 18 and Vite,
with a dark modern theme, scroll animations, and a fully responsive mobile layout.

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start local dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build locally
```

## Project structure

```
react-portfolio/
├─ index.html            # Vite entry + SEO meta + hidden Netlify form
├─ netlify.toml          # Netlify build + SPA redirect config
├─ public/
│  ├─ images/            # profile photo + project thumbnails
│  └─ assets/            # resume PDF
└─ src/
   ├─ main.jsx
   ├─ App.jsx
   ├─ index.css          # all styles (CSS variables based theme)
   ├─ data.js            # EDIT HERE: profile, skills, projects, services
   ├─ hooks/useReveal.js # scroll-reveal animation
   └─ components/        # Navbar, Hero, Stats, About, Skills, Services, Projects, Contact, Footer, ScrollToTop
```

## Editing content

Almost everything lives in **`src/data.js`** — your bio, stats, skills, services and projects.
To add or change a project, edit the `PROJECTS` array and drop its thumbnail in `public/images/`.

## Icons

Icons use the [`react-icons`](https://react-icons.github.io/react-icons/) package (bundled into the
build — no CDN, so they always render). Import the ones you need from `react-icons/fa6`.

## Deploying to Netlify

- Build command: `npm run build`
- Publish directory: `dist`

The included `netlify.toml` sets this up automatically. The contact form uses **Netlify Forms** —
submissions appear in your Netlify dashboard once deployed. A hidden static form in `index.html`
lets Netlify detect the form at build time.
