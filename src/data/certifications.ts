export interface CertificationItem {
  id: string;
  number: string;
  issuer: string;
  title: string;
  issueDate: string;
  summary: string;
  imageUrl: string;
  imageHint: string;
  verifyUrl: string;
}

export const credlyProfileUrl = 'https://www.credly.com/users/nagaraj-chitapur/badges';

export const certifications: CertificationItem[] = [
  {
    id: 'cisco-intro-data-science',
    number: '01',
    issuer: 'Cisco',
    title: 'Introduction to Data Science',
    issueDate: 'Oct 18, 2026',
    summary:
      'Verified Credly badge covering foundational data science concepts, data analysis workflows, and real-world applications.',
    imageUrl: 'https://images.credly.com/images/b38a42e0-dc58-4ce2-b6c0-28d978e8aaad/image.png',
    imageHint: 'public/images/cert-cisco-data-science.png',
    verifyUrl: 'https://www.credly.com/badges/f0559b01-98f9-4d90-9df2-6d2f60224f00',
  },
  {
    id: 'gcp-gemini-multimodal-rag',
    number: '02',
    issuer: 'Google Cloud',
    title: 'Inspect Rich Documents with Gemini Multimodality and Multimodal RAG',
    issueDate: 'Apr 28, 2026',
    summary:
      'Google Cloud Skill Badge demonstrating multimodal document understanding and Retrieval-Augmented Generation (RAG) with Gemini.',
    imageUrl: 'https://images.credly.com/images/86a3283f-3e35-494f-82da-3fb3e89ba223/image.png',
    imageHint: 'public/images/cert-gcp-rag.png',
    verifyUrl: 'https://www.credly.com/badges/bf64f6c4-838d-4ca3-82b3-302c6e074084',
  },
  {
    id: 'gcp-prompt-design-vertex-ai',
    number: '03',
    issuer: 'Google Cloud',
    title: 'Prompt Design in Vertex AI',
    issueDate: 'Apr 9, 2026',
    summary:
      'Google Cloud Skill Badge focused on prompt engineering, multimodal generative AI workflows, and Vertex AI tooling.',
    imageUrl: 'https://images.credly.com/images/cef82b2e-970a-4318-8e59-c3e26b7f5c19/image.png',
    imageHint: 'public/images/cert-gcp-vertex.png',
    verifyUrl: 'https://www.credly.com/badges/b7a09a4a-6d02-44cb-9c12-bb8b0c66b7d1',
  },
  {
    id: 'cisco-modern-ai',
    number: '04',
    issuer: 'Cisco',
    title: 'Introduction to Modern AI',
    issueDate: 'Jan 25, 2026',
    summary:
      'Verified Credly badge introducing modern artificial intelligence workflows, applications, and intelligent systems.',
    imageUrl: 'https://images.credly.com/images/e2d12302-10f9-40d4-8ff1-066a7008b61d/blob',
    imageHint: 'public/images/cert-cisco-ai.png',
    verifyUrl: 'https://www.credly.com/badges/99be7a05-5e09-4dcf-9b21-c0a1f2af7674',
  },
  {
    id: 'cisco-ai-ibm-skillsbuild',
    number: '05',
    issuer: 'Cisco',
    title: 'AI Fundamentals with IBM SkillsBuild',
    issueDate: 'Jan 4, 2026',
    summary:
      'Verified Credly badge earned through Cisco Networking Academy in collaboration with IBM SkillsBuild covering core AI concepts.',
    imageUrl: 'https://images.credly.com/images/26c21273-c0ab-485b-98a7-f1212dcb82b8/image.png',
    imageHint: 'public/images/cert-cisco-ibm-ai.png',
    verifyUrl: 'https://www.credly.com/badges/328db079-7913-4ec4-92cf-155b3facc485',
  },
  {
    id: 'ibm-ai-fundamentals',
    number: '06',
    issuer: 'IBM SkillsBuild',
    title: 'Artificial Intelligence Fundamentals',
    issueDate: 'Jan 4, 2026',
    summary:
      'Foundational IBM SkillsBuild credential covering core artificial intelligence concepts, machine learning principles, and practical AI applications.',
    imageUrl: 'https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/image.png',
    imageHint: 'public/images/cert-ibm-ai.png',
    verifyUrl: 'https://www.credly.com/badges/c4ea7b8f-b84a-49c8-8204-b4e327f536ce',
  },
];
