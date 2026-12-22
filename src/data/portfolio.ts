/**
 * Central portfolio data for Imam Hasan Rafin.
 * Every fact on the site comes from this file — update it here and the whole
 * site follows. Facts are taken from Rafin's resume and project records;
 * nothing here should be added unless it can be backed up.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Imam Hasan Rafin',
  displayName: 'Imam Hasan Rafin',
  firstName: 'RAFIN',
  seriesTag: 'THE SERIES',
  role: 'Machine Learning • AI Products',
  tagline: ['Machine Learning', 'AI Products', 'Full-Stack Delivery'],
  intro:
    'Software Engineering undergraduate majoring in Data Science at Daffodil International University, and a former Machine Learning Intern at FlyRank AI. I build ML workflows and AI-powered products — and ship the full-stack platform around the model.',
  location: 'Mirpur 11, Dhaka, Bangladesh',
  email: 'ihrafin03@gmail.com',
  links: {
    github: 'https://github.com/Rafin-05',
    website: 'https://ihrafin.iam.bd',
  },
  resumePdf: '/assets/Imam_Hasan_Rafin_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    // Placeholder portrait inherited from the original design — replace before public deployment.
    alt: 'Portrait',
  },
  interests: ['Machine Learning', 'NLP / LLM Integration', 'AI in Education', 'Image Processing'],
  languages: ['Bengali (Native)', 'English (Fluent)', 'Hindi (Fluent)'],
};

export const education = [
  {
    school: 'Daffodil International University',
    place: 'Dhaka',
    degree: 'B.Sc. in Software Engineering (Major in Data Science)',
    period: 'Expected Jun 2027',
    score: 'CGPA 3.81 (Current)',
  },
  {
    school: 'BEPZA Public School & College',
    place: 'Chattogram',
    degree: 'Higher Secondary Certificate (HSC), Science',
    period: '2022',
    score: 'GPA 5.00',
  },
  {
    school: 'Bangladesh Navy School and College',
    place: 'Chattogram',
    degree: 'Secondary School Certificate (SSC), Science',
    period: '2020',
    score: 'GPA 4.28',
  },
];

export const experience = [
  {
    company: 'FlyRank AI',
    role: 'Machine Learning Intern',
    place: 'Remote',
    period: 'Jul 2026 – Oct 2026',
    points: [
      'Applied machine learning models to real-world data as part of the team’s ML workflows.',
      'Strengthened skills in Python, data handling and model evaluation in a production environment.',
      'Collaborated remotely with the engineering team across the full internship.',
    ],
  },
  {
    company: 'DP-3020: Azure SQL Database',
    role: 'Beta Course Tester',
    place: 'Remote',
    period: 'Mar 2026',
    points: [
      'Tested the beta course “Develop Data-Driven Applications with Azure SQL Database”, gaining exposure to enterprise-grade database tools.',
      'Submitted structured feedback on course content, labs and technical clarity.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year?: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when there is no public repository link to share. */
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'venus-learning',
    title: 'Venus Learning',
    year: '2026',
    genre: 'AI E-Learning • Capstone • Full-Stack',
    logline: 'An AI e-learning platform with role portals, proctored final exams and certificate gating — the SE 331 capstone.',
    stack: ['Next.js', 'React', 'TypeScript', 'Django', 'DRF', 'MySQL', 'Redis', 'Docker'],
    build: [
      'Built with Imam Hossain Safin and Kaniz Fatema Ema under supervisor Md. Rashedul Alam as the SE 331 capstone — a rebuild of the legacy LearnSpace (PHP/MySQL) platform into a Next.js + Django monolith running in Docker behind Nginx.',
      'Four role portals — learner, instructor, admin and judge — with course creation covering lessons, quizzes and one final exam per course; certificates unlock only after passing the final exam.',
      'Browser-based AI proctoring with MediaPipe face detection: looking-away, multiple faces, tab-switch and fullscreen events feed a capped risk score for instructor review. No video is recorded and no audio is captured.',
      'Mentor live sessions, a finance/wallet system and a light/dark theme round out the platform.',
    ],
    features: [
      'Learner, instructor, admin and judge portals',
      'Lessons, quizzes and a proctored final exam per course',
      'AI proctoring with risk score and instructor review',
      'Certificates gated on passing the final exam',
      'Mentor sessions and finance/wallet',
      'Light and dark themes',
    ],
    metrics: [
      { value: '4', label: 'role portals' },
      { value: '3', label: 'person capstone team' },
      { value: '100', label: 'proctoring risk-score cap' },
      { value: '1', label: 'final exam per course' },
    ],
    github: 'https://github.com/Rafin-05/venus-learning',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'loan-management-dashboard',
    title: 'Loan Management Dashboard',
    genre: 'Fintech • Dashboard • Supabase',
    logline: 'A responsive dashboard for tracking borrowers, loans and payments with authenticated CRUD.',
    stack: ['JavaScript', 'HTML/CSS', 'Supabase'],
    build: [
      'Built a responsive loan management dashboard covering borrower, loan and payment tracking end to end.',
      'Implemented secure authentication with Supabase Auth and designed the database for full CRUD operations.',
      'Created a modern, responsive UI with custom CSS, dark mode and smooth interactions.',
    ],
    features: [
      'Borrower, loan and payment tracking',
      'Supabase Auth sign-in',
      'Database-backed CRUD operations',
      'Responsive UI with dark mode',
    ],
    metrics: [
      { value: '3', label: 'tracked entities: borrowers, loans, payments' },
      { value: 'CRUD', label: 'full create-read-update-delete flow' },
      { value: 'Auth', label: 'Supabase-secured access' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'agent-x',
    title: '7th in University',
    org: 'Agent X AI Prompt Engineering Competition',
    detail: 'Ranked 7th in the university and 77th nationally in the NetCom Learning Agent X AI Prompt Engineering Competition (Jun 2025).',
    laurel: '77th Nationally',
  },
  {
    id: 'ai-bootcamp',
    title: 'Top 80 Selected',
    org: 'Grameenphone Academy AI Bootcamp',
    detail: 'Selected in the top 80 participants, recognised for creativity, innovation and practical application of AI (Oct 2026).',
    laurel: 'AI Bootcamp',
  },
  {
    id: 'flyrank',
    title: 'ML Intern',
    org: 'FlyRank AI',
    detail: 'Completed a remote Machine Learning internship (Jul–Oct 2026), applying models to real-world data with Python and model evaluation.',
    laurel: 'Industry Experience',
  },
  {
    id: 'cgpa',
    title: 'CGPA 3.81',
    org: 'Daffodil International University',
    detail: 'Current CGPA in B.Sc. Software Engineering, majoring in Data Science — after an HSC GPA of 5.00.',
    laurel: 'Data Science Major',
  },
];

