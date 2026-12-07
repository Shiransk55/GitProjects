# MindCare — Mental Health Care UI/UX

Pure static HTML/CSS/JavaScript UI/UX version of the MindCare Mental Healthcare Chatbot, ready to host on **GitHub Pages** or any static web host.

## Folder Structure

```text
Mental-Health-Care/
├── index.html          # Login & landing page (with Guest UI Preview mode)
├── register.html       # User registration & emergency contact form
├── chatbothome.html    # MindCare AI chat interface, suggestion pills, camera UI & emergency banner
├── offline.html        # Offline fallback page with calming exercises
├── manifest.json       # PWA web app manifest (relative paths)
├── service-worker.js   # Static asset caching for offline UI access
└── assets/
    ├── css/
    │   ├── login.css
    │   ├── register.css
    │   ├── chat.css
    │   └── offline.css
    ├── js/
    │   ├── auth.js     # Client-side validation & localStorage session/registration
    │   ├── chat.js     # Interactive chat UI, sentiment/crisis simulation, YouTube cards & camera preview
    │   └── pwa.js      # Service worker registration, install banner & network status toasts
    └── icons/
        ├── icon-192x192.png
        └── icon-512x512.png
```

## Hosting on GitHub Pages

1. Push the contents of `Mental-Health-Care/` to the root of your GitHub repository (e.g. `Mental-Health-Care`).
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
4. Visit `https://<your-username>.github.io/<repo-name>/`.

> **Note:** Because GitHub Pages serves static files only, authentication (`localStorage`), chat replies, YouTube wellness suggestions, and webcam emotion labels run as a client-side UI/UX simulation without a Django/ML backend.
