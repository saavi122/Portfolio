export type FeatureStatus = 'Implemented' | 'In progress' | 'Planned';

export interface ProjectItem {
  slug: string;
  index: string;
  flagship: boolean;
  ongoing?: boolean;
  statusLabel: 'Built' | 'In progress';
  category: string;
  title: string;
  tagline: string;
  stack: string[];
  modelId?: 'embedding' | 'anomaly';
  slide: {
    title: string;
    image: string;
    background: string;
    color: string;
    imageScale: number;
    alt: string;
  };
  whatItIs: string;
  problemItSolves: string;
  whatIBuilt: string;
  chapters: { title: string; body: string }[];
  architecture: {
    caption: string;
    nodes: { id: string; label: string; sub: string; x: number; y: number }[];
    edges: [string, string][];
  };
  technicalDecisions: string[];
  challenges: string[];
  statusTable: { item: string; status: FeatureStatus }[];
  links: {
    github: string;
    live: string;
    video?: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'whycode',
    index: '01',
    flagship: true,
    statusLabel: 'Built',
    category: 'AI Engineering / RAG',
    title: 'WhyCode',
    tagline: 'Understanding not just what code does, but why it exists.',
    stack: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Qdrant',
      'Redis',
      'Hugging Face',
      'Gemini',
      'Qwen',
    ],
    modelId: 'embedding',
    slide: {
      title: 'WhyCode',
      image: '/assets/slides/whycode.jpg',
      background: '#EADFCB',
      color: '#0D0C0E',
      imageScale: 1.04,
      alt: 'WhyCode product interface showing codebase intent and context sphere',
    },
    whatItIs:
      'WhyCode is a multi-tenant codebase intelligence platform that ingests GitHub repositories, indexes semantic embeddings in Qdrant, and answers architectural "why" questions grounded in source code and commit context.',
    problemItSolves:
      'Reading syntax line-by-line still leaves engineers guessing why a module was structured a certain way, what constraints shaped a decision, or how distant files couple together.',
    whatIBuilt:
      'Engineered the multi-tenant repository ingestion pipeline, GitHub integration, Qdrant vector indexing, Redis caching layer, Hugging Face embedding flow, retrieval + reranking stage, and Gemini/Qwen response synthesis.',
    chapters: [
      {
        title: 'Problem & Motivation',
        body: 'Keyword search locates symbols; it does not explain design rationale. WhyCode links code chunks with architectural intent so developers can query why patterns exist.',
      },
      {
        title: 'Multi-Tenant Architecture',
        body: 'Workspaces and repositories are isolated using tenant-scoped metadata in MongoDB and payload filters in Qdrant so vector queries never cross tenant boundaries.',
      },
      {
        title: 'GitHub Integration & Repository Ingestion Pipeline',
        body: 'Repositories are fetched via GitHub integration, filtered for relevant source files, chunked cleanly, and processed asynchronously so large repos stay responsive.',
      },
      {
        title: 'Embeddings & Vector Storage',
        body: 'Code chunks are transformed into dense vectors via Hugging Face embedding models and persisted in Qdrant with file and symbol metadata.',
      },
      {
        title: 'Retrieval, Reranking & LLM Generation',
        body: 'Top-k candidates are retrieved from Qdrant, reranked for query alignment, cached in Redis, and passed to Gemini or Qwen to synthesize grounded answers.',
      },
      {
        title: 'Challenges & Future Improvements',
        body: 'Preserving function/caller context across chunk boundaries and tuning retrieval precision under strict context budgets.',
      },
    ],
    architecture: {
      caption: 'Fig. 04 · WhyCode Multi-Tenant RAG & Reranking Pipeline',
      nodes: [
        { id: 'gh', label: 'GitHub Repo', sub: 'Source & Commits', x: 30, y: 110 },
        { id: 'ingest', label: 'Ingestion Worker', sub: 'Chunking · Redis', x: 210, y: 110 },
        { id: 'embed', label: 'HF Embeddings', sub: 'Dense Vectors', x: 390, y: 45 },
        { id: 'qdrant', label: 'Qdrant Vector DB', sub: 'Tenant-Isolated', x: 390, y: 175 },
        { id: 'rerank', label: 'Retrieve & Rerank', sub: 'Top-k Filtering', x: 575, y: 110 },
        { id: 'llm', label: 'Gemini / Qwen', sub: 'Grounded Answer', x: 755, y: 110 },
      ],
      edges: [
        ['gh', 'ingest'],
        ['ingest', 'embed'],
        ['embed', 'qdrant'],
        ['qdrant', 'rerank'],
        ['rerank', 'llm'],
      ],
    },
    technicalDecisions: [
      'Used Qdrant payload filtering for multi-tenant isolation rather than separate vector instances per workspace.',
      'Added Redis caching to avoid redundant embedding and LLM calls on repeated repository queries.',
      'Split retrieval and reranking so high-signal context reaches Gemini/Qwen.',
    ],
    challenges: [
      'Chunking source files without severing signatures from docstrings and callers.',
      'Balancing multi-file architectural questions against token window limits.',
    ],
    statusTable: [
      { item: 'GitHub repository ingestion & chunking pipeline', status: 'Implemented' },
      { item: 'Multi-tenant MongoDB + Qdrant vector storage', status: 'Implemented' },
      { item: 'Redis caching & retrieval + reranking pipeline', status: 'Implemented' },
      { item: 'Gemini & Qwen grounded Q&A interface', status: 'Implemented' },
      { item: 'Automated PR-level architecture drift alerts', status: 'Planned' },
      { item: 'IDE extension for inline rationale lookup', status: 'Planned' },
    ],
    links: {
      github: 'https://github.com/saavi122/WhyCode',
      live: 'https://why-code.vercel.app/',
      video: 'https://drive.google.com/file/d/1hT_qNnTCTgVvgHbAmJoO7Q-os2oylBNF/view?usp=drive_link',
    },
  },
  {
    slug: 'gigsure',
    index: '02',
    flagship: true,
    statusLabel: 'Built',
    category: 'Machine Learning / FinTech',
    title: 'GigSure',
    tagline: 'Making insurance more intelligent for gig workers.',
    stack: [
      'MongoDB',
      'Express',
      'React',
      'Node.js',
      'Python',
      'Scikit-learn',
      'XGBoost',
      'Gemini',
      'Redis',
      'Socket.IO',
    ],
    modelId: 'anomaly',
    slide: {
      title: 'GigSure',
      image: '/assets/slides/gigsure.jpg',
      background: '#E8C9CF',
      color: '#0D0C0E',
      imageScale: 1.04,
      alt: 'GigSure parametric weather insurance and AI claims assistant interface',
    },
    whatItIs:
      'GigSure is a parametric micro-insurance and ML fraud-detection platform for gig workers, pairing a real-time MERN + Socket.IO backend with a Python anomaly and risk-scoring engine.',
    problemItSolves:
      'Gig workers lose income during severe disruptions while facing slow manual claim reviews; insurers simultaneously need reliable detection of coordinated or anomalous claims.',
    whatIBuilt:
      'Built the full-stack MERN platform, Socket.IO live claim status pipeline, Redis caching, and the Python ML fraud-detection service using DBSCAN, Isolation Forest, Random Forest, and XGBoost alongside Gemini claim summaries.',
    chapters: [
      {
        title: 'Problem & User Needs',
        body: 'Independent delivery and platform workers need fast, transparent payouts when external disruptions hit, without multi-week paperwork.',
      },
      {
        title: 'Parametric Insurance Workflow',
        body: 'Policies define clear trigger conditions so eligible disruptions route into automated screening rather than manual bottlenecks.',
      },
      {
        title: 'ML Fraud Detection',
        body: 'Combines DBSCAN clustering and Isolation Forest for unsupervised anomaly detection with Random Forest and XGBoost classifiers for structured fraud scoring.',
      },
      {
        title: 'Real-Time Claim Updates',
        body: 'Socket.IO streams claim state transitions—submitted, screened, approved, or flagged—directly to worker and reviewer interfaces.',
      },
      {
        title: 'Risk Assessment, Limitations & Future Work',
        body: 'Risk tiers adapt to disruption patterns. Current ML models are trained on curated/synthetic scenarios pending live insurer telemetry.',
      },
    ],
    architecture: {
      caption: 'Fig. 05 · GigSure Parametric Claim & ML Fraud Detection Flow',
      nodes: [
        { id: 'worker', label: 'Worker Client', sub: 'React · Socket.IO', x: 30, y: 110 },
        { id: 'api', label: 'Node / Express', sub: 'Policy & Claims API', x: 210, y: 110 },
        { id: 'redis', label: 'Redis Cache', sub: 'Triggers & State', x: 390, y: 45 },
        { id: 'ml', label: 'Python ML Engine', sub: 'DBSCAN · IF · XGBoost', x: 390, y: 175 },
        { id: 'gemini', label: 'Gemini Summary', sub: 'Claim Explanation', x: 575, y: 110 },
        { id: 'db', label: 'MongoDB', sub: 'Claims Ledger', x: 755, y: 110 },
      ],
      edges: [
        ['worker', 'api'],
        ['api', 'redis'],
        ['api', 'ml'],
        ['ml', 'gemini'],
        ['gemini', 'db'],
      ],
    },
    technicalDecisions: [
      'Isolated the Python Scikit-learn / XGBoost inference service from the Node.js API layer.',
      'Layered unsupervised (DBSCAN, Isolation Forest) and supervised (Random Forest, XGBoost) models for broader anomaly coverage.',
      'Used Socket.IO for live claim state updates without client polling.',
    ],
    challenges: [
      'Tuning decision thresholds on imbalanced fraud scenarios to minimize false positives on genuine workers.',
      'Keeping end-to-end claim evaluation responsive when combining ML scoring and LLM summaries.',
    ],
    statusTable: [
      { item: 'MERN policy & claim workflow', status: 'Implemented' },
      { item: 'Python ML pipeline (DBSCAN, Isolation Forest, Random Forest, XGBoost)', status: 'Implemented' },
      { item: 'Socket.IO real-time claim updates & Redis caching', status: 'Implemented' },
      { item: 'Gemini claim risk explanation', status: 'Implemented' },
      { item: 'Live external weather/telematics API webhooks', status: 'Planned' },
      { item: 'Production payment & KYC integration', status: 'Planned' },
    ],
    links: {
      github: 'https://github.com/saavi122/GigSure',
      live: 'https://gig-sure-ten.vercel.app/',
      video: 'https://drive.google.com/file/d/1ypKR-iaWi3OuEAZ2WjaxiXjPjpZJAECR/view?usp=drive_link',
    },
  },
  {
    slug: 'dayzero',
    index: '03',
    flagship: false,
    statusLabel: 'Built',
    category: 'Full Stack / Applied AI',
    title: 'DayZero',
    tagline: 'Experience work before day one.',
    stack: ['React', 'Flask', 'MongoDB', 'Gemini'],
    slide: {
      title: 'DayZero',
      image: '/assets/slides/dayzero.jpg',
      background: '#DAD6CE',
      color: '#0D0C0E',
      imageScale: 1.04,
      alt: 'DayZero work simulation dashboard and candidate evaluation interface',
    },
    whatItIs:
      'DayZero is a technical hiring simulation platform where candidates complete realistic day-one engineering scenarios while recruiters review GitHub signals and Gemini-powered evaluations.',
    problemItSolves:
      'Resumes and abstract algorithmic trivia rarely show how a candidate actually reads requirements, reasons about trade-offs, and ships solutions.',
    whatIBuilt:
      'Developed the React candidate simulation interface and recruiter dashboard, Flask REST API with MongoDB persistence, GitHub repository analytics, and Gemini evaluation prompts.',
    chapters: [
      {
        title: 'The Hiring Problem',
        body: 'Traditional screening overlooks practical engineering judgment in favor of rote puzzle recall.',
      },
      {
        title: 'Candidate Simulation',
        body: 'Structured, role-specific tasks mirror realistic day-one deliverables.',
      },
      {
        title: 'Recruiter Dashboard & GitHub Analytics',
        body: 'Combines submission artifacts with GitHub repository and commit signals in one review workspace.',
      },
      {
        title: 'Candidate Evaluation & Gemini Insights',
        body: 'Generates rubric-aligned strengths, gaps, and targeted follow-up questions.',
      },
    ],
    architecture: {
      caption: 'Fig. 06 · DayZero Simulation & Evaluation Flow',
      nodes: [
        { id: 'ui', label: 'React Client', sub: 'Simulation & Review', x: 40, y: 110 },
        { id: 'flask', label: 'Flask API', sub: 'Auth & Workflows', x: 250, y: 110 },
        { id: 'gh', label: 'GitHub Analytics', sub: 'Repo Signals', x: 470, y: 45 },
        { id: 'gemini', label: 'Gemini Evaluator', sub: 'Rubric Insights', x: 470, y: 175 },
        { id: 'mongo', label: 'MongoDB', sub: 'Submissions', x: 690, y: 110 },
      ],
      edges: [
        ['ui', 'flask'],
        ['flask', 'gh'],
        ['flask', 'gemini'],
        ['gh', 'mongo'],
        ['gemini', 'mongo'],
      ],
    },
    technicalDecisions: [
      'Used Flask for rapid Python backend iteration and clean prompt orchestration.',
      'Constrained Gemini evaluation output to explicit rubric dimensions.',
    ],
    challenges: [
      'Designing realistic simulation prompts completable within a focused session.',
      'Grounding LLM insights in concrete submission evidence.',
    ],
    statusTable: [
      { item: 'Candidate simulation & recruiter dashboard', status: 'Implemented' },
      { item: 'Flask + MongoDB API & GitHub analytics', status: 'Implemented' },
      { item: 'Gemini-powered rubric insights', status: 'Implemented' },
      { item: 'Sandboxed container code execution runner', status: 'Planned' },
    ],
    links: {
      github: 'https://github.com/saavi122/DayZero',
      live: 'https://day-zero-pi.vercel.app/',
      video: 'https://drive.google.com/file/d/1oMdXHxIXOPudzx5aYbw0kTThxZxubGmi/view?usp=drive_link',
    },
  },
  {
    slug: 'pulsebridge',
    index: '04',
    flagship: false,
    ongoing: true,
    statusLabel: 'In progress',
    category: 'AI Product / Social Impact',
    title: 'PulseBridge',
    tagline: 'Making student support more accessible and privacy-conscious.',
    stack: ['{STACK_PRIMARY}', '{STACK_BACKEND}', '{STACK_AI}', '{STACK_DB}'],
    slide: {
      title: 'PulseBridge',
      image: '/assets/slides/pulsebridge.jpg',
      background: '#D8CFC4',
      color: '#0D0C0E',
      imageScale: 1.04,
      alt: 'PulseBridge student wellbeing platform with private AI companion',
    },
    whatItIs:
      'PulseBridge is an ongoing privacy-conscious student wellbeing platform designed around four role-separated portals, mood tracking, an AI companion, and counsellor/welfare workflows.',
    problemItSolves:
      'Students often avoid campus support because of stigma, fragmented resources, and uncertainty over who can view personal disclosures.',
    whatIBuilt:
      'Currently designing and building the four-portal architecture, privacy-first boundary model, mood-tracking flows, and AI companion experience. Stack and module details are being updated as milestones ship.',
    chapters: [
      {
        title: 'User Problem',
        body: 'Support systems fall short when students do not trust the privacy boundary between self-reflection and institutional reporting.',
      },
      {
        title: 'Four-Portal Architecture',
        body: 'Separates Student, Counsellor, Welfare, and Admin surfaces with explicit role boundaries.',
      },
      {
        title: 'AI Companion & Mood Tracking',
        body: 'Provides calm, private check-ins and longitudinal mood visibility controlled by the student.',
      },
      {
        title: 'Privacy-First Counsellor & Welfare Workflows',
        body: 'Ensures only consented, opt-in summaries reach counsellor and welfare triage queues.',
      },
    ],
    architecture: {
      caption: 'Fig. 07 · PulseBridge Four-Portal Conceptual Flow (In Progress)',
      nodes: [
        { id: 'student', label: 'Student Portal', sub: 'Mood & Companion', x: 40, y: 110 },
        { id: 'rbac', label: 'Privacy Boundary', sub: 'Consent & Roles', x: 260, y: 110 },
        { id: 'ai', label: 'AI Companion', sub: 'Private Check-In', x: 480, y: 45 },
        { id: 'care', label: 'Counsellor & Welfare', sub: 'Opt-in Workflows', x: 480, y: 175 },
        { id: 'data', label: 'Scoped Storage', sub: '{DATA_LAYER}', x: 700, y: 110 },
      ],
      edges: [
        ['student', 'rbac'],
        ['rbac', 'ai'],
        ['rbac', 'care'],
        ['ai', 'data'],
        ['care', 'data'],
      ],
    },
    technicalDecisions: [
      'Enforcing strict separation between private student logs and counsellor/welfare views.',
      'Designing low-stimulation, calm editorial UI states for sensitive contexts.',
    ],
    challenges: [
      'Balancing empathetic AI companion responses with clear safety boundaries.',
      'Keeping consent controls transparent without adding friction.',
    ],
    statusTable: [
      { item: 'Four-portal architecture & privacy boundary spec', status: 'Implemented' },
      { item: 'Core student portal & mood-tracking flows', status: 'In progress' },
      { item: 'AI companion & counsellor/welfare workflows', status: 'In progress' },
      { item: '{FEATURE_AUTH_OR_SSO}', status: 'Planned' },
      { item: '{FEATURE_ENCRYPTION}', status: 'Planned' },
    ],
    links: {
      github: 'https://github.com/saavi122/PulseBridge',
      live: '',
    },
  },
];

export function getProjectBySlug(slug?: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