export type Certification = { issuer: string; name: string; period?: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Simplilearn', name: 'Getting Started with Machine Learning Algorithms', period: 'Apr 2026' },
  { issuer: 'Grameenphone Academy', name: 'AI Workflows & Agents', period: 'Jun 2026' },
  { issuer: 'Grameenphone Academy', name: 'GenAI & Prompt Engineering', period: 'Jun 2026' },
  { issuer: 'Grameenphone Academy', name: 'AI+ Superpresentations', period: 'Jun 2026' },
  { issuer: 'Grameenphone Academy', name: 'Zero-Code App @ Vibe Coding', period: 'Jun 2026' },
  { issuer: 'ScholarHat', name: 'Software Architecture & System Design Foundations', period: 'Mar 2026' },
  { issuer: 'Microsoft', name: 'Microsoft Copilot Training', period: 'Oct 2025' },
  { issuer: 'NetCom Learning', name: 'AI Agent Building Training', period: 'Jun 2025' },
  { issuer: 'AICERTs', name: 'AI+ Prompt Engineer Level 1™', period: 'Jun 2025' },
  { issuer: 'Daffodil International University', name: 'Virtual AI Camp 2.0', period: 'Apr 2026' },
  { issuer: 'GoEdu', name: 'Critical Thinking for Professional Success', period: 'May 2025' },
  { issuer: 'British Council', name: 'Social Interaction (Level B1)', period: 'Sep 2025' },
  { issuer: 'National Youth Training Academy', name: 'Spoken English', period: 'Jan 2021' },
  { issuer: 'Futurenation, UNDP Bangladesh', name: 'Preparatory Online Training on IELTS Writing Module', period: 'Jul 2026' },
  { issuer: 'Futurenation, UNDP Bangladesh', name: 'Preparatory Online Training on IELTS Reading Module', period: 'Jul 2026' },
  { issuer: 'Futurenation, UNDP Bangladesh', name: 'Preparatory Online Training on IELTS Listening Module', period: 'Jul 2026' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'ai-ml',
    title: 'AI / ML',
    subtitle: 'Models, data and LLM workflows',
    skills: [
      { name: 'Machine Learning', mono: 'Ml', note: 'Primary' },
      { name: 'Python', mono: 'Py' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'Scikit-Learn', mono: 'Sk' },
      { name: 'Prompt Engineering', mono: 'Pe' },
      { name: 'NLP / LLM Integration', mono: 'Nl' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Across the stack',
    skills: [
      { name: 'JavaScript', mono: 'Js' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'Java', mono: 'Jv' },
      { name: 'C', mono: 'C' },
      { name: 'PHP', mono: 'Ph' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & the web platform',
    skills: [
      { name: 'React', mono: 'Re' },
      { name: 'Next.js', mono: 'Nx' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'HTML/CSS', mono: 'Hc' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs and server-side logic',
    skills: [
      { name: 'Django', mono: 'Dj' },
      { name: 'Django REST Framework', mono: 'Dr' },
      { name: 'Supabase', mono: 'Sb' },
      { name: 'Redis', mono: 'Rd' },
    ],
  },
  {
    id: 'data-tools',
    title: 'Data & Tools',
    subtitle: 'Databases, shipping, collaboration',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'Docker', mono: 'Dk' },
      { name: 'Git / GitHub', mono: 'Gt' },
      { name: 'MS Excel', mono: 'Xl' },
    ],
  },
  {
    id: 'fundamentals',
    title: 'CS Fundamentals',
    subtitle: 'The foundations',
    skills: [
      { name: 'OOP', mono: 'Oo' },
      { name: 'Data Structures & Algorithms', mono: 'Ds' },
      { name: 'Software Architecture', mono: 'Sa' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, experience or certifications shown here.
 */
export const skillEvidence: Record<string, string[]> = {
  'Machine Learning': ['FlyRank AI internship', 'Simplilearn ML Algorithms'],
  Python: ['FlyRank AI internship', 'Data Science major'],
  NumPy: ['ML workflows at FlyRank AI'],
  Pandas: ['Data handling at FlyRank AI'],
  'Scikit-Learn': ['Model evaluation at FlyRank AI'],
  'Prompt Engineering': ['Agent X — 7th university, 77th national', 'AI+ Prompt Engineer Level 1'],
  'NLP / LLM Integration': ['GenAI & Prompt Engineering', 'AI Workflows & Agents'],
  JavaScript: ['Loan Management Dashboard', 'Venus Learning'],
  TypeScript: ['Venus Learning frontend'],
  React: ['Venus Learning'],
  'Next.js': ['Venus Learning'],
  'Tailwind CSS': ['Venus Learning UI'],
  'HTML/CSS': ['Loan Management Dashboard'],
  Django: ['Venus Learning backend'],
  'Django REST Framework': ['Venus Learning APIs'],
  Supabase: ['Loan Management Dashboard auth & data'],
  Redis: ['Venus Learning stack'],
  MySQL: ['Venus Learning database'],
  PostgreSQL: ['Relational data modelling'],
  Docker: ['Venus Learning deployment'],
  'Git / GitHub': ['Venus Learning team workflow'],
  'Software Architecture': ['ScholarHat System Design Foundations', 'Venus Learning'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Beginning',
    period: '2020 – 2022',
    synopsis: 'School years in Chattogram — SSC at Bangladesh Navy School and College, then HSC Science at BEPZA Public School & College.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Foundation',
        description: 'SSC, Science at Bangladesh Navy School and College, Chattogram — GPA 4.28.',
        tags: ['SSC', 'Science', 'Chattogram'],
        runtime: '2020',
        palette: ocean,
      },
      {
        code: 'S01 E02',
        title: 'Perfect Score',
        description: 'HSC, Science at BEPZA Public School & College, Chattogram — GPA 5.00.',
        tags: ['HSC', 'Science', 'GPA 5.00'],
        runtime: '2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter: Data Science',
    period: '2023 – Present',
    synopsis: 'B.Sc. in Software Engineering, majoring in Data Science, at Daffodil International University in Dhaka.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Engineer',
        description: 'Software Engineering with a Data Science major at DIU — current CGPA 3.81, expected to graduate Jun 2027.',
        tags: ['DIU', 'Data Science', 'CGPA 3.81'],
        runtime: 'Expected Jun 2027',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Prompt Engineer',
        description: 'Agent X AI Prompt Engineering Competition — 7th in the university and 77th nationally.',
        tags: ['Prompt Engineering', 'Agent X'],
        runtime: 'Jun 2025',
        palette: crimson,
      },
    ],
  },
  {
    number: 3,
    title: 'Into Industry',
    period: '2026',
    synopsis: 'A Machine Learning internship at FlyRank AI and beta-testing an Azure SQL Database course.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Intern',
        description: 'Machine Learning Intern at FlyRank AI (remote) — models on real-world data, Python, data handling and model evaluation.',
        tags: ['FlyRank AI', 'Machine Learning', 'Python'],
        runtime: 'Jul – Oct 2026',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'The Tester',
        description: 'Beta Course Tester for DP-3020 Azure SQL Database — structured feedback on content, labs and clarity.',
        tags: ['Azure SQL', 'Beta Testing'],
        runtime: 'Mar 2026',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Top 80',
        description: 'Selected in the top 80 of the Grameenphone Academy AI Bootcamp for creativity and practical AI application.',
        tags: ['AI Bootcamp', 'Grameenphone Academy'],
        runtime: 'Oct 2026',
        palette: amber,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Real Products',
    period: '2026',
    synopsis: 'Two Originals — an AI e-learning capstone and a loan management dashboard.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Venus Learning',
        description: 'SE 331 capstone AI e-learning platform: four role portals, proctored final exams, AI proctoring risk scores and gated certificates.',
        tags: ['Next.js', 'Django', 'AI Proctoring', 'Docker'],
        runtime: '2026',
        palette: violet,
      },
      {
        code: 'S04 E02',
        title: 'The Dashboard',
        description: 'Loan Management Dashboard — borrower, loan and payment tracking with Supabase Auth and CRUD.',
        tags: ['JavaScript', 'Supabase', 'Dashboard'],
        runtime: 'Original',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next arc: deeper ML/AI work, from NLP and LLM integration to image processing.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Growing from ML internships and AI products toward production machine learning roles.',
        tags: ['Machine Learning', 'NLP / LLM', 'Image Processing'],
        runtime: 'In production',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Industry role', title: 'FlyRank AI', detail: 'Machine Learning Intern · Jul–Oct 2026', palette: jade },
  { label: 'The capstone', title: 'Venus Learning', detail: 'AI e-learning · proctored exams · 4 portals', palette: violet },
  { label: 'National stage', title: '77th Nationally', detail: 'Agent X prompt engineering · 7th in university', palette: crimson },
  { label: 'AI bootcamp', title: 'Top 80', detail: 'Grameenphone Academy AI Bootcamp', palette: amber },
  { label: 'Academic record', title: 'CGPA 3.81', detail: 'DIU Software Engineering · Data Science', palette: ocean },
  { label: 'Perfect HSC', title: 'GPA 5.00', detail: 'HSC Science, Chattogram', palette: amber },
  { label: 'Primary craft', title: 'Machine Learning', detail: 'Python · Pandas · Scikit-Learn', palette: jade },
  { label: 'Fintech build', title: 'Loan Dashboard', detail: 'Supabase Auth · borrower & payment tracking', palette: ocean },
  { label: 'Certified', title: `${certifications.length} Credentials`, detail: 'ML, GenAI, architecture, English', palette: violet },
  { label: 'Current focus', title: 'AI Products', detail: 'NLP / LLM integration · full-stack delivery', palette: crimson },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'Software Engineering · Data Science',
    lines: ['Daffodil International University, Dhaka', 'Expected Jun 2027'],
    chips: ['CGPA 3.81'],
  },
  {
    kicker: 'Experience',
    title: 'Machine Learning Intern',
    lines: ['FlyRank AI (Remote) · Jul – Oct 2026', 'Models on real-world data · Python · model evaluation'],
    chips: ['FlyRank AI'],
  },
  {
    kicker: 'Skills',
    title: 'ML first.',
    lines: ['Python, Pandas, Scikit-Learn · prompt engineering', 'Next.js, Django, MySQL, Docker to ship it'],
    chips: ['Python', 'Machine Learning', 'Django', 'Next.js', 'Docker'],
  },
  {
    kicker: 'Projects',
    title: `${projects.length} Originals`,
    lines: ['Venus Learning — AI e-learning with proctored final exams', 'Loan Management Dashboard — Supabase-backed tracking'],
  },
  {
    kicker: 'Achievements',
    title: 'Top Moments',
    lines: ['Agent X — 7th university, 77th nationally', 'Top 80 — Grameenphone Academy AI Bootcamp'],
  },
  {
    kicker: 'Certified',
    title: `${certifications.length} Certifications`,
    lines: ['Simplilearn ML · Grameenphone GenAI', 'ScholarHat architecture · Microsoft · AICERTs'],
  },
  {
    kicker: 'Current mission',
    title: 'Now building',
    lines: ['Machine Learning • AI Products • Full-Stack Delivery'],
  },
];

export type SectionId = 'originals' | 'skills' | 'journey' | 'moments' | 'picks' | 'story';

/** Fixed section order for every visitor — no opening gate, no viewer profiles. */
export const sectionOrder: SectionId[] = ['originals', 'skills', 'journey', 'moments', 'picks', 'story'];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: violet },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: `Top ${topPicks.length} highlights`, palette: jade },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
