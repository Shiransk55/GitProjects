class FlowingDots {
  constructor() {
    this.canvas = document.getElementById('dotsCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.mouse = { x: 0, y: 0 };
    this.connectionDistance = 120;
    this.maxParticles = 100;

    this.init();
    this.animate();
    this.setupEventListeners();
  }

  init() {
    this.resize();
    this.createParticles();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createParticles() {
    this.particles = [];
    const particleCount = Math.min(this.maxParticles, Math.floor((this.canvas.width * this.canvas.height) / 15000));

    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  updateParticles() {
    this.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.pulse += 0.02;
      particle.currentOpacity = particle.opacity + Math.sin(particle.pulse) * 0.2;

      if (particle.x < 0 || particle.x > this.canvas.width) {
        particle.vx *= -1;
      }
      if (particle.y < 0 || particle.y > this.canvas.height) {
        particle.vy *= -1;
      }

      particle.x = Math.max(0, Math.min(this.canvas.width, particle.x));
      particle.y = Math.max(0, Math.min(this.canvas.height, particle.y));

      const dx = this.mouse.x - particle.x;
      const dy = this.mouse.y - particle.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        const force = (100 - distance) / 100;
        particle.vx += dx * force * 0.001;
        particle.vy += dy * force * 0.001;
      }

      const maxVelocity = 1;
      const currentVelocity = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy);
      if (currentVelocity > maxVelocity) {
        particle.vx = (particle.vx / currentVelocity) * maxVelocity;
        particle.vy = (particle.vy / currentVelocity) * maxVelocity;
      }
    });
  }

  drawParticles() {
    this.particles.forEach(particle => {
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.currentOpacity})`;
      this.ctx.fill();

      if (particle.size > 1.5) {
        this.ctx.beginPath();
        this.ctx.arc(particle.x, particle.y, particle.size * 2, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.currentOpacity * 0.1})`;
        this.ctx.fill();
      }
    });
  }

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.connectionDistance) {
          const opacity = (1 - distance / this.connectionDistance) * 0.2;

          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.updateParticles();
    this.drawConnections();
    this.drawParticles();

    requestAnimationFrame(() => this.animate());
  }

  setupEventListeners() {
    window.addEventListener('resize', () => {
      this.resize();
      this.createParticles();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.mouse.x = e.touches[0].clientX;
        this.mouse.y = e.touches[0].clientY;
      }
    });
  }
}

function createFloatingParticles() {
  setInterval(() => {
    const particle = document.createElement('div');
    particle.className = 'particle';

    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (10 + Math.random() * 10) + 's';
    particle.style.animationDelay = Math.random() * 5 + 's';

    document.querySelector('#space1').appendChild(particle);

    setTimeout(() => {
      if (particle.parentNode) {
        particle.remove();
      }
    }, 25000);
  }, 1000);
}
window.addEventListener('load', () => {
  new FlowingDots();
  createFloatingParticles();
});

// help

function openHelpModal() {
  const modal = document.getElementById('helpModal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeHelpModal(event) {
  if (event && event.target !== event.currentTarget) return;

  const modal = document.getElementById('helpModal');
  modal.classList.remove('active');
  document.body.style.overflow = 'auto';

  // Reset form
  document.getElementById('helpForm').reset();
}

function submitHelpForm(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message')
  };

  // Here you would typically send the data to your server
  console.log('Help form submitted:', data);

  // Show success message (you can customize this)
  alert('Thank you for your message! We\'ll get back to you soon.');

  closeHelpModal();
}

// Close modal on Escape key
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    closeHelpModal();
  }
});

// Auth Modal Functions
function showAuthForm() {
  const overlay = document.getElementById('authOverlay');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Show signup form by default
  showSignupForm();
}

function hideAuthForm() {
  const overlay = document.getElementById('authOverlay');
  overlay.classList.remove('active');
  document.body.style.overflow = 'auto';

  // Clear all forms
  clearForms();
}

function showSignupForm() {
  hideAllForms();
  const signupForm = document.getElementById('signupForm');
  signupForm.classList.add('active');
}

function showSigninForm() {
  hideAllForms();
  const signinForm = document.getElementById('signinForm');
  signinForm.classList.add('active');
}

