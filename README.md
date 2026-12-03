# Saurav Luitel — Portfolio (GitHub Pages / Deploy from a branch)

This is a static HTML, CSS, and JavaScript portfolio. It does not require Node.js, npm, React, a build command, or GitHub Actions.

## Deploy using GitHub Pages → Deploy from a branch
1. Extract this ZIP.
2. Upload the **contents** of this folder to the root of your existing `Protfolio` repository (not the containing folder).
3. Commit the files to the `main` branch.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch `main` and folder `/(root)`, then Save.
7. Wait a few minutes and open: https://saurav702-ui.github.io/Protfolio/

## Files
- `index.html` — portfolio content
- `style.css` — responsive styling and dark theme
- `script.js` — menu, active navigation, theme toggle, and Week 13.2 practice demos
- `assets/profile.png` — profile image from the supplied portfolio

## Important note about Week 13.2
The Week 13.2 section demonstrates related concepts using vanilla JavaScript and the browser History API. It is not a React Router app and does not literally use React Router hooks/components (`useParams`, `useNavigate`, `NavLink`, `Outlet`). A real React Router submission needs a React build and a deployment build step; that cannot be achieved by uploading raw React source files with Deploy from a branch.
