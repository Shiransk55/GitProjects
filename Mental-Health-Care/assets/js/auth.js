// Client-side UI/UX authentication & registration flow (static GitHub Pages demo)
(function () {
    const USERS_KEY = 'mindcare_users';
    const SESSION_KEY = 'mindcare_current_user';

    function getUsers() {
        try {
            return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
        } catch {
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function showError(el, message) {
        if (!el) return;
        el.textContent = message;
        el.classList.add('show');
    }

    function clearError(el) {
        if (!el) return;
        el.textContent = '';
        el.classList.remove('show');
    }

    // Login page behavior
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const errorBox = document.getElementById('loginError');
        const spinner = loginForm.querySelector('.loading-spinner');
        const btnText = loginForm.querySelector('.btn-text');
        const demoBtn = document.getElementById('demoLoginBtn');

        document.querySelectorAll('.form-control').forEach((input) => {
            input.addEventListener('blur', function () {
                if (this.value.trim() === '') {
                    this.classList.add('is-invalid');
                    this.classList.remove('is-valid');
                } else {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            });

            input.addEventListener('input', function () {
                clearError(errorBox);
                if (this.classList.contains('is-invalid') && this.value.trim() !== '') {
                    this.classList.remove('is-invalid');
                    this.classList.add('is-valid');
                }
            });
        });

        emailInput.addEventListener('blur', function () {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(this.value.trim())) {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            }
        });

        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            clearError(errorBox);

            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                emailInput.classList.add('is-invalid');
                showError(errorBox, 'Please enter a valid email address.');
                return;
            }

            if (!password) {
                passwordInput.classList.add('is-invalid');
                showError(errorBox, 'Please enter your password.');
                return;
            }

            const users = getUsers();
            const matchedUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
            if (matchedUser && matchedUser.password !== password) {
                showError(errorBox, 'Invalid password for this registered account.');
                return;
            }

            const sessionUser = matchedUser || {
                username: email.split('@')[0],
                full_name: email.split('@')[0],
                email
            };

            localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));

            if (spinner) spinner.style.display = 'inline-block';
            if (btnText) btnText.textContent = 'Signing In...';

            setTimeout(() => {
                window.location.href = './chatbothome.html';
            }, 350);
        });

        if (demoBtn) {
            demoBtn.addEventListener('click', function () {
                localStorage.setItem(
                    SESSION_KEY,
                    JSON.stringify({ username: 'Guest', full_name: 'Guest User', email: 'guest@mindcare.demo' })
                );
                window.location.href = './chatbothome.html';
            });
        }
    }

    // Registration page behavior
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const errorBox = document.getElementById('registerError');

        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            clearError(errorBox);

            const username = document.getElementById('username').value.trim();
            const fullName = document.getElementById('full_name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const dob = document.getElementById('dob').value;
            const gender = document.getElementById('gender').value;
            const emergencyName = document.getElementById('emergency_name').value.trim();
            const relationship = document.getElementById('emergency_relationship').value.trim();
            const emergencyEmail = document.getElementById('emergency_email').value.trim();
            const emergencyPhone = document.getElementById('emergency_phone').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;

            if (phone.length > 12) {
                showError(errorBox, 'Please enter a valid phone number (up to 12 characters).');
                return;
            }

            if (emergencyPhone.length > 12) {
                showError(errorBox, 'Please enter a valid emergency contact phone number (up to 12 characters).');
                return;
            }

            if (password !== confirmPassword) {
                showError(errorBox, 'Password and Confirm Password do not match.');
                return;
            }

            const users = getUsers();
            const duplicate = users.find(
                (u) => u.email.toLowerCase() === email.toLowerCase() || u.username.toLowerCase() === username.toLowerCase()
            );
            if (duplicate) {
                showError(errorBox, 'An account with this username or email already exists in this browser.');
                return;
            }

            const newUser = {
                username,
                full_name: fullName,
                email,
                phone,
                dob,
                gender,
                emergency_name: emergencyName,
                relationship,
                emergency_email: emergencyEmail,
                emergency_phone: emergencyPhone,
                password
            };

            users.push(newUser);
            saveUsers(users);
            localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
            window.location.href = './chatbothome.html';
        });
    }
})();
