import type {
  CapabilityItem,
  ExperienceItem,
  HighlightItem,
  PersonalStatementData,
  ProfileData,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Mobile',
];

export const RESUME_ASSET_URL =
  '/assets/aistudio/Prasadam_Sai_Harsha_Resume_89a7cf03.pdf';

export const PORTRAIT_ASSET_URL =
  '/assets/aistudio/WhatsApp_Image_2026-10-20_at_14.52.49_252e3685.jpeg';

export const DEFAULT_PROFILE: ProfileData = {
  name: 'Prasadam Sai Harshavardhan',
  role: 'B.Tech CSE Student · Java, Backend & Full-Stack Developer',
  specialties: 'Software Product Engineering',
  headline: 'Prasadam Sai Harshavardhan.',
  lead: 'Second-year B.Tech Computer Science and Engineering student specializing in Software Product Engineering through Kalvium, with a strong foundation in Java, DSA, Python, and full-stack web & mobile applications.',
  location: 'Kalasalingam University, Tamil Nadu',
  availability: 'Seeking a paid Software Engineering internship',
  email: 'saiharsha2512@gmail.com',
  githubUrl: 'https://github.com/saiharsha2512-tech',
  linkedinUrl: 'https://www.linkedin.com/in/sai-harsha-046051380/',
  twitterUrl: '',
  resumeUrl: RESUME_ASSET_URL,
  resumeLabel: 'Prasadam_Sai_Harshavardhan_Resume.pdf',
  portraitUrl: PORTRAIT_ASSET_URL,
  accent: 'cobalt',
  themeId: 'cobalt',
  backgroundStyle: 'aurora',
  stats: [
    { value: 'Java', label: 'Core programming & DSA focus' },
    { value: 'Full-Stack', label: 'React, Next.js, Node & MongoDB' },
    { value: '2025–29', label: 'Kalvium UG · Kalasalingam Univ.' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'mediverse',
    index: '01',
    title: 'MediVerse',
    subtitle:
      'A full-stack healthcare platform connecting patients and doctors with appointments, medicine ordering, AI health assistance, and digital healthcare services.',
    category: 'Full-Stack',
    year: '2026',
    client: 'Full-Stack Healthcare Platform',
    role: 'Full-Stack Developer',
    timeline: '2026 Build',
    outcome:
      'Centralizes consultations, appointments, medicine ordering, and AI guidance in one platform',
    stack: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'OpenAI API',
      'Recharts',
      'REST APIs',
    ],
    visualVariant: 'mediverse',
    featured: true,
    summary:
      'Built a centralized digital healthcare application designed for patients, doctors, pharmacies, and healthcare providers—unifying consultation booking, medicine ordering, and AI-assisted health guidance behind role-based JWT authentication.',
    problem:
      'Healthcare services are frequently fragmented across separate consultation, appointment, medicine ordering, and health-assistance tools, forcing patients and doctors to juggle multiple workflows.',
    solution:
      'Engineered one unified full-stack web platform combining separate patient and doctor dashboards, appointment management, medicine checkout, OpenAI API health assistance, Recharts views, and MongoDB-backed REST APIs.',
    highlights: [
      'Separate patient and doctor workflows protected by JWT authentication and role-based access control.',
      'Integrated appointment scheduling, medicine ordering, checkout workflow, and AI-assisted health guidance.',
      'Strengthened backend data modeling with MongoDB, Mongoose, structured REST APIs, and error handling.',
    ],
    specs: [
      {
        layer: 'Frontend',
        choice: 'React + Tailwind CSS + Recharts',
        detail:
          'Responsive patient and doctor interfaces with interactive data views and booking flows.',
      },
      {
        layer: 'Backend & API',
        choice: 'Node.js + Express.js + REST APIs',
        detail:
          'Modular routes handling appointments, medicine orders, consultations, and AI requests.',
      },
      {
        layer: 'Authentication',
        choice: 'JWT + Role-Based Access',
        detail:
          'Protected workflows separating patient, doctor, and healthcare provider actions.',
      },
      {
        layer: 'Database & AI',
        choice: 'MongoDB + Mongoose + OpenAI API',
        detail:
          'Document schemas for users, appointments, and orders paired with AI health assistance.',
      },
    ],
    codeSnippet: {
      filename: 'server/middleware/requireRole.js',
      language: 'js',
      code: `export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'Authentication required' });
    }
    const payload = verifyJwt(token);
    if (!allowedRoles.includes(payload.role)) {
      return res.status(403).json({ message: 'Insufficient role access' });
    }
    req.user = payload;
    next();
  };
}`,
    },
    liveUrl: 'https://github.com/saiharsha2512-tech/MediVerse1',
    repoUrl: 'https://github.com/saiharsha2512-tech/MediVerse1',
  },
  {
    id: 'itantra',
    index: '02',
    title: 'iTantra',
    subtitle:
      'An offline multilingual voice communication system designed for low-bandwidth environments, enabling voice alerts and distress messages across Indian languages.',
    category: 'Mobile',
    year: '2026',
    client: 'Smart India Hackathon 2026',
    role: 'Mobile Application Developer',
    timeline: 'SIH 2026',
    outcome:
      'Supports emergency responders, rural communities, and low-connectivity users with voice alerts',
    stack: [
      'Flutter',
      'Dart',
      'Android',
      'STT',
      'TTS',
      'Vosk',
      'Sherpa-ONNX',
      'Provider',
      'Git',
      'GitHub',
    ],
    visualVariant: 'itantra',
    summary:
      'Developing an offline-first Flutter mobile application for low-bitrate multilingual voice communication and distress messaging where conventional cellular or internet connectivity is unreliable.',
    problem:
      'Conventional communication platforms can fail in low-connectivity or emergency zones, making it difficult to relay urgent voice alerts across diverse Indian languages.',
    solution:
      'Architected an offline-first mobile workflow combining STT/TTS concepts, Vosk and Sherpa-ONNX speech processing ideas, low-bandwidth message design, and predictable Flutter state management with Provider.',
    highlights: [
      'Selected as a participating team for Smart India Hackathon 2026.',
      'Designed around multilingual voice alerts and distress messaging for rural, defense, and emergency use cases.',
      'Built hands-on experience in offline-first architecture, speech workflows, and Provider state management in Flutter.',
    ],
    specs: [
      {
        layer: 'Mobile App',
        choice: 'Flutter + Dart + Android',
        detail:
          'Cross-platform UI workflow focused on fast voice alerts and distress messaging.',
      },
      {
        layer: 'Speech Pipeline',
        choice: 'STT / TTS + Vosk & Sherpa-ONNX',
        detail:
          'Offline-first speech-to-text and text-to-speech design for multiple Indian languages.',
      },
      {
        layer: 'State Management',
        choice: 'Provider',
        detail:
          'Structured reactive state handling for recording, language selection, and alert status.',
      },
      {
        layer: 'Collaboration',
        choice: 'Git + GitHub',
        detail:
          'Team-based version control, iteration reviews, and hackathon delivery workflow.',
      },
    ],
    codeSnippet: {
      filename: 'lib/providers/voice_alert_provider.dart',
      language: 'dart',
      code: `class VoiceAlertProvider extends ChangeNotifier {
  String selectedLanguage = 'Telugu';
  bool isOfflineReady = true;
  bool isListening = false;

  void setLanguage(String language) {
    selectedLanguage = language;
    notifyListeners();
  }

  void toggleListening() {
    isListening = !isListening;
    notifyListeners();
  }
}`,
    },
    liveUrl: 'https://github.com/saiharsha2512-tech/iTantra',
    repoUrl: 'https://github.com/saiharsha2512-tech/iTantra',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01',
    title: 'Languages',
    summary:
      'Strong academic and project-based foundation in object-oriented programming, problem solving, and web fundamentals.',
    deliverables: [
      'Java — Advanced (DSA, OOP, problem solving)',
      'Python — Intermediate',
      'JavaScript — Basic · HTML · CSS · Dart',
    ],
    technologies: ['Java', 'Python', 'JavaScript', 'HTML', 'CSS', 'Dart'],
  },
  {
    index: '02',
    title: 'Frontend & Mobile',
    summary:
      'Building responsive web interfaces and offline-first mobile applications with modern component architectures.',
    deliverables: [
      'Responsive React.js & Next.js web applications',
      'Utility-first UI styling with Tailwind CSS',
      'Flutter & Dart Android app workflows with Provider',
    ],
    technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'Flutter', 'Dart'],
  },
  {
    index: '03',
    title: 'Backend & APIs',
    summary:
      'Designing RESTful services, authentication layers, and role-based workflows powering real-world web products.',
    deliverables: [
      'REST API development with Node.js & Express.js',
      'JWT authentication & role-based access control',
      'API integration, validation & structured error handling',
    ],
    technologies: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'Firebase'],
  },
  {
    index: '04',
    title: 'Databases',
    summary:
      'Hands-on data modeling across both document and relational database engines for full-stack applications.',
    deliverables: [
      'Document modeling with MongoDB & Mongoose',
      'Relational schemas in PostgreSQL & MySQL',
      'Cloud-backed data workflows with Firebase',
    ],
    technologies: ['MongoDB', 'Mongoose', 'PostgreSQL', 'MySQL', 'Firebase'],
  },
  {
    index: '05',
    title: 'Tools & Platforms',
    summary:
      'Everyday developer workflow for testing APIs, managing branches, and shipping cleanly across desktop and mobile.',
    deliverables: [
      'Version control & collaboration with Git & GitHub',
      'Endpoint testing and debugging with Postman',
      'Development across VS Code, Windows & Android',
    ],
    technologies: ['VS Code', 'Postman', 'Git', 'GitHub', 'Windows', 'Android'],
  },
  {
    index: '06',
    title: 'Engineering Focus',
    summary:
      'Consistent engagement in Kalvium coding practice, technical feedback cycles, and team-based product engineering.',
    deliverables: [
      'Data Structures & Algorithms (DSA), OOP & DBMS',
      'Debugging, code reviews & iterative improvement',
      'Collaborative team-based software building',
    ],
    technologies: ['DSA', 'OOP', 'DBMS', 'Debugging', 'API Integration'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kalvium-cse',
    period: '2025 — 2029',
    company: 'Kalasalingam University, Tamil Nadu',
    role: "Kalvium's UG Program in CSE (Software Product Engineering)",
    location: 'B.Tech Enrollment · 2nd Year',
    summary:
      'Pursuing a Bachelor of Technology in Computer Science and Engineering specializing in Software Product Engineering through Kalvium—combining academic fundamentals with hands-on product building.',
    outcomes: [
      'Consistent engagement in Kalvium coding practice, technical feedback, and project-based learning.',
      'Core coursework and practice in Java, DSA, OOP, DBMS, Python, and full-stack web engineering.',
    ],
  },
  {
    id: 'product-building',
    period: 'Ongoing',
    company: 'Projects & Collaborative Development',
    role: 'Full-Stack & Mobile Application Builder',
    location: 'Git & GitHub',
    summary:
      'Shipping full-stack and mobile projects including MediVerse and iTantra while sharpening API integration, authentication, database modeling, and team collaboration.',
    outcomes: [
      'Implemented JWT authentication, role-based access, and MongoDB modeling in MediVerse.',
      'Experienced in Git/GitHub workflows, project reviews, debugging, and collaborative problem solving.',
    ],
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'h-build',
    tag: 'Technical Development',
    title: 'MediVerse & iTantra',
    summary:
      'Built practical full-stack and mobile applications spanning React, Node.js, Express.js, MongoDB, Flutter, REST APIs, and JWT authentication.',
    meta: 'Full-Stack Web · Mobile Apps',
  },
  {
    id: 'h-team',
    tag: 'Problem Solving & Teamwork',
    title: 'DSA, OOP & Collaborative Craft',
    summary:
      'Actively practices Java, DSA, OOP, and DBMS alongside Git/GitHub workflows, peer project reviews, technical feedback, and team-based debugging.',
    meta: 'Java · DSA · Git & GitHub',
  },
];

export const PERSONAL_STATEMENT: PersonalStatementData = {
  paragraphs: [
    'A second-year B.Tech Computer Science and Engineering student specializing in Software Product Engineering through Kalvium, with a strong foundation in Java, Data Structures & Algorithms, Python, and full-stack web development. Hands-on experience building and deploying practical applications using React, Next.js, Node.js, Express.js, MongoDB, REST APIs, and related tools.',
    "Has demonstrated consistent engagement in Kalvium's coding practice, project-based learning, collaborative development, technical feedback, debugging, and real-world software product building.",
    'Actively seeking a paid software engineering internship to contribute to real production work, strengthen Java/backend/full-stack engineering skills, and learn professional software development practices in a team environment.',
  ],
  focusAreas: [
    'Paid Software Engineering Internship',
    'Java & Backend Development',
    'Full-Stack Web Applications',
    'Offline-First Mobile Apps',
  ],
  resumeUpdated: '2-page PDF · Attached resume',
};

export const MARQUEE_ITEMS = [
  'Software Product Engineering',
  'Java & DSA',
  'Full-Stack Development',
  'React & Next.js',
  'Node.js & Express.js',
  'MongoDB & PostgreSQL',
  'Flutter & Dart',
  'SIH 2026 · iTantra',
];
