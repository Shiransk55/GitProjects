/**
 * NFC Healthcare System - Toast Notification System
 * Provides consistent success, error, warning, and info messages across the static UI
 */

function initToastContainer() {
  if (!document.getElementById('toast-container')) {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      min-width: 300px;
      max-width: 400px;
    `;
    document.body.appendChild(container);
  }
}

function showToast(message, type = 'info', duration = 5000) {
  initToastContainer();

  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const toastId = 'toast-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
  toast.id = toastId;

  const types = {
    success: { bg: '#28a745', icon: 'fa-check-circle' },
    error: { bg: '#dc3545', icon: 'fa-exclamation-circle' },
    warning: { bg: '#ffc107', icon: 'fa-exclamation-triangle', text: '#212529' },
    info: { bg: '#17a2b8', icon: 'fa-info-circle' }
  };

  const config = types[type] || types.info;

  toast.style.cssText = `
    background-color: ${config.bg};
    color: ${config.text || 'white'};
    padding: 16px 20px;
    margin-bottom: 10px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    gap: 12px;
    animation: toastSlideIn 0.3s ease-out;
    cursor: pointer;
    transition: opacity 0.3s ease;
  `;

  toast.innerHTML = `
    <i class="fas ${config.icon}" style="font-size: 20px;"></i>
    <span style="flex: 1; font-size: 14px; line-height: 1.4;">${message}</span>
    <i class="fas fa-times" style="font-size: 16px; opacity: 0.8; cursor: pointer;"></i>
  `;

  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes toastSlideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes toastSlideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  container.appendChild(toast);

  toast.addEventListener('click', () => dismissToast(toastId));

  if (duration > 0) {
    setTimeout(() => dismissToast(toastId), duration);
  }
}

function dismissToast(toastId) {
  const toast = document.getElementById(toastId);
  if (toast) {
    toast.style.animation = 'toastSlideOut 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }
}

function showSuccess(message) {
  showToast(message, 'success', 4500);
}

function showError(message) {
  showToast(message, 'error', 6000);
}

function showWarning(message) {
  showToast(message, 'warning', 5500);
}

function showInfo(message) {
  showToast(message, 'info', 4500);
}

document.addEventListener('DOMContentLoaded', () => {
  initToastContainer();
});
