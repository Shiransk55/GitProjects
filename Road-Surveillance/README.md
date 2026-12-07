# Road Surveillance System — UI/UX Showcase

Pure static HTML, CSS, and JavaScript frontend for the **Road Surveillance System** (AI-powered accident detection, fight detection, and multi-camera license plate tracking). Designed for zero-backend hosting on **GitHub Pages**.

## Pages Included

- `index.html` / `dashboard.html` — Live monitoring dashboard with KPI cards, recent incident feed, simulated Fight/Accident detection triggers, and status badges.
- `login.html` — Authentication screen with demo credentials.
- `details.html` — Incident detail view with snapshot, involved vehicles, OCR scan counts, multi-camera route map timeline, and incident resolution.
- `vehicle-tracking.html` — License plate search interface with recent searches and sample demo plates (`X985VD`, `845ZDS`, `JV316S`, `P254NB`).
- `processing.html` — Multi-camera scanning transition screen.
- `processing-incident.html` — Simulated YOLOv8 + OCR + Tracking pipeline screen.
- `tracking-result.html` — Vehicle route timeline with camera locations, timestamps, matched plate reads, and snapshots.

## Host on GitHub Pages

1. Create a new repository on GitHub (e.g. `Road-Surveillance`).
2. Upload or push the contents of this `Road-Surveillance/` folder to the repository's `main` branch.
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Your live UI/UX will be available at `https://<your-username>.github.io/Road-Surveillance/`.

## Folder Structure

```text
Road-Surveillance/
├── .nojekyll
├── README.md
├── index.html
├── dashboard.html
├── login.html
├── details.html
├── vehicle-tracking.html
├── processing.html
├── processing-incident.html
├── tracking-result.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── app.js
└── assets/
    └── img/
        ├── logo.png
        ├── incidents/
        └── detections/
```
