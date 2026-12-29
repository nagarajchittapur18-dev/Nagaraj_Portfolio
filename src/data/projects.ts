export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  accentWord?: string;
  category: string;
  featured?: boolean;
  description: string;
  technologies: string[];
  features: string[];
  visualTheme: 'gst' | 'stress' | 'agro' | 'phishing' | 'campus' | 'safe' | 'hate';
  // Optional screenshot placed in public/images/ — leave empty to render the custom UI preview graphic
  imageUrl?: string;
  // Centrally configurable URLs — add verified URLs when available. Never invent links.
  githubUrl: string;
  liveUrl: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'gst-fraud-detection',
    number: '01',
    title: 'AI-Based GST Fraud Detection and Risk Analysis System',
    shortTitle: 'GST Fraud Detection',
    accentWord: 'Risk Analysis System',
    category: 'Featured AI & FinTech',
    featured: true,
    description:
      'An AI-powered system designed to identify suspicious GST transactions and analyse fraud risks using machine learning.',
    technologies: [
      'Python',
      'Machine Learning',
      'Next.js',
      'React',
      'TypeScript',
      'FastAPI',
      'SHAP',
      'Recharts',
    ],
    features: [
      'GST transaction analysis',
      'Fraud prediction',
      'Multiple machine learning models',
      'Risk scoring',
      'Anomaly detection',
      'Model performance comparison',
      'Explainable AI visualizations',
      'Interactive analytics dashboard',
    ],
    visualTheme: 'gst',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/AI_Based_GST_Fraud_Detection',
    liveUrl: '',
  },
  {
    id: 'ai-mental-stress-detection',
    number: '02',
    title: 'AI Mental Stress Detection',
    shortTitle: 'AI Mental Stress Detection',
    category: 'Computer Vision & Health',
    description:
      'An AI-based application that analyses facial expressions and predicts stress levels using machine learning and computer vision.',
    technologies: ['Python', 'Flask', 'TensorFlow', 'DeepFace', 'OpenCV', 'SQLite'],
    features: [
      'User authentication',
      'Facial emotion analysis',
      'Stress prediction',
      'Dashboard',
      'Historical analysis',
      'Stress trends visualization',
    ],
    visualTheme: 'stress',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/AI-Mental-Stress-Detection',
    liveUrl: '',
  },
  {
    id: 'smart-agroassist',
    number: '03',
    title: 'Smart AgroAssist',
    shortTitle: 'Smart AgroAssist',
    category: 'AgriTech & AI',
    description:
      'An AI-powered agricultural assistance platform designed to support farmers with intelligent crop-related recommendations.',
    technologies: [
      'Python',
      'Django',
      'Machine Learning',
      'TensorFlow',
      'SQLite',
      'Gemini AI',
    ],
    features: [
      'Crop recommendation',
      'Plant disease detection',
      'Fertilizer recommendation',
      'Weather information',
      'Multilingual AI chatbot',
    ],
    visualTheme: 'agro',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/smart_agroassist',
    liveUrl: '',
  },
  {
    id: 'fake-offer-letter-inspector',
    number: '04',
    title: 'Fake Offer Letter and Phishing Inspector',
    shortTitle: 'Offer Letter & Phishing Inspector',
    category: 'Cybersecurity & NLP',
    description:
      'An intelligent security application that analyses suspicious URLs and offer letters to identify potential phishing and fraudulent content.',
    technologies: ['Python', 'Flask', 'FastAPI', 'NLP', 'Machine Learning', 'Gemini AI'],
    features: [
      'URL analysis',
      'Offer letter inspection',
      'OCR-based document analysis',
      'Risk assessment',
      'Fraud detection',
      'PDF report generation',
      'Analysis history',
    ],
    visualTheme: 'phishing',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/Fake-Offer-Letter-Phishing-Inspector',
    liveUrl: '',
  },
  {
    id: 'campusconnect-ai',
    number: '05',
    title: 'CampusConnect AI',
    shortTitle: 'CampusConnect AI',
    category: 'Smart Campus Platform',
    description:
      'An AI-powered smart campus management application that improves communication between students and university administration.',
    technologies: ['React', 'Flutter', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI'],
    features: [
      'Student login',
      'Complaint management',
      'AI complaint classification',
      'AI chatbot',
      'Admin dashboard',
      'Notifications',
      'Campus announcements',
      'Analytics',
    ],
    visualTheme: 'campus',
    imageUrl: '',
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'safecampus-ai',
    number: '06',
    title: 'SafeCampus AI',
    shortTitle: 'SafeCampus AI',
    category: 'AI Navigation & Safety',
    description:
      'An AI-based personalized safe route recommendation framework for smart campus navigation.',
    technologies: ['Flutter', 'React', 'Machine Learning', 'AI', 'Maps integration'],
    features: [
      'Campus navigation',
      'Personalized route recommendations',
      'Route safety analysis',
      'Mobile-friendly navigation',
    ],
    visualTheme: 'safe',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/Safecampus',
    liveUrl: '',
  },
  {
    id: 'twitter-hate-speech-detector',
    number: '07',
    title: 'Twitter Hate Speech Detector',
    shortTitle: 'Twitter Hate Speech Detector',
    category: 'NLP & Deep Learning',
    description:
      'An NLP classifier using BiLSTM with Attention to classify tweets as hate speech, offensive, or neutral with a Flask analytics dashboard.',
    technologies: [
      'Python',
      'Flask',
      'TensorFlow',
      'NLP',
      'Word2Vec',
      'BiLSTM',
      'MySQL',
    ],
    features: [
      'BiLSTM with Attention classifier',
      'Text preprocessing pipeline',
      'Word2Vec embeddings feature extraction',
      'Prediction history & analytics dashboard',
      'REST API & responsive web UI',
    ],
    visualTheme: 'hate',
    imageUrl: '',
    githubUrl: 'https://github.com/nagarajchittapur18-dev/twitter-hate-speech-detector',
    liveUrl: '',
  },
];
