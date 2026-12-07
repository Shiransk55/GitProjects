/**
 * Road Surveillance System — Static Demo Dataset
 * Mirrors the Django models (Incident, Vehicle, VehicleDetection, SearchLog)
 * using real sample records & snapshots captured by the system.
 */
window.SURVEILLANCE_SEED = {
    incidents: [
        {
            id: 58,
            incident_type: 'accident',
            location: 'Main Camera Feed',
            timestamp: 'Mar 05, 2026 07:28:13',
            detected_at: 'Mar 05, 2026 07:28',
            status: 'new',
            resolved: false,
            snapshot: 'assets/img/incidents/incident_accident_1.jpg',
            vehicles: [
                {
                    license_plate: '845ZDS',
                    detection_confidence: 0.90,
                    total_ocr_scans: 5,
                    route: [
                        {
                            camera: { name: 'cam2', location: 'Highway Exit 42' },
                            timestamp: '2026-03-05 07:26:21',
                            matched_text: '1845ZDS',
                            snapshot: 'assets/img/detections/cam2_accident.jpg'
                        },
                        {
                            camera: { name: 'cam1', location: 'Main Street Intersection' },
                            timestamp: '2026-03-05 07:27:18',
                            matched_text: '1845ZDS',
                            snapshot: 'assets/img/detections/cam1_accident.jpg'
                        }
                    ]
                }
            ]
        },
        {
            id: 57,
            incident_type: 'fight',
            location: 'Main Camera Feed',
            timestamp: 'Mar 05, 2026 07:25:11',
            detected_at: 'Mar 05, 2026 07:25',
            status: 'new',
            resolved: false,
            snapshot: 'assets/img/incidents/incident_fight_1.jpg',
            vehicles: []
        },
        {
            id: 56,
            incident_type: 'accident',
            location: 'Main Camera Feed',
            timestamp: 'Mar 05, 2026 06:44:03',
            detected_at: 'Mar 05, 2026 06:44',
            status: 'new',
            resolved: false,
            snapshot: 'assets/img/incidents/incident_accident_2.jpg',
            vehicles: [
                {
                    license_plate: '845ZDS',
                    detection_confidence: 0.90,
                    total_ocr_scans: 4,
                    route: [
                        {
                            camera: { name: 'cam2', location: 'Highway Exit 42' },
                            timestamp: '2026-03-05 06:42:19',
                            matched_text: '1845ZDS',
                            snapshot: 'assets/img/detections/cam2_accident.jpg'
                        },
                        {
                            camera: { name: 'cam1', location: 'Main Street Intersection' },
                            timestamp: '2026-03-05 06:43:12',
                            matched_text: '1845ZDS',
                            snapshot: 'assets/img/detections/cam1_accident.jpg'
                        }
                    ]
                }
            ]
        },
        {
            id: 55,
            incident_type: 'fight',
            location: 'Main Camera Feed',
            timestamp: 'Mar 05, 2026 06:41:14',
            detected_at: 'Mar 05, 2026 06:41',
            status: 'completed',
            resolved: true,
            snapshot: 'assets/img/incidents/incident_fight_2.jpg',
            vehicles: []
        }
    ],

    // Vehicle plate index used by the Vehicle Tracking & Route Map flow
    trackedPlates: {
        'X985VD': [
            {
                license_plate: 'X985VD',
                incident_id: null,
                detections: [
                    {
                        camera: { name: 'cam1', location: 'Main Street Intersection' },
                        timestamp: '08:10:40',
                        matched_text: 'X985VD',
                        date: 'Feb 25, 2026',
                        snapshot: 'assets/img/detections/cam1_x985vd.jpg'
                    },
                    {
                        camera: { name: 'cam2', location: 'Highway Exit 42' },
                        timestamp: '08:14:22',
                        matched_text: 'X985VD',
                        date: 'Feb 25, 2026',
                        snapshot: 'assets/img/detections/cam2_x985vd.jpg'
                    },
                    {
                        camera: { name: 'cam3', location: 'Downtown Plaza' },
                        timestamp: '07:29:49',
                        matched_text: 'X985VD',
                        date: 'Mar 05, 2026',
                        snapshot: 'assets/img/detections/cam3_x985vd.jpg'
                    }
                ]
            }
        ],
        '845ZDS': [
            {
                license_plate: '845ZDS',
                incident_id: 58,
                incident_type: 'Vehicle Accident',
                detections: [
                    {
                        camera: { name: 'cam2', location: 'Highway Exit 42' },
                        timestamp: '07:26:21',
                        matched_text: '1845ZDS',
                        date: 'Mar 05, 2026',
                        snapshot: 'assets/img/detections/cam2_accident.jpg'
                    },
                    {
                        camera: { name: 'cam1', location: 'Main Street Intersection' },
                        timestamp: '07:27:18',
                        matched_text: '1845ZDS',
                        date: 'Mar 05, 2026',
                        snapshot: 'assets/img/detections/cam1_accident.jpg'
                    }
                ]
            }
        ],
        'JV316S': [
            {
                license_plate: 'JV316S',
                incident_id: null,
                detections: [
                    {
                        camera: { name: 'cam3', location: 'Downtown Plaza' },
                        timestamp: '07:57:33',
                        matched_text: 'JV3165',
                        date: 'Feb 25, 2026',
                        snapshot: 'assets/img/detections/cam3_jv316s.jpg'
                    }
                ]
            }
        ],
        'P254NB': [
            {
                license_plate: 'P254NB',
                incident_id: null,
                detections: [
                    {
                        camera: { name: 'cam2', location: 'Highway Exit 42' },
                        timestamp: '07:50:10',
                        matched_text: 'P254NB',
                        date: 'Feb 13, 2026',
                        snapshot: 'assets/img/detections/cam2_p254nb.jpg'
                    }
                ]
            }
        ]
    },

    recentSearches: [
        { id: 35, license_plate: 'X985VD', searched_at: 'Mar 05, 2026 07:28' },
        { id: 34, license_plate: '845ZDS', searched_at: 'Mar 05, 2026 07:12' },
        { id: 33, license_plate: 'JV316S', searched_at: 'Mar 05, 2026 06:44' },
        { id: 27, license_plate: 'P254NB', searched_at: 'Feb 13, 2026 07:49' }
    ]
};
