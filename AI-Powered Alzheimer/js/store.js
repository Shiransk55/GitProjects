/**
 * MemoryAI Client-Side UI/UX State Store
 * Simulates persistence in localStorage so all pages work seamlessly on GitHub Pages.
 */
const MemoryStore = (() => {
    const STORAGE_KEY = 'memoryai_ui_state_v1';

    const DEFAULT_STATE = {
        currentUser: {
            username: 'Sarah',
            relation: 'Primary Caregiver',
            loggedIn: true
        },
        patient: {
            name: 'Grandma Mary',
            photo: ''
        },
        people: [
            { id: 1, name: 'John Doe', relation: 'Grandson', photo: '' },
            { id: 2, name: 'Dr. Elena Vance', relation: 'Neurologist', photo: '' },
            { id: 3, name: 'Maya Lin', relation: 'Daughter', photo: '' }
        ],
        medications: [
            { id: 1, name: 'Donepezil (10mg)', time: '09:00', instruction: 'Take with a full glass of water after breakfast' },
            { id: 2, name: 'Memantine (5mg)', time: '14:00', instruction: 'Take after lunch with light snack' },
            { id: 3, name: 'Vitamin B12 Complex', time: '20:00', instruction: 'Take before evening rest' }
        ],
        safeZone: {
            lat: 40.7128,
            lng: -74.0060,
            radius: 100,
            face_threshold: 2.5,
            active: true
        },
        registeredAccounts: [
            { username: 'Sarah', password: 'password123', relation: 'Primary Caregiver', hasFace: true }
        ]
    };

    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                save(DEFAULT_STATE);
                return structuredClone(DEFAULT_STATE);
            }
            const parsed = JSON.parse(raw);
            return {
                ...structuredClone(DEFAULT_STATE),
                ...parsed,
                currentUser: { ...DEFAULT_STATE.currentUser, ...(parsed.currentUser || {}) },
                patient: { ...DEFAULT_STATE.patient, ...(parsed.patient || {}) },
                safeZone: { ...DEFAULT_STATE.safeZone, ...(parsed.safeZone || {}) },
                people: Array.isArray(parsed.people) ? parsed.people : structuredClone(DEFAULT_STATE.people),
                medications: Array.isArray(parsed.medications) ? parsed.medications : structuredClone(DEFAULT_STATE.medications),
                registeredAccounts: Array.isArray(parsed.registeredAccounts) ? parsed.registeredAccounts : structuredClone(DEFAULT_STATE.registeredAccounts)
            };
        } catch (err) {
            console.warn('MemoryStore fallback to defaults:', err);
            return structuredClone(DEFAULT_STATE);
        }
    }

    function save(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (err) {
            console.warn('Unable to persist state in localStorage:', err);
        }
    }

    function getState() {
        return load();
    }

    function updateState(updater) {
        const state = load();
        const next = updater(state) || state;
        save(next);
        return next;
    }

    function resetDemo() {
        const fresh = structuredClone(DEFAULT_STATE);
        save(fresh);
        return fresh;
    }

    return {
        getState,
        updateState,
        resetDemo
    };
})();
