export interface ExpertiseGroup {
  index: string;
  category: string;
  items: string[];
}

export const EXPERTISE_GROUPS: ExpertiseGroup[] = [
  {
    index: '01',
    category: 'ML / LLM / RAG',
    items: [
      'LLMs & Prompt Engineering',
      'RAG Pipelines',
      'Embeddings & Reranking',
      'Hugging Face',
      'Gemini & Qwen',
      'Scikit-learn',
      'XGBoost & Random Forest',
      'DBSCAN & Isolation Forest',
    ],
  },
  {
    index: '02',
    category: 'Backend',
    items: ['Node.js', 'Express', 'Flask', 'REST APIs', 'Socket.IO'],
  },
  {
    index: '03',
    category: 'Frontend',
    items: ['React 18', 'TypeScript', 'Tailwind CSS', 'React Router', 'GSAP & Three.js'],
  },
  {
    index: '04',
    category: 'Databases',
    items: ['Qdrant (Vector DB)', 'MongoDB', 'Redis'],
  },
  {
    index: '05',
    category: 'Languages & CS',
    items: ['Python', 'Java', 'C++', 'TypeScript / JavaScript', 'Data Structures & Algorithms'],
  },
  {
    index: '06',
    category: 'Tools & Deployment',
    items: ['Git & GitHub', 'Vite', 'Vercel', 'Postman & Linux CLI'],
  },
];
