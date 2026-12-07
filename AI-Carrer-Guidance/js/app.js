/* ==========================================================================
   Career Portal — Shared Interactive UI/UX Controller
   Pure Client-Side State (localStorage) for Static GitHub Pages Hosting
   ========================================================================== */

(function () {
  const ROLE_KEY = 'cg_demo_role';
  const APPLIED_KEY = 'cg_applied_jobs';
  const WEBINAR_KEY = 'cg_joined_webinars';
  const MILESTONE_KEY = 'cg_milestones';
  const CUSTOM_SKILLS_KEY = 'cg_custom_skills';

  window.getDemoRole = function () {
    return localStorage.getItem(ROLE_KEY) || 'student';
  };

  window.setDemoRole = function (role, redirectUrl) {
    localStorage.setItem(ROLE_KEY, role);
    if (redirectUrl) {
      window.location.href = redirectUrl;
      return;
    }
    renderChrome();
    showToast(`Switched preview role to ${role.toUpperCase()}`, 'success');
  };

  window.getAppliedJobs = function () {
    try {
      return JSON.parse(localStorage.getItem(APPLIED_KEY) || '[1]');
    } catch {
      return [1];
    }
  };

  window.toggleJobApply = function (jobId) {
    const applied = new Set(window.getAppliedJobs());
    if (applied.has(jobId)) {
      applied.delete(jobId);
      showToast('Application withdrawn.', 'info');
    } else {
      applied.add(jobId);
      showToast('Application submitted successfully!', 'success');
    }
    localStorage.setItem(APPLIED_KEY, JSON.stringify([...applied]));
    document.dispatchEvent(new CustomEvent('cg:stateChanged'));
  };

  window.getJoinedWebinars = function () {
    try {
      return JSON.parse(localStorage.getItem(WEBINAR_KEY) || '[1]');
    } catch {
      return [1];
    }
  };

  window.toggleWebinarJoin = function (webinarId) {
    const joined = new Set(window.getJoinedWebinars());
    if (joined.has(webinarId)) {
      joined.delete(webinarId);
      showToast('Removed webinar registration.', 'info');
    } else {
      joined.add(webinarId);
      showToast('Seat reserved! Meeting link unlocked.', 'success');
    }
    localStorage.setItem(WEBINAR_KEY, JSON.stringify([...joined]));
    document.dispatchEvent(new CustomEvent('cg:stateChanged'));
  };

  window.getMilestones = function () {
    try {
      const saved = localStorage.getItem(MILESTONE_KEY);
      return saved ? JSON.parse(saved) : window.CAREER_DATA.progressMilestones;
    } catch {
      return window.CAREER_DATA.progressMilestones;
    }
  };

  window.toggleMilestone = function (id) {
    const list = window.getMilestones().map((m) =>
      m.id === id ? { ...m, done: !m.done } : m
    );
    localStorage.setItem(MILESTONE_KEY, JSON.stringify(list));
    document.dispatchEvent(new CustomEvent('cg:stateChanged'));
  };

  window.getStudentSkills = function () {
    try {
      const saved = localStorage.getItem(CUSTOM_SKILLS_KEY);
      return saved ? JSON.parse(saved) : [...window.CAREER_DATA.users.student.skills];
    } catch {
      return [...window.CAREER_DATA.users.student.skills];
    }
  };

  window.saveStudentSkills = function (skills) {
    localStorage.setItem(CUSTOM_SKILLS_KEY, JSON.stringify(skills));
  };

  /* ---------- Toast System ---------- */
  window.showToast = function (message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon =
      type === 'success'
        ? 'bi-check-circle-fill'
        : type === 'error'
        ? 'bi-exclamation-triangle-fill'
        : 'bi-info-circle-fill';
    toast.innerHTML = `<i class="bi ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  };

  /* ---------- Modals ---------- */
  window.openModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  };

  window.closeModal = function (id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  };

  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) {
      e.target.classList.remove('open');
    }
  });

  /* ---------- Tab Switching ---------- */
  window.switchTab = function (tabId, btnEl) {
    const scope = btnEl ? btnEl.closest('.container, .dashboard-main, body') : document;
    scope.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    scope.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    const target = document.getElementById(tabId);
    if (target) target.classList.add('active');
    if (btnEl) btnEl.classList.add('active');
  };

  /* ---------- Sidebar Switching (Admin / Counselor) ---------- */
  window.switchSidebarPage = function (pageId, titleText, itemEl) {
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.sidebar-item').forEach((i) => i.classList.remove('active'));
    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');
    if (itemEl) itemEl.classList.add('active');
    const titleEl = document.getElementById('pageTitle');
    if (titleEl && titleText) titleEl.textContent = titleText;
    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth <= 960) sidebar.classList.remove('open');
  };

  window.toggleSidebar = function () {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
  };

  /* ---------- Password Toggle ---------- */
  window.togglePassword = function (inputId, iconEl) {
    const input = document.getElementById(inputId);
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      iconEl.classList.remove('bi-eye-slash');
      iconEl.classList.add('bi-eye');
    } else {
      input.type = 'password';
      iconEl.classList.remove('bi-eye');
      iconEl.classList.add('bi-eye-slash');
    }
  };

  /* ---------- Dynamic Chrome (Demo Bar + Navbar + Footer) ---------- */
  function getNavItemsForRole(role) {
    const base = [
      { label: 'Home', href: 'index.html', icon: 'bi-house-door' },
      { label: 'About', href: 'about.html', icon: 'bi-info-circle' }
    ];
    if (role === 'student') {
      base.push(
        { label: 'AI Career Engine', href: 'career-engine.html', icon: 'bi-cpu' },
        { label: 'Student Portal', href: 'student-dashboard.html', icon: 'bi-person-circle' }
      );
    } else if (role === 'counselor') {
      base.push({ label: 'Counselor Portal', href: 'counselor-dashboard.html', icon: 'bi-people' });
    } else if (role === 'company') {
      base.push({ label: 'Company Portal', href: 'company-dashboard.html', icon: 'bi-building' });
    } else if (role === 'admin') {
      base.push({ label: 'Admin Portal', href: 'admin-dashboard.html', icon: 'bi-speedometer2' });
    }
    return base;
  }

  window.renderChrome = function () {
    const role = window.getDemoRole();
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';

    // Demo Role Bar
    const demoMount = document.getElementById('demoBarMount');
    if (demoMount) {
      const roles = [
        { id: 'guest', label: 'Guest', url: 'index.html' },
        { id: 'student', label: 'Student', url: 'student-dashboard.html' },
        { id: 'counselor', label: 'Counselor', url: 'counselor-dashboard.html' },
        { id: 'company', label: 'Company', url: 'company-dashboard.html' },
        { id: 'admin', label: 'Admin', url: 'admin-dashboard.html' }
      ];
      demoMount.innerHTML = `
        <div class="demo-bar">
          <div class="demo-bar-left">
            <span class="demo-badge">Static UI/UX Preview</span>
            <span>Interactive prototype — switch role to explore every portal:</span>
          </div>
          <div class="demo-role-pills">
            ${roles
              .map(
                (r) =>
                  `<button class="demo-role-btn ${role === r.id ? 'active' : ''}" onclick="setDemoRole('${r.id}', '${r.url}')">${r.label}</button>`
              )
              .join('')}
          </div>
        </div>
      `;
    }

    // Top Navbar
    const navMount = document.getElementById('navbarMount');
    if (navMount) {
      const items = getNavItemsForRole(role);
      const authAction =
        role === 'guest'
          ? `<a href="login.html" class="nav-link nav-cta"><i class="bi bi-box-arrow-in-right"></i> Login / Sign Up</a>`
          : `<button class="nav-link" onclick="setDemoRole('guest', 'login.html')"><i class="bi bi-box-arrow-right"></i> Logout</button>`;

      const renderLinks = (isMobile) =>
        items
          .map((item) => {
            const isActive = currentFile === item.href ? 'active' : '';
            return `<a href="${item.href}" class="nav-link ${isActive}"><i class="bi ${item.icon}"></i> ${item.label}</a>`;
          })
          .join('') + authAction;

      navMount.innerHTML = `
        <nav class="navbar">
          <div class="navbar-inner">
            <a href="index.html" class="brand-logo">
              <span class="brand-icon"><i class="bi bi-compass-fill"></i></span>
              <span>Career Portal</span>
            </a>
            <div class="nav-links">
              ${renderLinks(false)}
            </div>
            <button class="mobile-menu-btn" aria-label="Toggle Menu" onclick="document.getElementById('mobileDrawer').classList.toggle('open')">
              <i class="bi bi-list"></i>
            </button>
          </div>
          <div id="mobileDrawer" class="mobile-drawer">
            ${renderLinks(true)}
          </div>
        </nav>
      `;
    }

    // Footer
    const footerMount = document.getElementById('footerMount');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="footer">
          <div class="footer-inner">
            <div>
              <strong style="color: #fff;">AI Career Guidance System</strong> &mdash; Pure HTML/CSS/JS UI/UX Showcase
            </div>
            <div class="footer-links">
              <a href="index.html">Home</a>
              <a href="about.html">About</a>
              <a href="career-engine.html">AI Engine</a>
              <a href="student-dashboard.html">Student</a>
              <a href="counselor-dashboard.html">Counselor</a>
              <a href="company-dashboard.html">Company</a>
              <a href="admin-dashboard.html">Admin</a>
            </div>
          </div>
        </footer>
      `;
    }
  };

  /* ---------- Client-side Career Similarity Helper ---------- */
  window.computeCareerMatches = function (skillsArray) {
    const normalized = skillsArray.map((s) => s.toLowerCase().trim()).filter(Boolean);
    return window.CAREER_DATA.careers
      .map((career) => {
        let hits = 0;
        career.keywords.forEach((kw) => {
          if (normalized.some((u) => u.includes(kw) || kw.includes(u))) {
            hits += 1;
          }
        });
        const baseScore = 0.42 + (hits / career.keywords.length) * 0.53;
        const score = Math.min(0.98, Number(baseScore.toFixed(2)));
        return { ...career, score, percent: Math.round(score * 100) };
      })
      .sort((a, b) => b.score - a.score);
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.renderChrome();
  });
})();
