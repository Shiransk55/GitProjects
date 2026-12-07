/**
 * e Justice System — Pure Static UI/UX Demo State & Helpers
 * Stores realistic mock records in localStorage so all portals, forms,
 * filters, and charts work interactively without a backend.
 */
(function (window) {
    'use strict';

    const STORAGE_KEY = 'ejs_demo_state_v1';

    const DEFAULT_STATE = {
        currentUserId: 1, // Default signed-in user for seamless UI exploration (Admin)
        users: [
            {
                id: 1,
                username: 'admin',
                name: 'Director Vikram Rao',
                email: 'admin@ejustice.gov',
                phone: '9876543201',
                address: 'Central Command HQ, 100 Civic Plaza, New Delhi',
                police_station: 'Central Command',
                status: 'active',
                user_type: 'admin',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-01-10 09:00'
            },
            {
                id: 2,
                username: 'officer_miller',
                name: 'Det. Arjun Miller',
                email: 'arjun.miller@ejustice.gov',
                phone: '9876543210',
                address: 'Precinct 04, Sector 12, Metro Division',
                police_station: 'Metro Precinct 04',
                status: 'active',
                user_type: 'police',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-02-14 11:30'
            },
            {
                id: 3,
                username: 'officer_kapoor',
                name: 'Insp. Meera Kapoor',
                email: 'meera.kapoor@ejustice.gov',
                phone: '9876543222',
                address: 'Cyber & Financial Unit, Tower B, Cyber Hub',
                police_station: 'Cyber Crime Cell',
                status: 'active',
                user_type: 'police',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-03-01 10:15'
            },
            {
                id: 4,
                username: 'john_citizen',
                name: 'John Carter',
                email: 'john.carter@mail.com',
                phone: '9822114455',
                address: '42 Oakridge Avenue, Springfield',
                police_station: '',
                status: 'active',
                user_type: 'citizen',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-04-05 16:45'
            },
            {
                id: 5,
                username: 'priya_sharma',
                name: 'Priya Sharma',
                email: 'priya.sharma@mail.com',
                phone: '9811223344',
                address: '18 Lakeview Enclave, Sector 7',
                police_station: '',
                status: 'active',
                user_type: 'citizen',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-05-19 14:20'
            },
            {
                id: 6,
                username: 'suspended_acc',
                name: 'Rohan Verma',
                email: 'rohan.v@mail.com',
                phone: '9800112233',
                address: '77 West Market Road',
                police_station: '',
                status: 'deactive',
                user_type: 'citizen',
                photo: 'assets/img/profile.jpg',
                created_at: '2025-06-02 08:50'
            }
        ],
        reports: [
            {
                id: 101,
                case_user_id: 4,
                case_user_name: 'John Carter',
                case_user_username: 'john_citizen',
                location: '214 Market Street, Central District',
                category: 'property',
                types: 'Burglary',
                description: 'Forced entry reported through rear service door between 01:30 AM and 03:00 AM. Two laptops and camera gear missing from office suite.',
                report: 'Initial police response arrived within 10 minutes. Perimeter secured, latent fingerprints lifted from rear lock, and nearby street CCTV footage requested.',
                admin_message: 'Your case has been verified and assigned to Det. Arjun Miller for active investigation.',
                citizen_message: 'Are there any updates on the CCTV footage review from Market Street?',
                assigned_officer_id: 2,
                assigned_officer_username: 'officer_miller',
                assigned_officer_name: 'Det. Arjun Miller',
                status: 'Investigating',
                verification: 'verified',
                dateTime: '2025-11-12T02:15',
                created_at: '2025-11-12 08:10',
                police_evidence_name: 'cctv_frame_101.jpg',
                police_evidence_url: 'assets/img/evidence-sample.jpg',
                citizen_evidence_name: 'broken_lock_photo.jpg',
                citizen_evidence_url: 'assets/img/evidence-sample.jpg',
                id_document_url: 'assets/img/profile.jpg'
            },
            {
                id: 102,
                case_user_id: 4,
                case_user_name: 'John Carter',
                case_user_username: 'john_citizen',
                location: 'Cyber Hub Expressway, Sector 18',
                category: 'cyber',
                types: 'Phishing Fraud',
                description: 'Unauthorized wire transfer attempt via spoofed banking portal. Phishing domain and transaction logs attached.',
                report: 'Cyber Crime Cell traced IP headers and froze intermediary wallet. Suspect identification completed.',
                admin_message: 'Case resolved and bank reversal documentation issued.',
                citizen_message: '',
                assigned_officer_id: 3,
                assigned_officer_username: 'officer_kapoor',
                assigned_officer_name: 'Insp. Meera Kapoor',
                status: 'Closed',
                verification: 'verified',
                dateTime: '2025-10-28T14:40',
                created_at: '2025-10-28 15:05',
                police_evidence_name: 'forensic_trace_102.jpg',
                police_evidence_url: 'assets/img/evidence-sample.jpg',
                citizen_evidence_name: 'transaction_receipt.jpg',
                citizen_evidence_url: 'assets/img/evidence-sample.jpg',
                id_document_url: 'assets/img/profile.jpg'
            },
            {
                id: 103,
                case_user_id: 5,
                case_user_name: 'Priya Sharma',
                case_user_username: 'priya_sharma',
                location: 'Metro Station Gate 3, North Wing',
                category: 'persons',
                types: 'Snatching / Assault',
                description: 'Two individuals on an unplated motorcycle snatched handbag near Gate 3 pedestrian crossing.',
                report: '',
                admin_message: '',
                citizen_message: 'I have additional witness phone numbers if the officer needs them.',
                assigned_officer_id: 2,
                assigned_officer_username: 'officer_miller',
                assigned_officer_name: 'Det. Arjun Miller',
                status: 'Pending',
                verification: 'unverified',
                dateTime: '2025-12-01T19:20',
                created_at: '2025-12-01 20:00',
                police_evidence_name: '',
                police_evidence_url: '',
                citizen_evidence_name: 'incident_sketch.jpg',
                citizen_evidence_url: 'assets/img/evidence-sample.jpg',
                id_document_url: 'assets/img/profile.jpg'
            },
            {
                id: 104,
                case_user_id: 5,
                case_user_name: 'Priya Sharma',
                case_user_username: 'priya_sharma',
                location: '18 Lakeview Enclave Parking Lot',
                category: 'public_order',
                types: 'Vandalism',
                description: 'Three parked vehicles had windshields damaged overnight near the east gate.',
                report: 'Patrol unit logged property damage estimates and interviewed night security guard.',
                admin_message: 'Verified and queued for patrol officer assignment.',
                citizen_message: '',
                assigned_officer_id: 2,
                assigned_officer_username: 'officer_miller',
                assigned_officer_name: 'Det. Arjun Miller',
                status: 'Pending',
                verification: 'verified',
                dateTime: '2025-11-25T23:45',
                created_at: '2025-11-26 07:30',
                police_evidence_name: '',
                police_evidence_url: '',
                citizen_evidence_name: 'parking_damage.jpg',
                citizen_evidence_url: 'assets/img/evidence-sample.jpg',
                id_document_url: 'assets/img/profile.jpg'
            },
            {
                id: 105,
                case_user_id: 4,
                case_user_name: 'John Carter',
                case_user_username: 'john_citizen',
                location: 'Industrial Zone Block C',
                category: 'white_collar',
                types: 'Invoice Forgery',
                description: 'Duplicate vendor invoices submitted under shell company registration.',
                report: '',
                admin_message: '',
                citizen_message: 'Submitted audit PDF summary for verification.',
                assigned_officer_id: null,
                assigned_officer_username: '',
                assigned_officer_name: 'Unassigned',
                status: 'Pending',
                verification: 'unverified',
                dateTime: '2025-12-04T11:10',
                created_at: '2025-12-04 11:45',
                police_evidence_name: '',
                police_evidence_url: '',
                citizen_evidence_name: 'audit_scan.jpg',
                citizen_evidence_url: 'assets/img/evidence-sample.jpg',
                id_document_url: 'assets/img/profile.jpg'
            },
            {
                id: 106,
                case_user_id: 5,
                case_user_name: 'Priya Sharma',
                case_user_username: 'priya_sharma',
                location: 'East Riverfront Park',
                category: 'environmental',
                types: 'Illegal Dumping',
                description: 'Commercial waste barrels unloaded near river drainage channel.',
                report: 'Municipal environmental unit notified and cleanup enforcement completed.',
                admin_message: '',
                citizen_message: '',
                assigned_officer_id: 3,
                assigned_officer_username: 'officer_kapoor',
                assigned_officer_name: 'Insp. Meera Kapoor',
                status: 'Closed',
                verification: 'verified',
                dateTime: '2025-09-18T06:30',
                created_at: '2025-09-18 09:00',
                police_evidence_name: 'site_inspection_106.jpg',
                police_evidence_url: 'assets/img/evidence-sample.jpg',
                citizen_evidence_name: '',
                citizen_evidence_url: '',
                id_document_url: 'assets/img/profile.jpg'
            }
        ],
        criminals: [
            {
                id: 1,
                first_name: 'Marcus',
                last_name: 'Vance',
                photo: 'assets/img/profile.jpg',
                DOB: '1989-07-14',
                address: '88 Dockyard Lane, Old Port',
                status: 'Wanted',
                remarks: 'Suspected in multiple commercial burglary incidents across Central District. Known to operate after midnight.',
                criminal_case_id: 101
            },
            {
                id: 2,
                first_name: 'Viktor',
                last_name: 'Soren',
                photo: 'assets/img/profile.jpg',
                DOB: '1993-02-22',
                address: '14 Tech Park Annex, Sector 18',
                status: 'Arrested',
                remarks: 'Apprehended following financial trace in phishing fraud ring. Devices seized for forensic imaging.',
                criminal_case_id: 102
            },
            {
                id: 3,
                first_name: 'Daniel',
                last_name: 'Cruz',
                photo: 'assets/img/profile.jpg',
                DOB: '1985-11-03',
                address: '205 Riverbend Road',
                status: 'Released',
                remarks: 'Completed court-mandated compliance and environmental restitution.',
                criminal_case_id: 106
            }
        ]
    };

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                const fresh = clone(DEFAULT_STATE);
                localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
                return fresh;
            }
            return JSON.parse(raw);
        } catch (e) {
            return clone(DEFAULT_STATE);
        }
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Could not persist demo state:', e);
        }
    }

    const CATEGORY_LABELS = {
        persons: 'Crimes Against Persons',
        property: 'Crimes Against Property',
        white_collar: 'White-Collar Crimes',
        organized: 'Organized Crime',
        public_order: 'Public Order Crimes',
        cyber: 'Cybercrime',
        environmental: 'Environmental Crimes',
        state: 'Crimes Against State',
        other: 'Other'
    };

    const Store = {
        reset: function () {
            const fresh = clone(DEFAULT_STATE);
            saveState(fresh);
            return fresh;
        },

        getState: loadState,

        getQueryParam: function (name) {
            const params = new URLSearchParams(window.location.search);
            return params.get(name);
        },

        getCurrentUser: function () {
            const s = loadState();
            if (!s.currentUserId) return null;
            return s.users.find(u => u.id === s.currentUserId) || null;
        },

        loginByRole: function (role) {
            const s = loadState();
            const user = s.users.find(u => u.user_type === role && u.status === 'active') || s.users[0];
            s.currentUserId = user.id;
            saveState(s);
            return user;
        },

        login: function (username, password) {
            const s = loadState();
            const clean = (username || '').trim().toLowerCase();
            // Allow matching any existing username, or convenient demo aliases
            let user = s.users.find(u => u.username.toLowerCase() === clean);
            if (!user && clean === 'police') {
                user = s.users.find(u => u.user_type === 'police');
            }
            if (!user && clean === 'citizen') {
                user = s.users.find(u => u.user_type === 'citizen');
            }
            if (!user) {
                return { ok: false, error: 'Invalid username or password. Try admin, officer_miller, or john_citizen.' };
            }
            if (user.status !== 'active') {
                return { ok: false, error: 'This User is Banned / Deactivated.' };
            }
            s.currentUserId = user.id;
            saveState(s);
            return { ok: true, user: user };
        },

        logout: function () {
            const s = loadState();
            s.currentUserId = null;
            saveState(s);
        },

        getUsers: function () {
            return loadState().users;
        },

        getOfficers: function () {
            return loadState().users.filter(u => u.user_type === 'police');
        },

        getUserById: function (id) {
            const s = loadState();
            const numId = parseInt(id, 10);
            return s.users.find(u => u.id === numId) || s.users[1] || s.users[0];
        },

        addUser: function (payload) {
            const s = loadState();
            if (s.users.some(u => u.username.toLowerCase() === payload.username.toLowerCase())) {
                return { ok: false, field: 'username', error: 'Username already exists!' };
            }
            if (s.users.some(u => u.email.toLowerCase() === payload.email.toLowerCase())) {
                return { ok: false, field: 'email', error: 'Email already exists!' };
            }
            const nextId = s.users.reduce((m, u) => Math.max(m, u.id), 0) + 1;
            const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
            const newUser = {
                id: nextId,
                username: payload.username,
                name: payload.name,
                email: payload.email,
                phone: payload.phone || '',
                address: payload.address || '',
                police_station: payload.user_type === 'police' ? 'Metro Precinct' : '',
                status: 'active',
                user_type: payload.user_type || 'citizen',
                photo: payload.photo || 'assets/img/profile.jpg',
                created_at: now
            };
            s.users.unshift(newUser);
            saveState(s);
            return { ok: true, user: newUser };
        },

        updateUser: function (id, patch) {
            const s = loadState();
            const idx = s.users.findIndex(u => u.id === parseInt(id, 10));
            if (idx === -1) return null;
            s.users[idx] = Object.assign({}, s.users[idx], patch);
            saveState(s);
            return s.users[idx];
        },

        getReports: function () {
            return loadState().reports;
        },

        getReportById: function (id) {
            const s = loadState();
            const numId = parseInt(id, 10);
            return s.reports.find(r => r.id === numId) || s.reports[0];
        },

        addReport: function (payload) {
            const s = loadState();
            const current = this.getCurrentUser() || s.users.find(u => u.user_type === 'citizen') || s.users[0];
            const nextId = s.reports.reduce((m, r) => Math.max(m, r.id), 100) + 1;
            const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
            let officer = null;
            if (payload.assigned_officer_username) {
                officer = s.users.find(u => u.username.toLowerCase() === payload.assigned_officer_username.toLowerCase());
            }
            const newReport = {
                id: nextId,
                case_user_id: current.id,
                case_user_name: current.name,
                case_user_username: current.username,
                location: payload.location || 'Unspecified Location',
                category: payload.category || 'other',
                types: payload.types || 'Incident',
                description: payload.description || '',
                report: payload.report || '',
                admin_message: '',
                citizen_message: '',
                assigned_officer_id: officer ? officer.id : null,
                assigned_officer_username: officer ? officer.username : '',
                assigned_officer_name: officer ? officer.name : 'Unassigned',
                status: payload.status || 'Pending',
                verification: payload.verification || 'unverified',
                dateTime: payload.dateTime || new Date().toISOString().slice(0, 16),
                created_at: now,
                police_evidence_name: payload.police_evidence_name || '',
                police_evidence_url: payload.police_evidence_url || '',
                citizen_evidence_name: payload.citizen_evidence_name || '',
                citizen_evidence_url: payload.citizen_evidence_url || '',
                id_document_url: payload.id_document_url || 'assets/img/profile.jpg'
            };
            s.reports.unshift(newReport);
            saveState(s);
            return newReport;
        },

        updateReport: function (id, patch) {
            const s = loadState();
            const idx = s.reports.findIndex(r => r.id === parseInt(id, 10));
            if (idx === -1) return null;
            if (patch.assigned_officer_username !== undefined) {
                const off = s.users.find(u => u.username.toLowerCase() === (patch.assigned_officer_username || '').toLowerCase() && u.user_type === 'police');
                if (off) {
                    patch.assigned_officer_id = off.id;
                    patch.assigned_officer_name = off.name;
                    patch.assigned_officer_username = off.username;
                }
            }
            s.reports[idx] = Object.assign({}, s.reports[idx], patch);
            saveState(s);
            return s.reports[idx];
        },

        searchReports: function (query) {
            const q = (query || '').trim().toLowerCase();
            if (!q) return [];
            return loadState().reports.filter(r =>
                String(r.id).includes(q) ||
                (r.types || '').toLowerCase().includes(q) ||
                (r.category || '').toLowerCase().includes(q) ||
                (r.location || '').toLowerCase().includes(q)
            );
        },

        getCriminals: function () {
            return loadState().criminals;
        },

        getCriminalById: function (id) {
            const s = loadState();
            const numId = parseInt(id, 10);
            return s.criminals.find(c => c.id === numId) || s.criminals[0];
        },

        addCriminal: function (payload) {
            const s = loadState();
            const nextId = s.criminals.reduce((m, c) => Math.max(m, c.id), 0) + 1;
            const newCriminal = {
                id: nextId,
                first_name: payload.first_name,
                last_name: payload.last_name,
                photo: payload.photo || 'assets/img/profile.jpg',
                DOB: payload.DOB || '1990-01-01',
                address: payload.address || '',
                status: payload.status || 'Wanted',
                remarks: payload.remarks || '',
                criminal_case_id: payload.criminal_case_id ? parseInt(payload.criminal_case_id, 10) : 101
            };
            s.criminals.unshift(newCriminal);
            saveState(s);
            return newCriminal;
        },

        updateCriminal: function (id, patch) {
            const s = loadState();
            const idx = s.criminals.findIndex(c => c.id === parseInt(id, 10));
            if (idx === -1) return null;
            s.criminals[idx] = Object.assign({}, s.criminals[idx], patch);
            saveState(s);
            return s.criminals[idx];
        },

        getHomeStats: function () {
            const s = loadState();
            return {
                officer: s.users.filter(u => u.user_type === 'police').length,
                citizen: s.users.filter(u => u.user_type === 'citizen').length,
                crimeSolved: s.reports.filter(r => r.status === 'Closed').length,
                report: s.reports.length
            };
        },

        getMonthlyChartData: function () {
            // Realistic monthly curve for UI/UX charts
            return {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                total: [4, 7, 5, 9, 12, 8, 11, 14, 10, 15, 13, 18],
                pending: [2, 3, 2, 4, 5, 3, 4, 5, 3, 6, 4, 7],
                solved: [2, 4, 3, 5, 7, 5, 7, 9, 7, 9, 9, 11]
            };
        },

        getCategoryDistribution: function () {
            const reports = loadState().reports;
            const counts = {};
            reports.forEach(r => {
                const label = CATEGORY_LABELS[r.category] || r.category || 'Other';
                counts[label] = (counts[label] || 0) + 1;
            });
            return {
                labels: Object.keys(counts),
                data: Object.values(counts)
            };
        },

        formatDateTime: function (dt) {
            if (!dt) return '—';
            const d = new Date(dt);
            if (isNaN(d.getTime())) return dt;
            return d.toLocaleString('en-US', {
                year: 'numeric', month: 'short', day: '2-digit',
                hour: '2-digit', minute: '2-digit'
            });
        },

        initSidebar: function () {
            const sidebar = document.getElementById('sidebar');
            const toggleBtn = document.getElementById('sidebar-toggle-btn');
            const overlay = document.getElementById('sidebar-overlay');
            if (!sidebar || !toggleBtn || !overlay) return;

            function toggleSidebar() {
                sidebar.classList.toggle('sidebar-open');
                overlay.classList.toggle('active');
                document.body.style.overflow = sidebar.classList.contains('sidebar-open') ? 'hidden' : '';
            }

            toggleBtn.addEventListener('click', toggleSidebar);
            overlay.addEventListener('click', toggleSidebar);

            if (window.innerWidth <= 992) {
                document.querySelectorAll('.sidebar-menu a').forEach(link => {
                    link.addEventListener('click', () => {
                        if (sidebar.classList.contains('sidebar-open')) toggleSidebar();
                    });
                });
            }

            window.addEventListener('resize', () => {
                if (window.innerWidth > 992) {
                    sidebar.classList.remove('sidebar-open');
                    overlay.classList.remove('active');
                    document.body.style.overflow = '';
                }
            });
        },

        renderPublicNavbar: function (activePage) {
            const user = this.getCurrentUser();
            const navRight = document.getElementById('navRightAuth');
            const mobileMenuContent = document.getElementById('mobileMenuContent');

            const portalHref = !user ? 'login.html'
                : user.user_type === 'admin' ? 'admin-dashboard.html'
                : user.user_type === 'police' ? 'police-dashboard.html'
                : 'my-cases.html';

            const portalLabel = !user ? ''
                : user.user_type === 'admin' ? 'Admin Portal'
                : user.user_type === 'police' ? 'Police Portal'
                : 'My Cases';

            if (navRight) {
                if (user) {
                    navRight.innerHTML = `
                        <a href="${portalHref}" class="btn btn-outline" style="padding: 6px 14px; font-size: 0.8rem;">
                            <i class="bi bi-grid-1x2"></i> ${portalLabel}
                        </a>
                        <div class="user-chip" title="Signed in as ${user.name}">
                            <img src="${user.photo || 'assets/img/profile.jpg'}" alt="Profile">
                            <span>${user.username}</span>
                        </div>
                        <a href="#" class="logout-link" id="desktopLogoutBtn">
                            <i class="bi bi-box-arrow-right"></i> Logout
                        </a>
                    `;
                    document.getElementById('desktopLogoutBtn').addEventListener('click', (e) => {
                        e.preventDefault();
                        Store.logout();
                        window.location.reload();
                    });
                } else {
                    navRight.innerHTML = `
                        <a href="login.html">
                            <button class="btn btn-outline"><i class="bi bi-box-arrow-in-right"></i> Login</button>
                        </a>
                    `;
                }
            }

            if (mobileMenuContent) {
                if (user) {
                    mobileMenuContent.innerHTML = `
                        <div class="mobile-user-info">
                            <img src="${user.photo || 'assets/img/profile.jpg'}" alt="Profile">
                            <span>${user.username} (${user.user_type})</span>
                        </div>
                        <a href="index.html" class="${activePage === 'home' ? 'active' : ''}"><i class="bi bi-house"></i> Home</a>
                        <a href="about.html" class="${activePage === 'about' ? 'active' : ''}"><i class="bi bi-info-circle"></i> About</a>
                        <a href="${portalHref}"><i class="bi bi-grid-1x2"></i> ${portalLabel}</a>
                        <a href="#" id="mobileLogoutBtn"><i class="bi bi-box-arrow-right"></i> Logout</a>
                    `;
                    document.getElementById('mobileLogoutBtn').addEventListener('click', (e) => {
                        e.preventDefault();
                        Store.logout();
                        window.location.reload();
                    });
                } else {
                    mobileMenuContent.innerHTML = `
                        <a href="index.html" class="${activePage === 'home' ? 'active' : ''}"><i class="bi bi-house"></i> Home</a>
                        <a href="about.html" class="${activePage === 'about' ? 'active' : ''}"><i class="bi bi-info-circle"></i> About</a>
                        <a href="login.html">
                            <button class="btn btn-outline"><i class="bi bi-box-arrow-in-right"></i> Login</button>
                        </a>
                    `;
                }
            }
        }
    };

    window.EJustice = Store;
})(window);
