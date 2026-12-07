// PWA Service Worker registration, install banner, and network status toast
(function () {
    const isChatPage = Boolean(document.getElementById('chatMessages'));

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () {
            navigator.serviceWorker.register('./service-worker.js')
                .then(function (registration) {
                    console.log('ServiceWorker registered:', registration.scope);
                })
                .catch(function (err) {
                    console.log('ServiceWorker registration failed:', err);
                });
        });
    }

    let deferredPrompt = null;

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        showInstallPrompt();
    });

    function showInstallPrompt() {
        if (document.getElementById('install-prompt')) return;

        const installDiv = document.createElement('div');
        installDiv.id = 'install-prompt';

        if (isChatPage) {
            installDiv.innerHTML = `
                <div style="position: fixed; bottom: 80px; left: 20px; right: 20px; background: rgba(15, 15, 35, 0.92); border: 1px solid rgba(255,255,255,0.2); padding: 15px; border-radius: 16px; backdrop-filter: blur(20px); z-index: 10000; box-shadow: var(--shadow-xl); color: #fff;">
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 10px;">
                        <div style="width: 40px; height: 40px; background: var(--success-gradient); border-radius: 10px; display: flex; align-items: center; justify-content: center;">
                            <i class="fas fa-download" style="color: white;"></i>
                        </div>
                        <div style="flex: 1;">
                            <h4 style="margin: 0; font-size: 16px;">Install MindCare</h4>
                            <p style="margin: 0; font-size: 13px; color: var(--text-secondary);">Get the full app experience with offline access</p>
                        </div>
                    </div>
                    <div style="display: flex; gap: 10px;">
                        <button id="pwaInstallBtn" style="flex: 1; background: var(--primary-gradient); border: none; padding: 10px; border-radius: 10px; color: white; font-weight: 600; cursor: pointer;">Install</button>
                        <button id="pwaDismissBtn" style="background: transparent; border: 1px solid rgba(255,255,255,0.2); padding: 10px 15px; border-radius: 10px; color: var(--text-secondary); cursor: pointer;">Not Now</button>
                    </div>
                </div>
            `;
        } else {
            installDiv.style.cssText = `
                position: fixed; bottom: 20px; left: 20px; right: 20px;
                background: rgba(30, 30, 50, 0.95); color: white;
                padding: 15px; border-radius: 15px; z-index: 9999;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                display: flex; align-items: center; justify-content: space-between;
                backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.1);
                animation: slideUp 0.5s ease-out;
            `;
            installDiv.innerHTML = `
                <div style="display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-download" style="font-size: 20px; color: #4facfe;"></i>
                    <div>
                        <div style="font-weight: bold; font-size: 14px;">Install MindCare</div>
                        <div style="font-size: 12px; opacity: 0.8;">Get the app experience</div>
                    </div>
                </div>
                <div style="display:flex; gap:10px;">
                    <button id="pwaDismissBtn" style="background:transparent; border:1px solid #666; color:#ccc; padding:6px 12px; border-radius:20px; font-size:12px; cursor: pointer;">Later</button>
                    <button id="pwaInstallBtn" style="background: linear-gradient(135deg, #6c5ce7, #fd79a8); border: none; color: white; padding: 6px 16px; border-radius: 20px; font-weight: bold; font-size: 12px; cursor: pointer;">INSTALL</button>
                </div>
            `;
        }

        document.body.appendChild(installDiv);

        document.getElementById('pwaInstallBtn').addEventListener('click', async () => {
            if (deferredPrompt) {
                deferredPrompt.prompt();
                await deferredPrompt.userChoice;
                deferredPrompt = null;
            }
            installDiv.remove();
        });

        document.getElementById('pwaDismissBtn').addEventListener('click', () => {
            installDiv.remove();
        });
    }

    window.addEventListener('appinstalled', () => {
        const prompt = document.getElementById('install-prompt');
        if (prompt) prompt.remove();
    });

    if (isChatPage) {
        window.addEventListener('online', () => showToast('Connection restored', 'success'));
        window.addEventListener('offline', () => showToast('You are offline. UI demo remains available.', 'warning'));
    }

    function showToast(message, type) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 80px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'success' ? 'var(--success-gradient)' : 'var(--warning-gradient)'};
            color: white;
            padding: 10px 20px;
            border-radius: 10px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
            max-width: 90%;
            text-align: center;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.remove(), 3000);
    }
})();
