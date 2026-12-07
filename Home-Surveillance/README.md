# SentinelAI — Home Surveillance & Theft Detection UI/UX

A pure static frontend (**HTML5 + CSS3 + Vanilla JS**) UI/UX showcase for the AI-powered Home Surveillance & Theft Detection system (`YOLOv8n` person detection + `VideoMAE` 16-frame action classification + automated SMTP evidence alerting).

Zero build tools, zero backend dependencies, and ready to host directly on **GitHub Pages**.

## Files

- `index.html` — Command dashboard shell, 4-view navigation, live monitor, evidence vault, pipeline analytics, and settings.
- `styles.css` — Responsive dark tactical surveillance UI theme with HUD overlays, confidence gauges, and modal inspector.
- `app.js` — Client-side CCTV canvas renderer, 16-frame sliding temporal buffer visualizer, scenario triggers (`Normal`, `Loitering`, `Trigger Theft`), live webcam/video upload support, and `evidence.jpg` snapshot capture.
- `.nojekyll` — Ensures GitHub Pages serves static assets directly without Jekyll processing.

## Key UI/UX Features

1. **Live Surveillance Monitor**
   - Single-camera focus or 4-camera grid view (`CAM-01` through `CAM-04`) with optional Night IR tint.
   - Interactive scenario controls (`Normal`, `Loitering`, `Trigger Theft`) plus **Live Webcam** (`getUserMedia`) and **Upload Video** modes.
   - Live **VideoMAE 16-Frame Temporal Buffer** strip and real-time confidence sparkline against the configurable threshold (default `60%`).
   - Adaptive hardware profile toggle (`CUDA GPU` skip `3/8` vs `CPU` skip `5/20`).
2. **Evidence Vault**
   - Automatically captures a JPEG frame snapshot (`evidence.jpg`) when theft confidence crosses the threshold.
   - Filterable incident log with an interactive **Evidence Snapshot Inspector** modal and one-click download.
3. **Model & Pipeline Analytics**
   - Visual breakdown of the dual-model pipeline (`YOLOv8n` + `MCG-NJU/videomae-base`), hyperparameter table, and 15-epoch convergence chart.
4. **System Configuration**
   - Live threshold slider, overlay toggles, optional Web Audio alert chime, and SMTP alert email preview (placeholder addresses only; no credentials stored).

## Hosting on GitHub Pages

1. Create a new GitHub repository (for example, `Home-Surveillance`).
2. Upload the contents of this `Home-Surveillance/` folder (`index.html`, `styles.css`, `app.js`, `.nojekyll`, `README.md`) to the root of the `main` branch:
   ```bash
   cd Home-Surveillance
   git init
   git add .
   git commit -m "Add Home Surveillance UI/UX"
   git branch -M main
   git remote add origin https://github.com/<your-username>/Home-Surveillance.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
5. Your live UI will be published at `https://<your-username>.github.io/Home-Surveillance/`.
