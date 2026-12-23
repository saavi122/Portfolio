export interface JourneyChapter {
  id: string;
  chapter: string;
  year: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'beginning',
    chapter: '01',
    year: '2024',
    title: 'The Beginning',
    subtitle: 'B.Tech CSE (AI & ML)',
    summary:
      'Started Computer Science Engineering with a specialization in Artificial Intelligence and Machine Learning, drawn to how mathematics and software model reasoning.',
    highlights: ['B.Tech CSE (AI & ML)', 'Foundational mathematics & logic', 'CGPA 8.57 / 10'],
  },
  {
    id: 'foundation',
    chapter: '02',
    year: '2024 — 2025',
    title: 'The Foundation',
    subtitle: 'Java · OOP · DSA · Databases',
    summary:
      'Built core engineering discipline through Java, object-oriented design, data structures and algorithms, and relational and document databases.',
    highlights: ['Java & C++', 'Object-Oriented Design', 'DSA & Database Fundamentals'],
  },
  {
    id: 'builder',
    chapter: '03',
    year: '2025',
    title: 'The Builder',
    subtitle: 'Full-Stack + First AI Experiments',
    summary:
      'Moved from standalone scripts to end-to-end web products—connecting React interfaces with Node.js, Express, Flask, MongoDB, and early LLM workflows.',
    highlights: ['React & TypeScript', 'Node.js, Express & Flask', 'First LLM experiments'],
  },
  {
    id: 'problem-solver',
    chapter: '04',
    year: '2025 — 2026',
    title: 'The Problem Solver',
    subtitle: 'Hackathons · Viksit Bharat · SIH',
    summary:
      'Tested ideas under tight timeboxes across national hackathons—scoping ruthlessly, shipping working prototypes, and defending architectural trade-offs.',
    highlights: ['Viksit Bharat Hackathon (5th Rank)', 'Smart India Hackathon', 'Rapid product shipping'],
  },
  {
    id: 'ai-engineer',
    chapter: '05',
    year: '2026',
    title: 'The AI Engineer',
    subtitle: 'WhyCode · RAG · Vector DBs · GigSure',
    summary:
      'Architected multi-tenant RAG pipelines with Qdrant and Redis in WhyCode, and built ML fraud-detection workflows combining DBSCAN, Isolation Forest, and XGBoost in GigSure.',
    highlights: ['WhyCode (RAG & Qdrant)', 'GigSure (Applied ML & FinTech)', 'Retrieval & Anomaly Detection'],
  },
  {
    id: 'growth',
    chapter: '06',
    year: '2026',
    title: 'The Growth Chapter',
    subtitle: 'LinkedIn CoachIn · DayZero · 500+ DSA · PulseBridge',
    summary:
      'Selected among Top 100 in LinkedIn CoachIn 2026, placed Top 8 in DayZero Hackathon, crossed 500+ DSA problems, and currently building PulseBridge.',
    highlights: ['LinkedIn CoachIn Top 100', 'DayZero Top 8 · 500+ DSA', 'PulseBridge (in progress)'],
  },
];
