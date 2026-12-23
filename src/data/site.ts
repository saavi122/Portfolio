export interface Discipline {
  index: string;
  title: string;
  subtitle: string;
  layerIndex: number;
}

export const SITE_META = {
  brand: 'SAAVI.',
  name: 'Saavi Kotadia',
  roleLabel: 'SOFTWARE, ML & LLM ENGINEERING · B.TECH CSE (AI & ML)',
  tagline: 'Engineering Intelligence. Building Possibilities.',
  intro:
    "I'm a Computer Science Engineering student specializing in AI & ML, passionate about software engineering, intelligent systems, scalable full-stack applications, and meaningful digital experiences.",
  nowBuilding: 'PulseBridge · in progress',
  quote: {
    prefix: 'MY LIMITS ARE MINE TO ',
    highlight: 'BREAK',
    suffix: '.',
  },
  links: {
    github: 'https://github.com/saavi122',
    linkedin: 'https://www.linkedin.com/in/saavi-kotadia-47475632b/',
    leetcode: 'https://leetcode.com/u/saavikotadia/',
    email: 'kotadiasaavi2811@gmail.com',
    resume: 'https://drive.google.com/file/d/1zEtEstudBqDKBG_DC5cX5Sdnxqqqh8h8/view?usp=drive_link',
  },
  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'projects', label: 'Projects' },
    { id: 'expertise', label: 'Expertise' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' },
  ],
  disciplines: [
    {
      index: '01',
      title: 'MACHINE LEARNING',
      subtitle: 'Models · Data · Prediction',
      layerIndex: 1,
    },
    {
      index: '02',
      title: 'AI & LLM ENGINEERING',
      subtitle: 'LLMs · RAG · GenAI',
      layerIndex: 2,
    },
    {
      index: '03',
      title: 'FULL-STACK DEVELOPMENT',
      subtitle: 'React · Node · Databases',
      layerIndex: 3,
    },
    {
      index: '04',
      title: 'SOFTWARE ENGINEERING',
      subtitle: 'Java · DSA · Architecture',
      layerIndex: 4,
    },
  ] satisfies Discipline[],
  highlights: [
    '500+ DSA Problems Solved',
    'Software, AI/ML & Full-Stack Projects',
    'LinkedIn CoachIn 2026',
    'Hackathon Achievements',
  ],
  techStrip: [
    'JAVA',
    'PYTHON',
    'C++',
    'REACT',
    'NODE.JS',
    'PYTHON ML',
    'RAG',
    'MONGODB',
    'QDRANT',
  ],
};

export const ABOUT_DATA = {
  sectionLabel: 'THE PERSON BEHIND THE CODE',
  heading: 'Restrained form, relentless depth.',
  pullQuote:
    'Good ML engineering feels quiet on the surface—every retrieval step, model boundary, and interface earns its place.',
  paragraphs: [
    'I am a B.Tech Computer Science Engineering student specializing in Artificial Intelligence & Machine Learning (CGPA 8.57 / 10), focused on software engineering, ML, and LLM systems—shipping complete, reliable products.',
    'What drew me to machine learning and language models is the craft of turning messy, ambiguous real-world signals into structured reasoning—whether that means indexing repository history into vector spaces, detecting anomalous claims, or designing privacy-conscious AI companions.',
    'I aim to be the kind of engineer who bridges research intuition and production rigor: comfortable tuning embeddings, reranking pipelines, and anomaly classifiers, and equally comfortable building the APIs and interfaces that put them in people’s hands.',
  ],
  details: [
    { label: 'Degree', value: 'B.Tech CSE (AI & Machine Learning)' },
    { label: 'Direction', value: 'Software Engineering · ML & LLM Systems · Full-Stack' },
    { label: 'Practice', value: '500+ Algorithmic Problems · System Design' },
    { label: 'Principle', value: 'Measurable signal, clean abstractions, honest scope' },
  ],
};

export const BEYOND_CODE_DATA = {
  sectionLabel: 'BEYOND CODE',
  heading: 'Quiet discipline, sharp resolve.',
  lead: 'Outside repositories and model pipelines, my creative instincts are shaped by minimal Japanese aesthetics, editorial restraint, and stories built on persistence.',
  pillars: [
    {
      index: 'I',
      title: 'Asta-Inspired Persistence',
      body: 'In a field moving as fast as ML and LLMs, steady daily repetition—reading papers, debugging edge cases, solving one more problem—turns ambition into capability.',
    },
    {
      index: 'II',
      title: 'Editorial & Anime Sensibility',
      body: 'Drawn to monochrome restraint, deliberate pacing, and composed intensity—qualities that inform how I compose typography, motion, and spatial hierarchy.',
    },
    {
      index: 'III',
      title: 'Visual Craft',
      body: 'Studying how light, negative space, and proportion shape attention before a single line of text is read.',
    },
  ],
};

export const CONTACT_DATA = {
  sectionLabel: 'CLOSING CHAPTER',
  heading: "Let's build together.",
  subcopy:
    'Open to ML / LLM engineering internships, software engineering roles, and thoughtful collaborations.',
  signOff: 'End of story — or the start of our next build.',
};
