export interface SocialLinkConfig {
  id: 'github' | 'linkedin' | 'email' | 'phone';
  label: string;
  url: string;
  displayValue: string;
  configHint: string;
}

export interface EducationItem {
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
  cgpa: string;
  status: string;
  description: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: string;
  description: string;
  focusAreas: string[];
}

export interface FocusItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'layers' | 'brain' | 'database';
}

export interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

export const personalInfo = {
  fullName: 'Nagaraj Shankrappa Chitapur',
  displayName: 'NAGARAJ CHITAPUR',
  firstName: 'NAGARAJ',
  lastName: 'CHITAPUR',
  initials: 'NC',
  greeting: "Hello, I'm",
  eyebrow: 'WELCOME TO MY DIGITAL WORLD',
  titleLine: 'Python Developer | Full Stack Developer | AI/ML Enthusiast',
  titleParts: ['Python Developer', 'Full Stack Developer', 'AI/ML Enthusiast'],
  typingRoles: [
    'Python Developer',
    'Full Stack Developer',
    'AI/ML Enthusiast',
    'MCA Student',
  ],
  badgeText: 'MCA · Python Developer',
  heroDescription:
    'Building intelligent applications and impactful digital experiences through Python, full-stack development and artificial intelligence.',
  objective:
    'Aspiring Software Developer and Python Developer interested in building scalable web applications, intelligent software solutions and AI-powered applications.',
  aboutParagraphs: [
    'I am an MCA student at Presidency University with a strong interest in software development, Python programming, full-stack development and artificial intelligence.',
    'I enjoy designing and developing applications that combine practical problem-solving with modern technologies. Through my academic and personal projects, I have explored machine learning, natural language processing, web development and intelligent application development.',
    'My goal is to continuously improve my technical skills and contribute to innovative software development projects.',
  ],
  exploringTags: [
    'Artificial Intelligence',
    'Machine Learning',
    'Natural Language Processing',
    'FastAPI & Django',
    'React & TypeScript',
    'Computer Vision',
  ],
  // Clean watermark-free studio portraits stored in public/images/
  profileImage: '/images/profile-about.jpg',
  heroImage: '/images/hero-cutout.png',
  profileImagePathHint: 'public/images/profile-about.jpg',

  // Place your real resume PDF at public/resume/Nagaraj_Chitapur_Resume.pdf
  resumeUrl: '/resume/Nagaraj_Chitapur_Resume.pdf',
  resumeFileName: 'Nagaraj_Chitapur_Resume.pdf',

  // Central contact & social configuration — verified from user input & resume:
  email: 'nagarajchittapur18@gmail.com',
  phone: '+91-6362590243',
  githubUrl: 'https://github.com/nagarajchittapur18-dev',
  linkedinUrl: 'https://www.linkedin.com/in/nagaraj-chitapur',

  softSkills: ['Communication', 'Leadership', 'Teamwork', 'Adaptability', 'Problem Solving'],
  leadership:
    'Coordinated a college IT festival and organized coding competitions; led the coding team "Code Veda."',

  contactHeadingLine1: "Let's Build Something",
  contactHeadingLine2: 'Amazing Together.',
  contactDescription:
    'I am always interested in connecting with developers, collaborating on innovative projects and exploring software development opportunities.',
};

export const socialLinks: SocialLinkConfig[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: personalInfo.githubUrl,
    displayValue: 'github.com/nagarajchittapur18-dev',
    configHint: 'Add your GitHub profile URL to personalInfo.githubUrl in src/data/personalInfo.ts',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: personalInfo.linkedinUrl,
    displayValue: 'linkedin.com/in/nagaraj-chitapur',
    configHint: 'Add your LinkedIn profile URL to personalInfo.linkedinUrl in src/data/personalInfo.ts',
  },
  {
    id: 'email',
    label: 'Email',
    url: `mailto:${personalInfo.email}`,
    displayValue: personalInfo.email,
    configHint: 'Add your email address to personalInfo.email in src/data/personalInfo.ts',
  },
  {
    id: 'phone',
    label: 'Phone',
    url: `tel:${personalInfo.phone.replace(/\s+/g, '')}`,
    displayValue: personalInfo.phone,
    configHint: 'Add your phone number to personalInfo.phone in src/data/personalInfo.ts',
  },
];

// Only verified counts based directly on the provided portfolio & resume content
export const verifiedStats: StatItem[] = [
  {
    value: 7,
    label: 'Featured Projects',
    sublabel: 'AI, NLP, Full-Stack & Security',
  },
  {
    value: 6,
    label: 'Verified Badges',
    sublabel: 'Cisco, Google Cloud & IBM',
  },
  {
    value: 2,
    label: 'Internships & Training',
    sublabel: 'Skyllx & Developers Arena',
  },
];

export const focusAreas: FocusItem[] = [
  {
    id: 'python',
    title: 'Python Development',
    description:
      'Building reliable backend logic, automation workflows, and intelligent software systems with clean Python code.',
    icon: 'code',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Web Apps',
    description:
      'Creating responsive interfaces with React and TypeScript backed by Django, Flask, FastAPI, or Node.js APIs.',
    icon: 'layers',
  },
  {
    id: 'aiml',
    title: 'AI & ML Solutions',
    description:
      'Applying machine learning, deep learning, NLP, and computer vision to solve practical real-world challenges.',
    icon: 'brain',
  },
  {
    id: 'data',
    title: 'Databases & APIs',
    description:
      'Structuring relational and document data with MySQL, SQLite, and MongoDB for dependable application flows.',
    icon: 'database',
  },
];

export const educationList: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    shortDegree: 'MCA',
    institution: 'Presidency University',
    location: 'Bengaluru, Karnataka',
    period: '2025 – Present',
    cgpa: '8.75',
    status: 'Currently Pursuing',
    description:
      'Focused on Python development, full-stack web engineering, database systems, artificial intelligence, machine learning, and natural language processing.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA',
    institution: 'ARJ BCA College',
    location: 'Ilkal, Karnataka',
    period: '2022 – 2025',
    cgpa: '8.73',
    status: 'Completed',
    description:
      'Built strong foundations in computer applications, programming, databases, web development, and team leadership as coordinator of the college IT festival and leader of coding team "Code Veda."',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'skyllx',
    role: 'Python Full Stack Intern',
    organization: 'Skyllx',
    category: 'Internship',
    description:
      'Python full-stack internship experience centered on web application development and practical software engineering.',
    focusAreas: ['Python', 'Full-Stack Development', 'Web Applications'],
  },
  {
    id: 'developers-arena',
    role: 'Python Development',
    organization: 'Developers Arena',
    category: 'Development Training',
    description:
      'Hands-on Python development training focused on strengthening core programming skills and building practical applications.',
    focusAreas: ['Python', 'Application Development', 'Problem Solving'],
  },
];
