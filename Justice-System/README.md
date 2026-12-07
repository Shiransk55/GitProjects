# e Justice System — UI/UX Static Build

Pure static HTML, CSS, and JavaScript UI/UX version of the **e Justice System** crime reporting and law enforcement management platform, ready for hosting on **GitHub Pages**.

## Portals & Demo Access

Open `index.html` or `login.html` and use either the **Instant Demo Portals** buttons or these demo usernames (any password):

| Role | Username | Portal Entry |
| --- | --- | --- |
| **Administrator** | `admin` | `admin-dashboard.html` |
| **Police Officer** | `officer_miller` | `police-dashboard.html` |
| **Citizen** | `john_citizen` | `index.html` / `my-cases.html` |

All forms, case submissions, status updates, criminal record searches, user management, profile edits, and Chart.js visualizations run client-side via `assets/js/app.js` using `localStorage`.

## Included Pages

- **Public & Auth**: `index.html`, `about.html`, `login.html`, `register.html`, `forgot-password.html`, `verify-email.html`, `change-password.html`, `password-confirmation.html`, `404.html`, `success.html`
- **Citizen Portal**: `report-crime.html`, `my-cases.html`, `user-crime-profile.html`, `user-crime-profile-pending.html`
- **Admin Portal**: `admin-dashboard.html`, `users.html`, `add-user.html`, `user-profile.html`, `crime-reports.html`, `complaint-profile.html`, `crime-profile.html`, `criminal-records.html`, `criminal-profile.html`, `report-criminal.html`, `profile.html`
- **Police Portal**: `police-dashboard.html`, `police-crime-reports.html`, `police-crime-profile.html`, `police-report-crime.html`, `police-criminal-records.html`, `police-criminal-profile.html`, `police-report-criminal.html`, `police-profile.html`

## Hosting on GitHub Pages

1. Push the contents of the `Justice-System` folder to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your branch (`main`) and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.
