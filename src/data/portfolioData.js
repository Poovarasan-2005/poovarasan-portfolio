export const PROFILE = {
  name: 'Poovarasan S',
  shortMark: 'PS',
  headline: 'B.E. Computer Science & Engineering Student',
  tagline: 'Aspiring Software Engineer · AI & Full-Stack Enthusiast',
  location: 'Salem, Tamil Nadu, India',
  introduction:
    'A Computer Science Engineering student interested in Artificial Intelligence and Software Development, passionate about building practical applications and continuously improving technical and problem-solving skills.',
  careerGoal:
    'To become a skilled software engineer and build a career in a top MNC with international opportunities.',
  interests: [
    'Artificial Intelligence',
    'Software Development',
    'Full-Stack Development',
    'Problem Solving',
  ],
  education: {
    degree: 'B.E. Computer Science and Engineering',
    college: 'Sona College of Technology, Salem',
    graduationYear: '2027',
    period: '2023 – 2027',
    cgpa: '7.17',
    status: 'Undergraduate · Class of 2027',
    history: [
      {
        id: 'be-cse',
        level: 'B.E. Computer Science and Engineering',
        institution: 'Sona College of Technology, Salem',
        year: '2023 – 2027',
        scoreLabel: 'CGPA',
        scoreValue: '7.17',
      },
      {
        id: 'hsc',
        level: 'Higher Secondary Certificate (HSC)',
        institution: 'Govt. Boys Hr. Sec. School',
        year: '2023',
        scoreLabel: 'Percentage',
        scoreValue: '85%',
      },
      {
        id: 'sslc',
        level: 'Secondary School Leaving Certificate (SSLC)',
        institution: 'Govt. Boys Hr. Sec. School',
        year: '2021',
        scoreLabel: 'Percentage',
        scoreValue: '100%',
      },
    ],
  },
  achievements: [
    'Participant in Aptithon, Spark, Threads, and technical symposiums.',
  ],
  links: {
    github: 'https://github.com/Poovarasan-2005',
    linkedin: 'https://www.linkedin.com/in/poovarasan-s-52366830a/',
    emailPlaceholder: 'poovarasanselvaraj2789@gmail.com',
    phone: '+91 90806 67045',
    isEmailConfigured: true,
  },
  resume: {
    filePath: '/resume/Poovarasan_S_Resume.pdf',
    fileName: 'Poovarasan_S_Resume.pdf',
    isConfigured: true,
  },
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'Code2',
    description: 'Core languages used for application logic, data querying, and problem solving.',
    skills: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'web',
    title: 'Web Development',
    iconName: 'Globe',
    description: 'Building responsive, component-driven interfaces and backend REST APIs.',
    skills: ['HTML', 'CSS', 'React', 'Vite', 'Django', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    iconName: 'Database',
    description: 'Relational and document-oriented storage systems for structured and flexible data.',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    title: 'Tools',
    iconName: 'Wrench',
    description: 'Version control, testing automation, deployment, and development tooling.',
    skills: ['Git', 'GitHub', 'VS Code', 'Selenium', 'Vercel'],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    iconName: 'Cpu',
    description: 'Foundational academic subjects supporting scalable software engineering.',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'campusfind-ai',
    title: 'AI-Based Smart Campus Lost & Found System',
    subtitle: 'CampusFind AI',
    badge: 'Full-Stack + AI Matching',
    description:
      'A smart campus platform designed to simplify lost and found item reporting, verification, communication, and recovery across university zones.',
    features: [
      'Separate lost-item and found-item reporting workflows with optional image uploads.',
      'User authentication and role-based access views (Student, Security Desk, Campus Admin).',
      'Ownership verification prompts, claim review, and digital QR pickup pass recovery.',
      'Live activity feed and match notification workflow for timely item recovery.',
      'AI-based duplicate detection and multi-modal item matching (NLP similarity + visual dHash/color histograms).',
      'Admin management dashboard with campus zone hotspot analytics.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'Vite',
      'SQLite',
      'scikit-learn',
      'RapidFuzz',
      'Pillow',
      'NumPy',
      'Lucide Icons',
    ],
    githubUrl:
      'https://github.com/Poovarasan-2005/AI-BASED-SMART-LOST-AND-FOUND-SYSTEM-FOR-COLLEGE-CAMPUS',
    previewImage: '/assets/projects/campusfind-preview.svg',
    previewAlt: 'Architecture and UI schematic preview for AI-Based Smart Campus Lost & Found System',
    screenshotPlaceholderNote:
      'Architecture preview shown — replace with an app screenshot at public/assets/projects/campusfind-screenshot.png',
  },
  {
    id: 'guardagent-ai',
    title: 'GuardAgent AI – Smart Security & Threat Detection',
    subtitle: 'LLM Agent Security & Guardrail Platform',
    badge: 'AI Security + Guardrails',
    description:
      'An AI-oriented smart security and threat detection prototype designed to identify potential security threats and support intelligent monitoring workflows.',
    features: [
      '4-stage guardrail inspection pipeline for prompt injection, jailbreak patterns, and delimiter spoofing.',
      'Automated PII and secret detection with real-time redaction before and after agent execution.',
      'Policy and RBAC verification engine producing verifiable GuardCode reasoning traces.',
      'Interactive Protected Agent Sandbox and automated Red-Team Attack Lab for threat testing.',
      'Searchable security audit logs and Policy Studio for configuring guardrail rules.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'React',
      'Vite',
      'SQLite',
      'Pydantic',
      'Pytest',
      'Lucide Icons',
    ],
    githubUrl:
      'https://github.com/Poovarasan-2005/GuardAgent-AI-Smart-Security-Threat-Detection',
    previewImage: '/assets/projects/guardagent-preview.svg',
    previewAlt: 'Architecture and pipeline schematic preview for GuardAgent AI Smart Security & Threat Detection',
    screenshotPlaceholderNote:
      'Architecture preview shown — replace with an app screenshot at public/assets/projects/guardagent-screenshot.png',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'jpmorgan-se',
    title: 'Software Engineering Job Simulation',
    organization: 'JPMorgan Chase & Co.',
    category: 'Industry Simulation',
    imagePath: null, // Editable placeholder: '/assets/certificates/jpmorgan.png'
  },
  {
    id: 'ibm-data-python',
    title: 'Data Analysis Using Python',
    organization: 'IBM',
    category: 'Technical Certification',
    imagePath: null,
  },
  {
    id: 'deloitte-analytics',
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte',
    category: 'Industry Simulation',
    imagePath: null,
  },
  {
    id: 'tata-genai',
    title: 'GenAI-Powered Data Analytics Job Simulation',
    organization: 'Tata',
    category: 'Industry Simulation',
    imagePath: null,
  },
  {
    id: 'infosys-springboard-java',
    title: 'Java Programming',
    organization: 'Infosys Springboard',
    category: 'Technical Certification',
    imagePath: null,
  },
  {
    id: 'infosys-virtual-internship',
    title: 'Java Technology Stack',
    organization: 'Infosys Virtual Internship',
    category: 'Virtual Internship',
    imagePath: null,
  },
  {
    id: 'python-foundation',
    title: 'Python Foundation',
    organization: 'Foundation Program',
    category: 'Core Foundation',
    imagePath: null,
  },
  {
    id: 'java-foundation',
    title: 'Java Foundation',
    organization: 'Foundation Program',
    category: 'Core Foundation',
    imagePath: null,
  },
  {
    id: 'nptel',
    title: 'NPTEL Certification',
    organization: 'NPTEL',
    category: 'Academic Program',
    imagePath: null,
  },
  {
    id: 'fullstack-ai-nextgen',
    title: 'Full Stack with AI',
    organization: 'Next Gen Employment Program',
    category: 'Technical Certification',
    imagePath: null,
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];
