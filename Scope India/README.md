# SCOPE INDIA — Static UI/UX

Pure HTML, CSS, and JavaScript version of the SCOPE INDIA web application, ready for static hosting on GitHub Pages.

## Pages Included
- `index.html` — Home page with hero banner, courses grid (with syllabus modal), about section, services, counters, and footer
- `about.html` — About SCOPE INDIA, highlights, and stats
- `contact.html` — Contact form, branch details, and embedded map
- `join.html` — Student sign-up form with country/state/city selection
- `log_in.html` — Student login page
- `password.html` — First-time password generation
- `forgot_password.html`, `otp.html`, `reset.html` — Password recovery UI flow (demo OTP: `123456`)
- `dashboard.html` — Interactive student dashboard with course search, course catalog & syllabus modals, course enrollment/removal, profile editing, and password reset (persisted via `localStorage`)

## Hosting on GitHub Pages
1. Upload the contents of the `Scope India` folder to your GitHub repository root (or `/docs` folder).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select your branch and folder (`/` or `/docs`), and save.
4. GitHub Pages will serve `index.html` at your repository's Pages URL.
