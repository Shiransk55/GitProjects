# MemoryAI — AI-Powered Alzheimer's Care (Pure UI/UX)

A pure static HTML/CSS/JavaScript UI/UX implementation of **MemoryAI**, ready to host directly on **GitHub Pages** or any static web server without a backend.

## Included Screens

- **`index.html`** — **MemoryAI Hub**: Hero landing screen with quick navigation to the Patient Hub, Caregiver Dashboard, Sign In, and Registration.
- **`patient.html`** — **Patient Hub**: AR-style camera HUD with corner scan brackets, live clock, SafeZone GPS distance monitor, daily medication schedule, Web Speech API voice announcements, full-screen medication/location alert modals, and a built-in **UI Demo Simulator** to test every interactive state.
- **`caregiver.html`** — **Caregiver Dashboard**: Touch/drag-enabled 4-slide carousel covering:
  1. **Patient Profile** (name & camera/upload photo)
  2. **Recognized Faces** (add/remove familiar people + collapsible list)
  3. **Medication Schedule** (add/remove timed reminders)
  4. **Safe Boundary** (GPS coordinates, radius, and face-distance sensitivity)
- **`login.html`** — **Sign In**: Dual-mode authentication UI supporting Password login (demo: `Sarah` / `password123`) and Face ID webcam preview.
- **`register.html`** — **Face ID Registration**: Account creation with camera capture or photo upload.

## Folder Structure

```text
AI-Powered Alzheimer/
├── index.html
├── patient.html
├── caregiver.html
├── login.html
├── register.html
├── css/
│   └── styles.css
├── js/
│   └── store.js
└── README.md
```

## Hosting on GitHub Pages

1. Push the contents of the `AI-Powered Alzheimer` folder to a GitHub repository.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose your branch (e.g. `main`) and folder (`/ (root)`), and click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

> **Note:** All data is persisted locally in your browser via `localStorage` (`js/store.js`), so changes made in the Caregiver Dashboard immediately reflect in the Patient Hub during your session.
