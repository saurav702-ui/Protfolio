# Saurav Luitel — Portfolio

A responsive React portfolio built with Vite and React Router.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Week 13.2 topics demonstrated

- `Link` for internal navigation and normal `<a>` links for external websites.
- Dynamic project route: `/projects/:id` using `useParams()`.
- Two URL parameters: `/review/:productId/:reviewId`.
- `useNavigate()` with `{ replace: true }` on `/redirect-demo`.
- Nested routes and shared layout using `<Outlet />`.
- `NavLink` for active navigation styling.
- Catch-all `*` route for a custom 404 page.
- Course catalog with dynamic `/courses/:courseId` detail pages.
- Course category filtering using React state.

The app uses `HashRouter` so client-side routes work when hosted on GitHub Pages without server-side rewrite configuration. Example routes:

- `/#/`
- `/#/about`
- `/#/projects`
- `/#/projects/bihe`
- `/#/courses`
- `/#/courses/react-routing`
- `/#/review/phone-01/review-02`
- `/#/redirect-demo`

## Personal details to review

The portfolio uses the name, university, major, project links, GitHub profile, and email found in the existing portfolio. Please verify the contact email and add any additional project links or experience before publishing.