function showForgotPassword() {
  hideAllForms();
  const forgotForm = document.getElementById('forgotPasswordForm');
  forgotForm.classList.add('active');
}

function hideAllForms() {
  const forms = document.querySelectorAll('.auth-form');
  forms.forEach(form => {
    form.classList.remove('active');
  });
}

function clearForms() {
  // Clear all input fields
  const inputs = document.querySelectorAll('.auth-form input');
  inputs.forEach(input => {
    input.value = '';
  });

  // Remove any error/success messages
  const messages = document.querySelectorAll('.message');
  messages.forEach(message => {
    message.remove();
  });
}

// Form submission handlers
function togglePasswordVisibility(inputId) {
  const input = document.getElementById(inputId);
  const toggleBtn = input.parentElement.querySelector('.password-toggle');

  if (input.type === 'password') {
    input.type = 'text';
    input.classList.add('password-visible');
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
        <line x1="1" y1="1" x2="23" y2="23"></line>
      </svg>`;
  } else {
    input.type = 'password';
    input.classList.remove('password-visible');
    toggleBtn.innerHTML = `
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>`;
  }
}


function getAuthUrl(provider, accountType) {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  const port = window.location.port ? `:${window.location.port}` : '';

  let parentDomain = hostname;
  const subdomains = ['www.', 'app.', 'auth.', 'admin.'];
  for (const sub of subdomains) {
    if (hostname.startsWith(sub)) {
      parentDomain = hostname.substring(sub.length);
      break;
    }
  }

  if (parentDomain === 'localhost' || parentDomain === '127.0.0.1') {
    parentDomain = '127.0.0.1.nip.io';
  }

  const authHost = `auth.${parentDomain}${port}`;
  return `${protocol}//${authHost}/${provider}/login/?account_type=${accountType}`;
}

function signInWithGoogle() {
  showMessage('Connecting to Google (Demo Mode)...', 'success', getCurrentFormId());
  const accountTypeEl = document.querySelector('input[name="accountType"]:checked');
  const accountType = accountTypeEl ? accountTypeEl.value : 'personal';
  if (window.WebzomeDemo) {
    const state = WebzomeDemo.loadState();
    state.user.accountType = accountType;
    WebzomeDemo.saveState(state);
  }
  setTimeout(() => {
    window.location.href = accountType === 'business' ? 'business.html' : 'dashboard.html';
  }, 600);
}

function signInWithFacebook() {
  showMessage('Connecting to Facebook (Demo Mode)...', 'success', getCurrentFormId());
  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 600);
}


// Helper functions
function getCurrentFormId() {
  const activeForm = document.querySelector('.auth-form.active');
  return activeForm ? activeForm.id : 'signupForm';
}

function showMessage(text, type, formId) {
  const form = document.getElementById(formId);
  const formHeader = form.querySelector('.form-header');

  // Remove existing messages
  removeMessages();

  // Create message element
  const message = document.createElement('div');
  message.className = `message ${type}`;
  message.textContent = text;

  // Insert after form header
  formHeader.insertAdjacentElement('afterend', message);

  // Auto-remove success messages after 3 seconds
  if (type === 'success') {
    setTimeout(() => {
      if (message.parentNode) {
        message.remove();
      }
    }, 3000);
  }
}

function removeMessages() {
  const messages = document.querySelectorAll('.message');
  messages.forEach(message => message.remove());
}

// Close modal when clicking outside
// document.getElementById('authOverlay').addEventListener('click', function(event) {
//   if (event.target === this) {
//     hideAuthForm();
//   }
// });




// Close modal with Escape key
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape') {
    const overlay = document.getElementById('authOverlay');
    if (overlay.classList.contains('active')) {
      hideAuthForm();
    }
  }
});

// Enhanced form validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  // At least 6 characters, one letter and one number
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/;
  return passwordRegex.test(password);
}

function validatePhoneNumber(phoneNumber) {
  // \+?    - optional '+' sign
  // \d{7,15} - 7 to 15 digits (common range for international numbers)
  const phoneRegex = /^\+?\d{7,15}$/;
  return phoneRegex.test(phoneNumber);
}

// script.js

/**
 * Reads the CSRF token from the cookie (preferred) or falls back to the
 * hidden input field in the page. Using the cookie is more reliable because
 * the value is always current even after Django rotates it.
 */
