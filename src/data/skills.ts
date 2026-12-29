export interface SkillItem {
  name: string;
  shortCode: string;
  category: string;
  accent: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: 'terminal' | 'layout' | 'server' | 'database' | 'cpu' | 'wrench';
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages for problem-solving and engineering',
    icon: 'terminal',
    items: [
      { name: 'Python', shortCode: 'PY', category: 'Language', accent: '#3776ab' },
      { name: 'Java', shortCode: 'JV', category: 'Language', accent: '#e76f00' },
      { name: 'PHP', shortCode: 'PHP', category: 'Language', accent: '#777bb4' },
      { name: 'JavaScript', shortCode: 'JS', category: 'Language', accent: '#f7df1e' },
      { name: 'SQL', shortCode: 'SQL', category: 'Language', accent: '#38bdf8' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Responsive, modern, interactive user interfaces',
    icon: 'layout',
    items: [
      { name: 'HTML5', shortCode: 'H5', category: 'Frontend', accent: '#e34f26' },
      { name: 'CSS3', shortCode: 'C3', category: 'Frontend', accent: '#1572b6' },
      { name: 'JavaScript', shortCode: 'JS', category: 'Frontend', accent: '#f7df1e' },
      { name: 'React.js', shortCode: 'RE', category: 'Frontend', accent: '#61dafb' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Scalable APIs, server logic, and web frameworks',
    icon: 'server',
    items: [
      { name: 'Django', shortCode: 'DJ', category: 'Backend', accent: '#0c4b33' },
      { name: 'Flask', shortCode: 'FL', category: 'Backend', accent: '#5ee7ff' },
      { name: 'FastAPI', shortCode: 'FA', category: 'Backend', accent: '#009688' },
      { name: 'Node.js', shortCode: 'ND', category: 'Backend', accent: '#339933' },
      { name: 'REST API', shortCode: 'API', category: 'Backend', accent: '#22b8ff' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured relational and flexible document storage',
    icon: 'database',
    items: [
      { name: 'MySQL', shortCode: 'MY', category: 'Database', accent: '#4479a1' },
      { name: 'SQLite', shortCode: 'SL', category: 'Database', accent: '#0f80cc' },
      { name: 'MongoDB', shortCode: 'MG', category: 'Database', accent: '#47a248' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    subtitle: 'Intelligent modeling, NLP, and computer vision',
    icon: 'cpu',
    items: [
      { name: 'Machine Learning', shortCode: 'ML', category: 'AI / ML', accent: '#22e5ff' },
      { name: 'Deep Learning', shortCode: 'DL', category: 'AI / ML', accent: '#1e6bff' },
      { name: 'Generative AI', shortCode: 'GAI', category: 'AI / ML', accent: '#60a5fa' },
      { name: 'Natural Language Processing', shortCode: 'NLP', category: 'AI / ML', accent: '#5ee7ff' },
      { name: 'TensorFlow', shortCode: 'TF', category: 'AI / ML', accent: '#ff6f00' },
      { name: 'Keras', shortCode: 'KR', category: 'AI / ML', accent: '#d00000' },
      { name: 'Scikit-learn', shortCode: 'SK', category: 'AI / ML', accent: '#f7931e' },
      { name: 'Word2Vec', shortCode: 'W2V', category: 'NLP', accent: '#38bdf8' },
      { name: 'BiLSTM', shortCode: 'BL', category: 'NLP', accent: '#818cf8' },
      { name: 'Attention Mechanism', shortCode: 'ATT', category: 'NLP', accent: '#22b8ff' },
      { name: 'OpenCV', shortCode: 'CV', category: 'AI / ML', accent: '#5c3ee8' },
      { name: 'DeepFace', shortCode: 'DF', category: 'AI / ML', accent: '#22b8ff' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    subtitle: 'Version control, development, and API workflows',
    icon: 'wrench',
    items: [
      { name: 'Git', shortCode: 'GT', category: 'Tool', accent: '#f05032' },
      { name: 'GitHub', shortCode: 'GH', category: 'Tool', accent: '#a8bbd9' },
      { name: 'VS Code', shortCode: 'VS', category: 'Tool', accent: '#007acc' },
      { name: 'Postman', shortCode: 'PM', category: 'Tool', accent: '#ff6c37' },
    ],
  },
];

// Featured carousel stack (matches the reference site's signature 3D coverflow stage)
export const carouselSkills: SkillItem[] = [
  { name: 'Python', shortCode: 'PY', category: 'Language', accent: '#3b82f6' },
  { name: 'React.js', shortCode: 'RE', category: 'Frontend', accent: '#5ee7ff' },
  { name: 'FastAPI', shortCode: 'FA', category: 'Backend', accent: '#22e5ff' },
  { name: 'Django', shortCode: 'DJ', category: 'Backend', accent: '#34d399' },
  { name: 'Flask', shortCode: 'FL', category: 'Backend', accent: '#93c5fd' },
  { name: 'Machine Learning', shortCode: 'ML', category: 'AI / ML', accent: '#22b8ff' },
  { name: 'TensorFlow', shortCode: 'TF', category: 'AI / ML', accent: '#fb923c' },
  { name: 'OpenCV', shortCode: 'CV', category: 'Computer Vision', accent: '#818cf8' },
  { name: 'JavaScript', shortCode: 'JS', category: 'Language', accent: '#facc15' },
  { name: 'Node.js', shortCode: 'ND', category: 'Backend', accent: '#4ade80' },
  { name: 'MongoDB', shortCode: 'MG', category: 'Database', accent: '#22c55e' },
  { name: 'MySQL', shortCode: 'MY', category: 'Database', accent: '#38bdf8' },
];
