/* ==========================================================================
   Mock Dataset for Pure Static UI/UX Showcase (GitHub Pages Ready)
   ========================================================================== */

window.CAREER_DATA = {
  users: {
    student: {
      name: 'Aarav Sharma',
      username: 'aarav_s21',
      email: 'aarav.sharma@university.edu',
      phone: '+91 9876543210',
      dob: '2003-05-14',
      city: 'Bengaluru',
      state: 'Karnataka',
      country: 'India',
      institution: 'National Institute of Technology',
      degree: 'Bachelor of Technology (BTech)',
      field: 'Computer Science & Engineering',
      yearOfStudy: 'Final Year (4th Year)',
      marks: '88.4%',
      graduation: '2026-05-30',
      certifications: 'AWS Cloud Practitioner, Python Data Science',
      skills: ['Python', 'SQL', 'Machine Learning', 'HTML/CSS', 'Git', 'Data Analysis', 'Communication']
    },
    counselor: {
      name: 'Dr. Elena Vance',
      username: 'elena_counselor',
      email: 'elena.vance@careerguide.ai',
      specialization: 'AI/ML & Software Engineering Careers',
      phone: '+1 415 555 0192'
    },
    company: {
      name: 'NovaTech Labs',
      username: 'novatech_hr',
      email: 'talent@novatechlabs.io',
      location: 'Bengaluru / Remote',
      role: 'Company'
    },
    admin: {
      name: 'System Admin',
      username: 'admin_portal',
      email: 'admin@careerguide.ai'
    }
  },

  careers: [
    {
      id: 'ds',
      title: 'Data Scientist',
      demandScore: 95,
      demandLabel: 'High',
      salary: '$110,000 - $145,000',
      keywords: ['python', 'sql', 'machine learning', 'statistics', 'pandas', 'data analysis', 'scikit-learn', 'deep learning', 'tableau'],
      technicalHave: ['Python', 'SQL', 'Machine Learning', 'Data Analysis'],
      technicalMissing: ['Deep Learning (PyTorch)', 'Apache Spark', 'MLOps / Docker', 'A/B Testing'],
      softHave: ['Communication', 'Problem Solving'],
      softMissing: ['Executive Storytelling', 'Stakeholder Alignment'],
      courses: [
        { title: 'Deep Learning Specialization', provider: 'Coursera', duration: '8 Weeks', level: 'Intermediate' },
        { title: 'MLOps & Model Deployment with Docker', provider: 'Udemy', duration: '5 Weeks', level: 'Advanced' }
      ],
      roadmap: [
        { step: 1, title: 'Statistics, Python & SQL Mastery', duration: 2, actions: ['Review probability distributions & hypothesis testing', 'Solve 50+ analytical SQL queries', 'Build 2 exploratory data analysis notebooks'] },
        { step: 2, title: 'Machine Learning & Deep Learning', duration: 3, actions: ['Implement regression, tree ensembles & clustering in scikit-learn', 'Train neural networks using PyTorch', 'Participate in 1 Kaggle tabular competition'] },
        { step: 3, title: 'Production MLOps & Portfolio', duration: 2, actions: ['Containerize a model API with FastAPI & Docker', 'Deploy a live interactive prediction dashboard', 'Practice technical case-study interviews'] }
      ]
    },
    {
      id: 'mle',
      title: 'AI / Machine Learning Engineer',
      demandScore: 97,
      demandLabel: 'High',
      salary: '$125,000 - $165,000',
      keywords: ['python', 'machine learning', 'deep learning', 'nlp', 'transformers', 'pytorch', 'docker', 'fastapi', 'git'],
      technicalHave: ['Python', 'Machine Learning', 'Git'],
      technicalMissing: ['PyTorch / Transformers', 'Kubernetes', 'Vector Databases', 'CI/CD for ML'],
      softHave: ['Communication', 'Analytical Thinking'],
      softMissing: ['System Design Articulation', 'Cross-Team Architecture'],
      courses: [
        { title: 'NLP with Sentence Transformers & LLMs', provider: 'DeepLearning.AI', duration: '6 Weeks', level: 'Intermediate' },
        { title: 'Production ML Systems Engineering', provider: 'Coursera', duration: '6 Weeks', level: 'Advanced' }
      ],
      roadmap: [
        { step: 1, title: 'Core Software & ML Engineering', duration: 2, actions: ['Master clean Python, OOP, and unit testing', 'Understand embeddings & cosine similarity retrieval', 'Version models and datasets with Git & DVC'] },
        { step: 2, title: 'Deep Learning & NLP Systems', duration: 3, actions: ['Fine-tune transformer models with Hugging Face', 'Build a semantic search engine with vector embeddings', 'Optimize inference latency & batching'] },
        { step: 3, title: 'Scalable Deployment & Cloud', duration: 2, actions: ['Serve models via FastAPI + Docker containers', 'Set up automated evaluation & drift monitoring', 'Publish 2 end-to-end AI system repos on GitHub'] }
      ]
    },
    {
      id: 'fsd',
      title: 'Full Stack Software Engineer',
      demandScore: 91,
      demandLabel: 'High',
      salary: '$95,000 - $135,000',
      keywords: ['html', 'css', 'javascript', 'react', 'python', 'django', 'sql', 'git', 'api', 'node'],
      technicalHave: ['HTML/CSS', 'Python', 'SQL', 'Git'],
      technicalMissing: ['React / TypeScript', 'REST & GraphQL APIs', 'Cloud CI/CD', 'Redis Caching'],
      softHave: ['Communication', 'Teamwork'],
      softMissing: ['Agile Sprint Estimation', 'Code Review Leadership'],
      courses: [
        { title: 'Modern React & TypeScript Architecture', provider: 'Frontend Masters', duration: '6 Weeks', level: 'Intermediate' },
        { title: 'Scalable Backend APIs with Django & Postgres', provider: 'Udemy', duration: '5 Weeks', level: 'Intermediate' }
      ],
      roadmap: [
        { step: 1, title: 'Frontend Engineering Foundations', duration: 2, actions: ['Build responsive accessible UIs with modern CSS', 'Master JavaScript ES6+, async/await, and DOM APIs', 'Create a component-driven app in React'] },
        { step: 2, title: 'Backend, Databases & Auth', duration: 2, actions: ['Design normalized PostgreSQL schemas', 'Build RESTful APIs with authentication & role permissions', 'Write integration tests for critical endpoints'] },
        { step: 3, title: 'Cloud Deployment & System Design', duration: 2, actions: ['Deploy full-stack app with CI/CD pipelines', 'Implement caching, rate limiting & logging', 'Complete mock system-design interviews'] }
      ]
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps Architect',
      demandScore: 88,
      demandLabel: 'Medium',
      salary: '$115,000 - $150,000',
      keywords: ['aws', 'cloud', 'docker', 'kubernetes', 'terraform', 'linux', 'git', 'ci/cd', 'python'],
      technicalHave: ['Git', 'Python'],
      technicalMissing: ['Terraform / IaC', 'Kubernetes', 'AWS Networking', 'Prometheus & Grafana'],
      softHave: ['Communication'],
      softMissing: ['Incident Command', 'Cost Optimization Negotiation'],
      courses: [
        { title: 'AWS Solutions Architect Associate Prep', provider: 'A Cloud Guru', duration: '7 Weeks', level: 'Intermediate' },
        { title: 'Kubernetes & Terraform Hands-On Lab', provider: 'KodeKloud', duration: '6 Weeks', level: 'Advanced' }
      ],
      roadmap: [
        { step: 1, title: 'Linux, Networking & Containers', duration: 2, actions: ['Master Linux shell, DNS, VPCs & TLS basics', 'Containerize multi-service apps with Docker Compose'] },
        { step: 2, title: 'Infrastructure as Code & Orchestration', duration: 3, actions: ['Provision cloud infra with Terraform', 'Deploy workloads on managed Kubernetes'] },
        { step: 3, title: 'Observability & Security', duration: 2, actions: ['Configure automated CI/CD & zero-downtime rollouts', 'Set up metrics, alerts & IAM least-privilege audits'] }
      ]
    }
  ],

  jobs: [
    {
      id: 1,
      title: 'Junior Machine Learning Engineer',
      company: 'NovaTech Labs',
      career: 'AI / Machine Learning Engineer',
      location: 'Bengaluru (Hybrid)',
      salary: '$85,000 - $105,000',
      demand: 'High',
      postedAt: 'Dec 02, 2026',
      description: 'Build and evaluate NLP embedding pipelines, optimize semantic search endpoints, and collaborate with product teams to ship AI-powered features.',
      requirements: ['Python', 'PyTorch', 'NLP / Embeddings', 'SQL', 'Git'],
      reason: 'Matches 86% of your Python, SQL, and ML profile'
    },
    {
      id: 2,
      title: 'Associate Data Scientist',
      company: 'FinSight Analytics',
      career: 'Data Scientist',
      location: 'Remote',
      salary: '$80,000 - $100,000',
      demand: 'High',
      postedAt: 'Dec 04, 2026',
      description: 'Analyze behavioral datasets, build predictive churn models, and present actionable insights to executive stakeholders.',
      requirements: ['Python', 'SQL', 'Data Analysis', 'Scikit-Learn', 'Communication'],
      reason: 'Strong alignment with your Data Analysis & Python certifications'
    },
    {
      id: 3,
      title: 'Full Stack Developer Intern',
      company: 'CloudWave Systems',
      career: 'Full Stack Software Engineer',
      location: 'Hyderabad / Remote',
      salary: '$45,000 - $60,000',
      demand: 'High',
      postedAt: 'Dec 01, 2026',
      description: 'Develop responsive web portals, build REST APIs, and work alongside senior engineers in agile two-week sprints.',
      requirements: ['HTML/CSS', 'JavaScript', 'Python', 'SQL', 'Git'],
      reason: 'Great entry-level match for your engineering fundamentals'
    },
    {
      id: 4,
      title: 'Cloud Operations Associate',
      company: 'Aether Infrastructure',
      career: 'Cloud & DevOps Architect',
      location: 'Pune',
      salary: '$72,000 - $90,000',
      demand: 'Medium',
      postedAt: 'Nov 28, 2026',
      description: 'Monitor production cloud clusters, automate deployment workflows, and support reliability engineering initiatives.',
      requirements: ['AWS', 'Linux', 'Docker', 'Python', 'CI/CD'],
      reason: 'Leverages your AWS Cloud Practitioner certification'
    }
  ],

  sessions: [
    {
      id: 1,
      type: 'Career Strategy Review',
      student: 'Aarav Sharma',
      studentUser: 'aarav_s21',
      counselor: 'Dr. Elena Vance',
      date: '12 Dec 2026',
      time: '04:00 PM',
      topic: 'Transitioning from Academic ML Projects to Production AI Roles',
      notes: 'Review GitHub portfolio and refine Docker/FastAPI deployment plan.',
      link: 'https://meet.google.com/demo-session-101'
    },
    {
      id: 2,
      type: 'Mock Technical Interview',
      student: 'Priya Nair',
      studentUser: 'priya_n99',
      counselor: 'Dr. Elena Vance',
      date: '14 Dec 2026',
      time: '11:30 AM',
      topic: 'SQL Window Functions & Data Modeling Case Study',
      notes: 'Focus on query optimization and clear verbal walkthroughs.',
      link: 'https://meet.google.com/demo-session-102'
    }
  ],

  webinars: [
    {
      id: 1,
      title: 'Breaking into AI Engineering in 2027',
      host: 'Dr. Elena Vance',
      date: '15 Dec 2026',
      time: '06:00 PM',
      duration: 60,
      maxParticipants: 150,
      enrolled: 112,
      description: 'Live teardown of winning AI engineering portfolios, SBERT retrieval projects, and what hiring managers look for.',
      link: 'https://meet.google.com/webinar-ai-2027'
    },
    {
      id: 2,
      title: 'Data Science vs ML Engineering: Choosing Your Track',
      host: 'Marcus Sterling',
      date: '19 Dec 2026',
      time: '05:00 PM',
      duration: 45,
      maxParticipants: 120,
      enrolled: 84,
      description: 'Compare day-to-day workflows, interview loops, compensation benchmarks, and skill roadmaps across both tracks.',
      link: 'https://meet.google.com/webinar-ds-mle'
    },
    {
      id: 3,
      title: 'Resume & LinkedIn Clinic for Final-Year Graduates',
      host: 'Dr. Elena Vance',
      date: '22 Dec 2026',
      time: '04:30 PM',
      duration: 50,
      maxParticipants: 100,
      enrolled: 69,
      description: 'ATS optimization, quantifying project impact, and cold-outreach templates for internships and entry-level roles.',
      link: 'https://meet.google.com/webinar-resume-clinic'
    }
  ],

  studentsList: [
    { id: 104, name: 'Aarav Sharma', username: 'aarav_s21', email: 'aarav.sharma@university.edu', phone: '+91 9876543210', dob: '2003-05-14', field: 'Computer Science & Engineering', graduation: '2026', marks: '88.4%', skills: 'Python, SQL, Machine Learning, Git' },
    { id: 103, name: 'Priya Nair', username: 'priya_n99', email: 'priya.nair@university.edu', phone: '+91 9812345678', dob: '2004-01-22', field: 'Data Science & Analytics', graduation: '2026', marks: '91.2%', skills: 'Python, Tableau, Statistics, SQL' },
    { id: 102, name: 'Rohan Verma', username: 'rohan_v07', email: 'rohan.verma@university.edu', phone: '+91 9765432109', dob: '2003-09-08', field: 'Information Technology', graduation: '2026', marks: '84.0%', skills: 'JavaScript, React, Node.js, HTML/CSS' },
    { id: 101, name: 'Sneha Kulkarni', username: 'sneha_k12', email: 'sneha.k@university.edu', phone: '+91 9900112233', dob: '2003-11-30', field: 'Cloud Computing', graduation: '2027', marks: '86.5%', skills: 'AWS, Linux, Docker, Python' }
  ],

  counselorsList: [
    { id: 1, name: 'Dr. Elena Vance', username: 'elena_counselor', email: 'elena.vance@careerguide.ai', specialization: 'AI/ML & Software Engineering', phone: '+1 415 555 0192' },
    { id: 2, name: 'Marcus Sterling', username: 'm_sterling', email: 'marcus.s@careerguide.ai', specialization: 'Data Science & Analytics', phone: '+1 415 555 0148' },
    { id: 3, name: 'Ananya Deshmukh', username: 'ananya_d', email: 'ananya.d@careerguide.ai', specialization: 'Cloud & Product Management', phone: '+91 9820112233' }
  ],

  companiesList: [
    { id: 1, name: 'NovaTech Labs', username: 'novatech_hr', email: 'talent@novatechlabs.io', phone: '+91 8041234567', openJobs: 2 },
    { id: 2, name: 'FinSight Analytics', username: 'finsight_jobs', email: 'careers@finsight.co', phone: '+1 212 555 0177', openJobs: 1 },
    { id: 3, name: 'CloudWave Systems', username: 'cloudwave_rec', email: 'hr@cloudwave.dev', phone: '+91 4023456789', openJobs: 1 }
  ],

  applicantsList: [
    { id: 104, name: 'Aarav Sharma', username: 'aarav_s21', email: 'aarav.sharma@university.edu', jobTitle: 'Junior Machine Learning Engineer', degree: 'BTech CSE', marks: '88.4%', skills: ['Python', 'SQL', 'Machine Learning', 'Git'], appliedAt: 'Dec 05, 2026' },
    { id: 103, name: 'Priya Nair', username: 'priya_n99', email: 'priya.nair@university.edu', jobTitle: 'Junior Machine Learning Engineer', degree: 'BSc Data Science', marks: '91.2%', skills: ['Python', 'Statistics', 'SQL', 'Tableau'], appliedAt: 'Dec 06, 2026' },
    { id: 102, name: 'Rohan Verma', username: 'rohan_v07', email: 'rohan.verma@university.edu', jobTitle: 'Full Stack Developer Intern', degree: 'BTech IT', marks: '84.0%', skills: ['JavaScript', 'React', 'Node.js', 'CSS'], appliedAt: 'Dec 04, 2026' }
  ],

  progressMilestones: [
    { id: 'm1', title: 'Complete Student Profile & Skill Inventory', category: 'Onboarding', done: true },
    { id: 'm2', title: 'Run AI Career Recommendation Engine', category: 'AI Guidance', done: true },
    { id: 'm3', title: 'Finish Deep Learning Specialization (Module 1–3)', category: 'Upskilling', done: false },
    { id: 'm4', title: 'Book 1-on-1 Counselor Portfolio Review', category: 'Mentorship', done: true },
    { id: 'm5', title: 'Apply to at least 3 Matched Roles', category: 'Placements', done: false }
  ],

  enrollmentTrends: {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    values: [140, 215, 290, 360, 445, 530]
  }
};
