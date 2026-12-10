# Saurav Luitel — Personal Portfolio

A React + Vite + React Router portfolio inspired by the supplied reference project, personalized with Saurav's information and cream / forest-green visual theme. No personal photo is used; the homepage uses an abstract developer-code panel instead.

## Pages and functionality

- Home — introduction, developer visual panel, selected work
- About — background and grouped skills
- Journey — learning timeline
- GitHub — live public profile and repositories from the GitHub API
- Projects — featured projects, category filters, recent public repositories
- Project details — dynamic `/projects/:id` pages with `useParams`
- Contact — controlled form that prepares an email in the visitor's default mail app
- Not Found — catch-all route
- Shared navigation — `NavLink` and `Outlet`
- Internal navigation — React Router `Link`
- GitHub API data — reusable `useFetch` hook with loading and error states

## Run locally

```bash
npm install
npm run dev
```

## Build for GitHub Pages (Deploy from a branch)

This project uses `HashRouter`, so route refreshes work on GitHub Pages without a server-side rewrite.

```bash
npm run build
```

Vite generates the production website in the `docs/` folder. Commit the `docs/` folder to the `main` branch, then configure:

- Repository Settings → Pages
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/docs`

The configured base path is `/Protfolio/`, matching the existing portfolio URL:

`https://saurav702-ui.github.io/Protfolio/`

If the repository name changes, update `base` in `vite.config.js` and the favicon path in `index.html`.

## Personal details to verify before publishing

- Name: Saurav Luitel
- Student ID: 202537255
- Major: Computer Engineering
- University: Gachon University
- GitHub: https://github.com/saurav702-ui

The contact form currently opens a new email with the recipient left blank because you have not supplied a public contact email. Add your preferred email in `src/components/Layout.jsx` and `src/pages/Contact.jsx` before publishing if you want messages addressed automatically.
