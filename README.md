# Student Portfolio & Academic Management Website

Multi-page personal academic portfolio built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

## Structure

```
portfolio/
├── index.html          Homepage
├── about.html           About Me
├── projects.html         Projects
├── planner.html          Academic Planner (interactive)
├── contact.html          Contact form
├── css/
│   └── style.css
├── js/
│   ├── main.js           nav toggle, footer year, greeting
│   ├── planner.js         task add/complete/delete + localStorage
│   └── contact.js         form validation
└── images/
    ├── avatar.svg
    ├── project-rsvp.svg
    ├── project-training.svg
    └── project-learning.svg
```

## Before you submit

- [x] Real photograph in place (`images/profile.jpg`).
- [ ] Replace the video source in `index.html` with your own introduction clip.
- [ ] Update the placeholder email/phone in `contact.html` with real details.
- [ ] Replace the `#` project links in `projects.html` with real (or clearly simulated) URLs.
- [ ] Update project screenshots in `images/` if you want real UI captures instead of the illustrated previews.

## Deploying to GitHub Pages (free hosting)

1. Create a new GitHub repository, e.g. `student-portfolio`.
2. Upload all files in this folder, keeping the same structure (`css/`, `js/`, `images/` as subfolders).
3. On GitHub: **Settings → Pages → Source**, select the `main` branch and `/ (root)`, then **Save**.
4. Wait a minute, then your site is live at:
   `https://<your-username>.github.io/student-portfolio/`
5. Submit that link plus the repository link (`https://github.com/<your-username>/student-portfolio`).

### Or via command line

```bash
git init
git add .
git commit -m "Initial portfolio submission"
git branch -M main
git remote add origin https://github.com/<your-username>/student-portfolio.git
git push -u origin main
```
Then enable Pages as in step 3 above.

## Notes on functionality

- **Planner**: tasks are stored in the browser's `localStorage`, so they persist between visits on the same device/browser.
- **Contact form**: validated entirely client-side (no backend). Submitting a valid form shows a confirmation banner and resets the form.
- **Responsive**: layout collapses to a single column and the nav becomes a toggled mobile menu below 720px.
