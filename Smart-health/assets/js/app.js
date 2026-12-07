/**
 * NFC Healthcare System - Pure Static UI/UX Demo Store & Shared Interactions
 */

(function () {
  const STORAGE_KEY = 'smart_health_static_demo_v1';

  const DEFAULT_DATA = {
    patients: [
      {
        id: 10001,
        userId: 101,
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '+91 98765 43210',
        dob: '1993-05-14',
        age: 32,
        gender: 'Male',
        bloodGroup: 'O+',
        nfcCardId: 'NFC-8842-1904',
        emergencyContactName: 'Jane Doe (Sister)',
        emergencyContactNumber: '+91 98765 43211',
        address: '42 MG Road, Indiranagar, Bengaluru, Karnataka 560038',
        status: 'active',
        dateJoined: '2025-01-12',
        lastVisit: '2025-02-18',
        medicalHistory: 'Mild childhood asthma (managed with rescue inhaler).\nDiagnosed with Essential Hypertension in 2023.\nAppendectomy performed in 2016 without complications.',
        allergies: [
          { id: 1, allergen: 'Penicillin', reaction: 'Severe hives and anaphylactic risk' },
          { id: 2, allergen: 'Peanuts', reaction: 'Moderate swelling and itching' },
          { id: 3, allergen: 'Latex', reaction: 'Contact dermatitis' }
        ],
        medications: [
          { id: 1, name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', startDate: '2025-01-15', endDate: '2026-06-30' },
          { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', startDate: '2025-02-01', endDate: '' },
          { id: 3, name: 'Salbutamol Inhaler', dosage: '100mcg', frequency: 'As needed', startDate: '2024-11-10', endDate: '' }
        ],
        prescriptions: [
          { id: 1, drugName: 'Amlodipine', dosage: '5mg', doctorName: 'Dr. Sarah Jenkins', dateIssued: '2025-02-18', instructions: 'Take 1 tablet every morning after breakfast.', status: 'Active' },
          { id: 2, drugName: 'Metformin', dosage: '500mg', doctorName: 'Dr. Sarah Jenkins', dateIssued: '2025-02-01', instructions: 'Take 1 tablet twice daily with meals.', status: 'Active' },
          { id: 3, drugName: 'Azithromycin', dosage: '250mg', doctorName: 'Dr. Rajesh Kumar', dateIssued: '2024-12-10', instructions: '1 tablet daily for 5 days (Penicillin alternative).', status: 'Completed' }
        ],
        testResults: [
          { id: 'TR-4021', name: 'Complete Blood Count (CBC)', date: '2025-02-18', createdAt: '2025-02-18 10:30', status: 'Ready', summary: 'WBC: 6.8 x10^9/L, RBC: 4.9 x10^12/L, Hemoglobin: 14.6 g/dL, Platelets: 245 x10^9/L. All values within normal reference range.' },
          { id: 'TR-3988', name: 'Lipid Profile & Fasting Glucose', date: '2025-02-10', createdAt: '2025-02-10 08:45', status: 'Ready', summary: 'Fasting Glucose: 112 mg/dL (slightly elevated), Total Cholesterol: 188 mg/dL, LDL: 110 mg/dL, HDL: 48 mg/dL.' },
          { id: 'TR-4055', name: 'HbA1c Follow-up Panel', date: '2025-02-22', createdAt: '2025-02-22 09:15', status: 'Processing', summary: 'Sample received at Central Diagnostics Lab. Estimated turnaround 24 hours.' }
        ],
        vaccinations: [
          { id: 1, name: 'COVID-19 Booster (Covishield)', dateAdministered: '2024-11-15', nextDueDate: '' },
          { id: 2, name: 'Influenza Quadrivalent (2025)', dateAdministered: '2025-01-20', nextDueDate: '2026-01-20' },
          { id: 3, name: 'Tetanus & Diphtheria (Td)', dateAdministered: '2022-06-10', nextDueDate: '2032-06-10' }
        ],
        vitals: [
          { id: 1, bpSystolic: 126, bpDiastolic: 82, heartRate: 74, temperature: 36.7, spo2: 98, recordedAt: '2025-02-18 11:15' },
          { id: 2, bpSystolic: 132, bpDiastolic: 85, heartRate: 78, temperature: 36.8, spo2: 97, recordedAt: '2025-01-20 09:40' }
        ],
        consultations: [
          { id: 1, date: '2025-02-18', doctorName: 'Dr. Sarah Jenkins', specialization: 'Cardiology', diagnosis: 'Hypertension Routine Follow-up', notes: 'Blood pressure well controlled on Amlodipine 5mg. Continue low-sodium diet and 30 minutes brisk walking daily.' },
          { id: 2, date: '2025-01-20', doctorName: 'Dr. Rajesh Kumar', specialization: 'General Medicine', diagnosis: 'Annual Wellness & Immunization', notes: 'Administered seasonal influenza vaccine. Fasting glucose borderline; advised dietary modifications and repeat HbA1c.' }
        ]
      },
      {
        id: 10002,
        userId: 102,
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya.sharma@example.com',
        phone: '+91 98111 22334',
        dob: '1997-09-22',
        age: 28,
        gender: 'Female',
        bloodGroup: 'A+',
        nfcCardId: 'NFC-7391-4402',
        emergencyContactName: 'Amit Sharma (Spouse)',
        emergencyContactNumber: '+91 98111 22335',
        address: '19 Park Street, Kolkata, West Bengal 700016',
        status: 'active',
        dateJoined: '2025-01-25',
        lastVisit: '2025-02-14',
        medicalHistory: 'Seasonal allergic rhinitis. No prior surgeries.',
        allergies: [
          { id: 1, allergen: 'Sulfa Drugs', reaction: 'Skin rash' }
        ],
        medications: [
          { id: 1, name: 'Cetirizine', dosage: '10mg', frequency: 'Once daily', startDate: '2025-02-14', endDate: '2025-03-14' }
        ],
        prescriptions: [
          { id: 1, drugName: 'Cetirizine', dosage: '10mg', doctorName: 'Dr. Anita Desai', dateIssued: '2025-02-14', instructions: 'Take 1 tablet at bedtime for allergic rhinitis.', status: 'Active' }
        ],
        testResults: [
          { id: 'TR-3950', name: 'IgE Allergy Panel', date: '2025-02-14', createdAt: '2025-02-14 14:20', status: 'Ready', summary: 'Mild elevation in dust mite sensitivity. Total IgE: 145 IU/mL.' }
        ],
        vaccinations: [
          { id: 1, name: 'Hepatitis B (Dose 3)', dateAdministered: '2024-08-05', nextDueDate: '' }
        ],
        vitals: [
          { id: 1, bpSystolic: 116, bpDiastolic: 76, heartRate: 70, temperature: 36.6, spo2: 99, recordedAt: '2025-02-14 12:10' }
        ],
        consultations: [
          { id: 1, date: '2025-02-14', doctorName: 'Dr. Anita Desai', specialization: 'Pulmonology', diagnosis: 'Allergic Rhinitis', notes: 'Prescribed Cetirizine 10mg HS and saline nasal spray.' }
        ]
      },
      {
        id: 10003,
        userId: 103,
        firstName: 'Arjun',
        lastName: 'Nair',
        email: 'arjun.nair@example.com',
        phone: '+91 97450 88990',
        dob: '1980-11-03',
        age: 45,
        gender: 'Male',
        bloodGroup: 'B+',
        nfcCardId: 'NFC-5520-8813',
        emergencyContactName: 'Meera Nair (Wife)',
        emergencyContactNumber: '+91 97450 88991',
        address: '8 Marine Drive, Ernakulam, Kerala 682031',
        status: 'active',
        dateJoined: '2024-12-03',
        lastVisit: '2025-02-10',
        medicalHistory: 'Atrial fibrillation (managed), mild osteoarthritis in right knee.',
        allergies: [
          { id: 1, allergen: 'Aspirin', reaction: 'Gastrointestinal irritation' }
        ],
        medications: [
          { id: 1, name: 'Warfarin', dosage: '5mg', frequency: 'Once daily', startDate: '2024-12-05', endDate: '' },
          { id: 2, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', startDate: '2024-12-05', endDate: '' }
        ],
        prescriptions: [
          { id: 1, drugName: 'Warfarin', dosage: '5mg', doctorName: 'Dr. Sarah Jenkins', dateIssued: '2025-02-10', instructions: 'Take at the same time every evening. Monitor INR monthly.', status: 'Active' }
        ],
        testResults: [
          { id: 'TR-3910', name: 'PT / INR Coagulation Panel', date: '2025-02-10', createdAt: '2025-02-10 11:00', status: 'Ready', summary: 'INR: 2.3 (within therapeutic target range 2.0 - 3.0).' }
        ],
        vaccinations: [
          { id: 1, name: 'Pneumococcal (PCV13)', dateAdministered: '2024-10-12', nextDueDate: '' }
        ],
        vitals: [
          { id: 1, bpSystolic: 124, bpDiastolic: 80, heartRate: 76, temperature: 36.5, spo2: 98, recordedAt: '2025-02-10 10:30' }
        ],
        consultations: [
          { id: 1, date: '2025-02-10', doctorName: 'Dr. Sarah Jenkins', specialization: 'Cardiology', diagnosis: 'Anticoagulation Monitoring', notes: 'INR stable at 2.3. Avoid NSAIDs and aspirin due to bleeding risk.' }
        ]
      },
      {
        id: 10004,
        userId: 104,
        firstName: 'Elena',
        lastName: 'Rostova',
        email: 'elena.r@example.com',
        phone: '+91 99001 33445',
        dob: '1989-02-19',
        age: 36,
        gender: 'Female',
        bloodGroup: 'AB-',
        nfcCardId: 'NFC-3019-7741',
        emergencyContactName: 'Vikram Patel',
        emergencyContactNumber: '+91 99001 33446',
        address: '104 Jubilee Hills, Hyderabad, Telangana 500033',
        status: 'inactive',
        dateJoined: '2024-10-18',
        lastVisit: '2025-01-05',
        medicalHistory: 'Hypothyroidism (Levothyroxine maintenance).',
        allergies: [],
        medications: [
          { id: 1, name: 'Levothyroxine', dosage: '50mcg', frequency: 'Once daily', startDate: '2024-10-20', endDate: '' }
        ],
        prescriptions: [],
        testResults: [
          { id: 'TR-3820', name: 'Thyroid Function Test (TSH, T3, T4)', date: '2025-01-05', createdAt: '2025-01-05 09:00', status: 'Pending', summary: 'Awaiting lab verification.' }
        ],
        vaccinations: [],
        vitals: [
          { id: 1, bpSystolic: 112, bpDiastolic: 74, heartRate: 68, temperature: 36.6, spo2: 99, recordedAt: '2025-01-05 09:30' }
        ],
        consultations: []
      }
    ],
    doctors: [
      {
        id: 20001,
        userId: 201,
        firstName: 'Sarah',
        lastName: 'Jenkins',
        email: 'sarah.jenkins@nfchealth.org',
        phone: '+91 98200 11223',
        gender: 'Female',
        bloodGroup: 'O+',
        specialization: 'Cardiology',
        years: 12,
        qualifications: 'MBBS, MD (Internal Medicine), DM (Cardiology)',
        address: 'Apollo Heart Institute, Bengaluru',
        status: 'active',
        dateJoined: '2024-06-10'
      },
      {
        id: 20002,
        userId: 202,
        firstName: 'Rajesh',
        lastName: 'Kumar',
        email: 'rajesh.kumar@nfchealth.org',
        phone: '+91 98200 44556',
        gender: 'Male',
        bloodGroup: 'A+',
        specialization: 'General Surgery',
        years: 9,
        qualifications: 'MBBS, MS (General Surgery)',
        address: 'City Care Hospital, Mumbai',
        status: 'active',
        dateJoined: '2024-08-15'
      },
      {
        id: 20003,
        userId: 203,
        firstName: 'Anita',
        lastName: 'Desai',
        email: 'anita.desai@nfchealth.org',
        phone: '+91 98200 77889',
        gender: 'Female',
        bloodGroup: 'B+',
        specialization: 'Neurology',
        years: 7,
        qualifications: 'MBBS, MD, DM (Neurology)',
        address: 'NeuroCare Clinic, Pune',
        status: 'pending',
        dateJoined: '2025-02-01'
      }
    ],
    admins: [
      {
        id: 1,
        userId: 1,
        firstName: 'System',
        lastName: 'Administrator',
        email: 'admin@nfchealth.org',
        phone: '+91 90000 00001',
        gender: 'Other',
        bloodGroup: 'O+',
        address: 'NFC Health HQ, Bengaluru',
        status: 'active',
        dateJoined: '2024-01-01',
        lastLogin: '2025-02-22 09:15'
      }
    ],
    activities: [
      { type: 'alert', message: 'Emergency NFC access logged for John Doe (P10001)', timestamp: 'Feb 22, 2025 10:42' },
      { type: 'update', message: 'Dr. Sarah Jenkins updated prescription for Arjun Nair', timestamp: 'Feb 22, 2025 09:30' },
      { type: 'info', message: 'New doctor registration pending verification: Dr. Anita Desai', timestamp: 'Feb 21, 2025 16:15' },
      { type: 'update', message: 'Lab results uploaded for Priya Sharma (IgE Allergy Panel)', timestamp: 'Feb 20, 2025 14:20' }
    ]
  };

  const DDI_RULES = [
    { drugs: ['warfarin', 'aspirin'], severity: 'High', prob: 0.94, message: 'Concurrent use significantly increases risk of major gastrointestinal and intracranial bleeding.' },
    { drugs: ['warfarin', 'ibuprofen'], severity: 'High', prob: 0.91, message: 'NSAIDs displace warfarin and inhibit platelet aggregation, elevating hemorrhage risk.' },
    { drugs: ['lisinopril', 'ibuprofen'], severity: 'Moderate', prob: 0.78, message: 'NSAIDs may reduce the antihypertensive effect of ACE inhibitors and impair renal function.' },
    { drugs: ['amlodipine', 'simvastatin'], severity: 'Moderate', prob: 0.74, message: 'Amlodipine increases simvastatin exposure; limit simvastatin dose to 20mg daily.' },
    { drugs: ['metformin', 'ciprofloxacin'], severity: 'Moderate', prob: 0.71, message: 'Fluoroquinolones can alter blood glucose levels when co-administered with metformin.' },
    { drugs: ['amoxicillin', 'methotrexate'], severity: 'High', prob: 0.88, message: 'Penicillins reduce renal clearance of methotrexate, increasing risk of toxicity.' },
    { drugs: ['atorvastatin', 'clarithromycin'], severity: 'High', prob: 0.86, message: 'CYP3A4 inhibition increases statin concentration and risk of myopathy/rhabdomyolysis.' }
  ];

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const cloned = JSON.parse(JSON.stringify(DEFAULT_DATA));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cloned));
        return cloned;
      }
      return JSON.parse(raw);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Unable to persist demo state to localStorage', e);
    }
  }

  function resetData() {
    const cloned = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData(cloned);
    return cloned;
  }

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getPatient(id) {
    const data = loadData();
    const numId = parseInt(id, 10);
    return data.patients.find(p => p.id === numId) || data.patients[0];
  }

  function checkDrugInteractions(drugNames) {
    const normalized = drugNames.map(d => String(d || '').trim().toLowerCase()).filter(Boolean);
    const alerts = [];
    for (let i = 0; i < normalized.length; i++) {
      for (let j = i + 1; j < normalized.length; j++) {
        const a = normalized[i];
        const b = normalized[j];
        DDI_RULES.forEach(rule => {
          if ((a.includes(rule.drugs[0]) && b.includes(rule.drugs[1])) ||
              (a.includes(rule.drugs[1]) && b.includes(rule.drugs[0]))) {
            alerts.push({
              drug1: drugNames[i],
              drug2: drugNames[j],
              severity: rule.severity,
              prob: Math.round(rule.prob * 100),
              probability: rule.prob,
              message: rule.message
            });
          }
        });
      }
    }
    return alerts;
  }

  function formatPatientId(id) {
    return 'P' + String(id).padStart(5, '0');
  }

  function formatDoctorId(id) {
    return 'D' + String(id).padStart(5, '0');
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return 'N/A';
    const d = new Date(isoDate);
    if (isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
  }

  function initSidebarAndMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebarContainer = document.getElementById('sidebarContainer');
    const mobileOverlay = document.getElementById('mobileOverlay');

    if (mobileMenuToggle && sidebarContainer) {
      mobileMenuToggle.addEventListener('click', function () {
        sidebarContainer.classList.toggle('mobile-open');
        if (mobileOverlay) mobileOverlay.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
      });

      if (mobileOverlay) {
        mobileOverlay.addEventListener('click', function () {
          sidebarContainer.classList.remove('mobile-open');
          mobileOverlay.classList.remove('active');
          mobileMenuToggle.classList.remove('active');
        });
      }

      window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
          sidebarContainer.classList.remove('mobile-open');
          if (mobileOverlay) mobileOverlay.classList.remove('active');
          mobileMenuToggle.classList.remove('active');
        }
      });
    }

    // Highlight active nav link
    const currentFile = window.location.pathname.split('/').pop() || 'dashboard.html';
    document.querySelectorAll('.sidebar .nav-link').forEach(link => {
      const hrefFile = (link.getAttribute('href') || '').split('/').pop().split('?')[0];
      if (hrefFile === currentFile) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initSidebarAndMenu);

  window.SmartHealthDemo = {
    loadData,
    saveData,
    resetData,
    getQueryParam,
    getPatient,
    checkDrugInteractions,
    formatPatientId,
    formatDoctorId,
    formatDateDisplay
  };
})();
