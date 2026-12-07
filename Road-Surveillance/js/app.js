/**
 * Road Surveillance System — Client-Side State & Helpers
 * Persists demo state in localStorage so interactions work natively on GitHub Pages.
 */
(function () {
    const STORAGE_KEY = 'road_surveillance_ui_state_v1';

    function clone(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function loadState() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.incidents) && Array.isArray(parsed.recentSearches)) {
                    return parsed;
                }
            }
        } catch (e) {
            console.warn('Could not read saved state, using seed data.');
        }
        const initial = clone(window.SURVEILLANCE_SEED);
        saveState(initial);
        return initial;
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {
            console.warn('Could not persist state:', e);
        }
    }

    function formatNow(includeSeconds) {
        const now = new Date();
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const m = months[now.getMonth()];
        const d = String(now.getDate()).padStart(2, '0');
        const y = now.getFullYear();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        return includeSeconds ? `${m} ${d}, ${y} ${hh}:${mm}:${ss}` : `${m} ${d}, ${y} ${hh}:${mm}`;
    }

    window.SurveillanceApp = {
        getState: loadState,
        saveState: saveState,

        resetDemoData: function () {
            const fresh = clone(window.SURVEILLANCE_SEED);
            saveState(fresh);
            return fresh;
        },

        getIncidents: function () {
            return loadState().incidents;
        },

        getStats: function () {
            const incidents = loadState().incidents;
            return {
                total: incidents.length,
                accidents: incidents.filter(i => i.incident_type === 'accident').length,
                fights: incidents.filter(i => i.incident_type === 'fight').length,
                new_alerts: incidents.filter(i => i.status === 'new').length
            };
        },

        getIncidentById: function (id) {
            const numId = Number(id);
            const incidents = loadState().incidents;
            return incidents.find(i => i.id === numId) || incidents[0] || null;
        },

        resolveIncident: function (id) {
            const state = loadState();
            const numId = Number(id);
            const target = state.incidents.find(i => i.id === numId);
            if (!target) return false;
            target.resolved = true;
            target.status = 'completed';
            saveState(state);
            return true;
        },

        createSimulatedIncident: function (type) {
            const state = loadState();
            const nextId = state.incidents.reduce((max, i) => Math.max(max, i.id), 0) + 1;
            const isAccident = type === 'accident';

            const newIncident = {
                id: nextId,
                incident_type: isAccident ? 'accident' : 'fight',
                location: 'Main Camera Feed',
                timestamp: formatNow(true),
                detected_at: formatNow(false),
                status: 'new',
                resolved: false,
                snapshot: isAccident
                    ? 'assets/img/incidents/incident_accident_1.jpg'
                    : 'assets/img/incidents/incident_fight_1.jpg',
                vehicles: isAccident
                    ? [
                        {
                            license_plate: '845ZDS',
                            detection_confidence: 0.92,
                            total_ocr_scans: 5,
                            route: [
                                {
                                    camera: { name: 'cam2', location: 'Highway Exit 42' },
                                    timestamp: formatNow(true),
                                    matched_text: '1845ZDS',
                                    snapshot: 'assets/img/detections/cam2_accident.jpg'
                                },
                                {
                                    camera: { name: 'cam1', location: 'Main Street Intersection' },
                                    timestamp: formatNow(true),
                                    matched_text: '1845ZDS',
                                    snapshot: 'assets/img/detections/cam1_accident.jpg'
                                }
                            ]
                        }
                    ]
                    : []
            };

            state.incidents.unshift(newIncident);
            saveState(state);
            return newIncident;
        },

        getRecentSearches: function () {
            return loadState().recentSearches;
        },

        recordSearch: function (plate) {
            const normalized = String(plate || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            const state = loadState();
            const nextId = state.recentSearches.reduce((max, s) => Math.max(max, s.id), 0) + 1;
            const entry = {
                id: nextId,
                license_plate: normalized,
                searched_at: formatNow(false)
            };
            state.recentSearches.unshift(entry);
            if (state.recentSearches.length > 8) {
                state.recentSearches = state.recentSearches.slice(0, 8);
            }
            saveState(state);
            return entry;
        },

        getSearchByIdOrPlate: function (searchId, plateParam) {
            const state = loadState();
            let search = null;
            if (searchId) {
                search = state.recentSearches.find(s => s.id === Number(searchId)) || null;
            }
            const plate = (plateParam || (search && search.license_plate) || 'X985VD')
                .toUpperCase()
                .replace(/[^A-Z0-9]/g, '');
            if (!search) {
                search = {
                    id: searchId ? Number(searchId) : 0,
                    license_plate: plate,
                    searched_at: formatNow(false)
                };
            }
            const routeData = (state.trackedPlates && state.trackedPlates[plate]) || [];
            return { search, routeData };
        },

        getQueryParam: function (name) {
            return new URLSearchParams(window.location.search).get(name);
        },

        showToast: function (msg) {
            let el = document.getElementById('demoToast');
            if (!el) {
                el = document.createElement('div');
                el.id = 'demoToast';
                el.className = 'toast-banner';
                document.body.appendChild(el);
            }
            el.textContent = msg;
            el.classList.add('show');
            clearTimeout(el._timer);
            el._timer = setTimeout(() => el.classList.remove('show'), 2600);
        }
    };
})();