function getCsrfToken() {
  // 1. Try reading from cookie
  const cookieMatch = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  if (cookieMatch) return decodeURIComponent(cookieMatch[1]);

  // 2. Fall back to the hidden input rendered by {% csrf_token %}
  const el = document.querySelector('[name=csrfmiddlewaretoken]');
  return el ? el.value : '';
}

function handleSignup(event) {
  event.preventDefault();
  const signupBtn = event.target.querySelector('.submit-btn');
  const originalBtnText = signupBtn.innerHTML;

  // Get form input values
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const phonenum = document.getElementById('phno').value.trim();

  // Get the selected account type from radio buttons
  const accountTypeRadios = document.querySelectorAll('input[name="accountType"]');
  let accountType = '';
  for (const radio of accountTypeRadios) {
    if (radio.checked) {
      accountType = radio.value;
      break;
    }
  }

  // Clear any previous messages
  removeMessages();

  // Frontend validation checks
  if (!fullName) {
    showMessage('Please enter your full name', 'error', 'signupForm');
    return;
  }

  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address', 'error', 'signupForm');
    return;
  }

  if (!phonenum) {
    showMessage('Please enter your phone number', 'error', 'signupForm');
    return;
  }
  /* 
  if (phonenum.length > 10) {
      showMessage('Phone number cannot exceed 10 digits', 'error', 'signupForm');
      return;
  }
  if (!validatePhoneNumber(phonenum)) {
      showMessage('Phone number must be exactly 10 digits', 'error', 'signupForm');
      return;
  }
  */

  if (!validatePassword(password)) {
    showMessage('Password must be at least 6 characters with letters and numbers', 'error', 'signupForm');
    return;
  }

  if (password !== confirmPassword) {
    showMessage('Passwords do not match', 'error', 'signupForm');
    return;
  }

  if (!accountType) {
    showMessage('Please select an account type', 'error', 'signupForm');
    return;
  }

  setButtonLoading(signupBtn, true, originalBtnText);
  showStatusModal('loading', 'Creating Account...', 'Please wait while we set up your account.');

  setTimeout(() => {
    setButtonLoading(signupBtn, false, originalBtnText);
    if (window.WebzomeDemo) {
      const state = WebzomeDemo.loadState();
      state.user = { name: fullName, email: email, phone: phonenum, accountType: accountType };
      WebzomeDemo.saveState(state);
    }
    redirectUrlAfterClose = accountType === 'business' ? 'business.html' : 'dashboard.html';
    showStatusModal('success', 'Account Created!', 'Your demo account has been created successfully.');
    setTimeout(() => {
      hideStatusModal();
    }, 1500);
  }, 700);
}

function handleSignin(event) {
  event.preventDefault();

  const signinBtn = event.target.querySelector('.submit-btn');
  const originalBtnText = signinBtn ? signinBtn.innerHTML : '';

  const email = document.getElementById('signinEmail').value.trim();
  const password = document.getElementById('signinPassword').value;

  removeMessages();

  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address', 'error', 'signinForm');
    return;
  }

  if (!password) {
    showMessage('Please enter your password', 'error', 'signinForm');
    return;
  }

  if (signinBtn) setButtonLoading(signinBtn, true, originalBtnText);
  showStatusModal('loading', 'Signing In...', 'Please wait while we verify your credentials.');

  setTimeout(() => {
    if (signinBtn) setButtonLoading(signinBtn, false, originalBtnText);
    if (window.WebzomeDemo) {
      const state = WebzomeDemo.loadState();
      state.user.email = email;
      WebzomeDemo.saveState(state);
    }
    redirectUrlAfterClose = 'dashboard.html';
    showStatusModal('success', 'Welcome!', 'You have been signed in successfully.');
    setTimeout(() => {
      hideStatusModal();
    }, 1200);
  }, 600);
}


// function handleSignin(event) {
//   event.preventDefault();

//   const email = document.getElementById('signinEmail').value.trim();
//   const password = document.getElementById('signinPassword').value;

//   removeMessages();

//   if (!validateEmail(email)) {
//     showMessage('Please enter a valid email address', 'error', 'signinForm');
//     return;
//   }

//   if (!password) {
//     showMessage('Please enter your password', 'error', 'signinForm');
//     return;
//   }

//   showMessage('Signing you in...', 'success', 'signinForm');

//   setTimeout(() => {
//     const isSuccess = Math.random() > 0.3; // 70% success rate for demo

//     if (isSuccess) {
//       showMessage('Welcome back!', 'success', 'signinForm');
//       setTimeout(hideAuthForm, 1500);
//     } else {
//       showMessage('Invalid email or password. Please try again.', 'error', 'signinForm');
//     }
//   }, 1000);
// }

// Enhanced forgot password validation
function handleForgotPassword(event) {
  event.preventDefault();

  const email = document.getElementById('forgotEmail').value.trim();
  const submitBtn = event.target.querySelector('.submit-btn');
  const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Send Reset Link';

  // Remove any existing messages
  removeMessages();

  if (!validateEmail(email)) {
    showMessage('Please enter a valid email address', 'error', 'forgotPasswordForm');
    return;
  }

  if (submitBtn) setButtonLoading(submitBtn, true, originalBtnText);
  showStatusModal('loading', 'Sending Reset Link...', 'Please wait while we send your password reset email.');

  setTimeout(() => {
    if (submitBtn) setButtonLoading(submitBtn, false, originalBtnText);
    redirectUrlAfterClose = 'reset-password.html';
    showStatusModal('success', 'Email Sent!', 'Check your inbox for the reset link (redirecting to Reset Password preview).');
  }, 700);
}


// Status Modal helpers
function showStatusModal(type, title, message) {
  const modal = document.getElementById('statusModal');
  const spinner = document.getElementById('statusSpinner');
  const icon = document.getElementById('statusIcon');
  const closeBtn = document.getElementById('statusModalCloseBtn');

  modal.style.display = 'flex';
  spinner.style.display = 'none';
  icon.style.display = 'none';

  document.getElementById('statusTitle').innerText = title;
  document.getElementById('statusMessage').innerText = message;

  // Show/hide the close button — hide during loading
  if (closeBtn) closeBtn.style.display = (type === 'loading') ? 'none' : 'inline-block';

  if (type === 'loading') spinner.style.display = 'block';

  if (type === 'success') {
    icon.style.display = 'block';
    icon.style.color = '';
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="#c09fffff" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
    </svg>`;
  }

  if (type === 'error') {
    icon.style.display = 'block';
    icon.style.color = '';
    icon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" fill="#ef4444" viewBox="0 0 16 16">
      <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z"/>
    </svg>`;
  }
}

let redirectUrlAfterClose = null;

function hideStatusModal() {
  const modal = document.getElementById('statusModal');
  if (modal) modal.style.display = 'none';
  if (redirectUrlAfterClose) {
    const url = redirectUrlAfterClose;
    redirectUrlAfterClose = null;
    window.location.href = url;
  }
}

// Add loading states to buttons
function setButtonLoading(buttonElement, isLoading, originalText) {
  if (isLoading) {
    buttonElement.disabled = true;
    buttonElement.innerHTML = '<span>Loading...</span>';
    buttonElement.style.opacity = '0.7';
  } else {
    buttonElement.disabled = false;
    buttonElement.innerHTML = originalText;
    buttonElement.style.opacity = '1';
  }
}

// Initialize floating labels
document.addEventListener('DOMContentLoaded', function () {
  const inputs = document.querySelectorAll('.input-group input');

  inputs.forEach(input => {
    // Check if input has value on page load
    if (input.value) {
      input.classList.add('has-value');
    }

    // Handle input events
    input.addEventListener('input', function () {
      if (this.value) {
        this.classList.add('has-value');
      } else {
        this.classList.remove('has-value');
      }
    });

    input.addEventListener('blur', function () {
      if (this.value) {
        this.classList.add('has-value');
      } else {
        this.classList.remove('has-value');
      }
    });
  });
});

// sign up - end

// Auto-open sign-in form if URL contains ?action=showSignin
document.addEventListener('DOMContentLoaded', function () {
  function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  }

  const action = getQueryParam('action');
  if (action === 'showSignin') {
    setTimeout(() => {
      if (typeof showAuthForm === 'function') {
        showAuthForm();
      }
      setTimeout(() => {
        if (typeof showSigninForm === 'function') {
          showSigninForm();
        }
      }, 100);
    }, 500);
  }
});

