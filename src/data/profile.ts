export interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

export interface TimelineEntry {
  date: { en: string; te: string };
  role: { en: string; te: string };
  co: string;
  meta: { en: string; te: string };
  edu?: boolean;
  text: { en: string; te: string };
  tags: string[];
}

export interface FaqEntry {
  q: string;
  a: string;
}

export interface NoteArticle {
  slug: string;
  cover: string;
  title: string;
  description: string;
  date: string;
  minutes: number;
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
  body: string[];
}

export const SOCIALS: SocialLink[] = [
  { label: 'GitHub', icon: 'fa-brands fa-github', url: 'https://github.com/Gundavenkatasai' },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin-in', url: 'https://www.linkedin.com/in/gunda-venkatasai/' },
  { label: 'LeetCode', icon: 'fa-solid fa-code', url: 'https://leetcode.com/u/Gundasai05/' },
  { label: 'WhatsApp', icon: 'fa-brands fa-whatsapp', url: 'https://wa.me/919963039884' },
];

export const CONTACT_INFO = {
  email: 'venkatasaigunda82@gmail.com',
  phone: '+91 9963039884',
  whatsappUrl: 'https://wa.me/919963039884',
  cvUrl: '/documents/Gunda_Venkata_Sai_CV.pdf',
};

export const HERO_TAPES = {
  a: ['MERN Stack', 'TypeScript', 'FastAPI', 'Gemini & LLMs', 'Socket.IO', 'WebRTC'],
  b: ['Build', 'Solve', 'Ship', 'Engineer', 'Architect', 'Optimize'],
};

export const STATS_COUNTS = [250, 240, 26];

export type SkillKey =
  | 'react'
  | 'typescript'
  | 'nodejs'
  | 'express'
  | 'mongodb'
  | 'postgresql'
  | 'fastapi'
  | 'python'
  | 'javascript'
  | 'tailwind'
  | 'cpp'
  | 'java'
  | 'vite'
  | 'gsap'
  | 'socketio'
  | 'webrtc'
  | 'gcp'
  | 'prisma'
  | 'mysql'
  | 'git'
  | 'figma'
  | 'vercel';

export const SKILL_ROWS: SkillKey[][] = [
  ['react', 'typescript', 'nodejs', 'express', 'mongodb', 'postgresql', 'fastapi', 'python', 'javascript', 'tailwind'],
  ['cpp', 'java', 'vite', 'gsap', 'socketio', 'webrtc', 'gcp', 'prisma', 'mysql', 'git', 'figma', 'vercel'],
];

export const SKILL_LABELS: Record<SkillKey, string> = {
  react: 'React 19',
  typescript: 'TypeScript',
  nodejs: 'Node.js',
  express: 'Express / Fastify',
  mongodb: 'MongoDB Atlas',
  postgresql: 'PostgreSQL',
  fastapi: 'FastAPI',
  python: 'Python',
  javascript: 'JavaScript',
  tailwind: 'Tailwind CSS',
  cpp: 'C++ / STL',
  java: 'Java',
  vite: 'Vite',
  gsap: 'GSAP',
  socketio: 'Socket.IO',
  webrtc: 'WebRTC',
  gcp: 'Google Cloud',
  prisma: 'Prisma',
  mysql: 'MySQL',
  git: 'Git & GitHub',
  figma: 'Figma',
  vercel: 'Vercel',
};

export const SERVICE_ICONS = [
  'fa-solid fa-layer-group',
  'fa-solid fa-brain',
  'fa-solid fa-bolt',
  'fa-solid fa-terminal',
];

export const TIMELINE: TimelineEntry[] = [
  {
    date: { en: 'Jan 2026', te: 'జనవరి 2026' },
    role: { en: 'Smart-Audit AI · HackSmart Finalist', te: 'Smart-Audit AI · హ్యాక్‌స్మార్ట్ ఫైనలిస్ట్' },
    co: 'Battery Smart × AWS',
    meta: { en: 'Live AI QA Deployment', te: 'లైవ్ AI QA డిప్లాయ్‌మెంట్' },
    text: {
      en: 'Built an AI quality assurance dashboard analyzing 100+ daily support calls with Deepgram multilingual speech-to-text, sentiment scoring, and 10+ live SOP compliance metrics.',
      te: 'రోజుకు 100+ కస్టమర్ సపోర్ట్ కాల్స్‌ను Deepgram స్పీచ్-టు-టెక్స్ట్, సెంటిమెంట్ అనాలిసిస్ మరియు 10+ మెట్రిక్స్‌తో విశ్లేషించే AI QA డ్యాష్‌బోర్డ్ నిర్మించాను.',
    },
    tags: ['React', 'Deepgram AI', 'Tailwind CSS', 'AWS'],
  },
  {
    date: { en: 'May 2025 — Dec 2025', te: 'మే 2025 — డిసెంబర్ 2025' },
    role: { en: 'Google Cloud Arcade Participant', te: 'గూగుల్ క్లౌడ్ ఆర్కేడ్ పార్టిసిపెంట్' },
    co: 'Google Cloud Platform (GCP)',
    meta: { en: '240+ Cloud Labs · IAM & Architecture', te: '240+ క్లౌడ్ ల్యాబ్స్ · IAM & ఆర్కిటెక్చర్' },
    text: {
      en: 'Completed 240+ hands-on Google Cloud Arcade labs covering GCP infrastructure, IAM security policies, VPC networking, and scalable cloud deployment pipelines.',
      te: 'క్లౌడ్ ఇన్‌ఫ్రాస్ట్రక్చర్, IAM సెక్యూరిటీ, నెట్‌వర్కింగ్ మరియు స్కేలబుల్ డిప్లాయ్‌మెంట్లపై 240+ ప్రాక్టికల్ Google Cloud ల్యాబ్‌లు పూర్తి చేశాను.',
    },
    tags: ['Google Cloud', 'IAM', 'Cloud Networking'],
  },
  {
    date: { en: 'Sep 2025', te: 'సెప్టెంబర్ 2025' },
    role: { en: 'OCI Generative AI Professional', te: 'OCI జనరేటివ్ AI ప్రొఫెషనల్' },
    co: 'Oracle Cloud Infrastructure',
    meta: { en: 'Verified Certification', te: 'సర్టిఫైడ్ ప్రొఫెషనల్' },
    text: {
      en: 'Certified in Oracle Cloud Generative AI — LLM orchestration, semantic retrieval, RAG architectures, and production AI safety patterns.',
      te: 'Oracle Cloud జనరేటివ్ AI లో సర్టిఫికేషన్ — LLM ఆర్కెస్ట్రేషన్, RAG పైప్‌లైన్లు మరియు ఎంటర్‌ప్రైజ్ AI సిస్టమ్స్.',
    },
    tags: ['Oracle OCI', 'Generative AI', 'RAG'],
  },
  {
    date: { en: 'Jun 2025 — Jul 2025', te: 'జూన్ 2025 — జూలై 2025' },
    role: { en: 'C++ DSA & OOP Intensive', te: 'C++ DSA & OOP ట్రైనింగ్' },
    co: 'CSEPathshala',
    meta: { en: '250+ LeetCode & GFG Problems', te: '250+ LeetCode & GFG సమస్యలు' },
    text: {
      en: 'Strengthened algorithmic problem solving across arrays, trees, graphs, dynamic programming, recursion, and time/space complexity optimization.',
      te: 'Arrays, Trees, Graphs, Dynamic Programming మరియు టైమ్/స్పేస్ కాంప్లెక్సిటీ ఆప్టిమైజేషన్‌లో 250+ DSA సమస్యలు పరిష్కరించాను.',
    },
    tags: ['C++', 'STL', 'Algorithms', 'OOP'],
  },
  {
    date: { en: 'Apr 2025 — Jul 2025', te: 'ఏప్రిల్ 2025 — జూలై 2025' },
    role: { en: 'Database Admin (SQL & NoSQL) & Networks', te: 'డేటాబేస్ అడ్మిన్ (SQL & NoSQL) & నెట్‌వర్క్స్' },
    co: 'MongoDB & NPTEL',
    meta: { en: 'Dual Technical Certifications', te: 'డ్యూయల్ టెక్నికల్ సర్టిఫికేషన్స్' },
    text: {
      en: 'Earned MongoDB NoSQL Database Administration (alongside relational SQL training) and NPTEL Advanced Computer Networks certifications covering indexing, transactions, and protocols.',
      te: 'MongoDB అడ్వాన్స్‌డ్ NoSQL/SQL డేటాబేస్ అడ్మినిస్ట్రేషన్ మరియు NPTEL అడ్వాన్స్‌డ్ కంప్యూటర్ నెట్‌వర్క్స్ సర్టిఫికేషన్స్ సాధించాను.',
    },
    tags: ['MongoDB', 'PostgreSQL', 'Computer Networks'],
  },
  {
    date: { en: 'Aug 2023 — 2027', te: 'ఆగస్టు 2023 — 2027' },
    role: { en: 'B.Tech Computer Science & Engineering', te: 'B.Tech కంప్యూటర్ సైన్స్ & ఇంజనీరింగ్' },
    co: 'Lovely Professional University',
    meta: { en: 'Phagwara, Punjab · CGPA 7.72', te: 'ఫగ్వాడా, పంజాబ్ · CGPA 7.72' },
    edu: true,
    text: {
      en: 'Core CS curriculum in Data Structures, DBMS, OS, Networks & OOP. Prior academics: Sr. Junior College, Guntur (Intermediate PCM 94.8%) & Geethanjali High School (SSC 10.0 GPA).',
      te: 'Data Structures, DBMS, OS, Computer Networks & OOP లో స్ట్రాంగ్ ఫౌండేషన్. ఇంటర్మీడియట్ (Sr. జూనియర్ కాలేజ్, గుంటూరు): 94.8% · SSC (వినుకొండ): 10.0 GPA.',
    },
    tags: ['CGPA 7.72', '94.8% Inter', '10.0 SSC'],
  },
];

export const FAQS: Record<'en' | 'te', FaqEntry[]> = {
  en: [
    {
      q: 'What roles are you currently looking for?',
      a: 'I am open to Software Engineering (SDE), Full-Stack MERN/TypeScript, and AI Systems internships or full-time roles across India and remote global teams.',
    },
    {
      q: 'What is your strongest production tech stack?',
      a: 'React 19, TypeScript, Vite, Tailwind CSS on the frontend paired with Node.js (Express/Fastify), Python (FastAPI), MongoDB Atlas, PostgreSQL/Prisma, Socket.IO, and WebRTC.',
    },
    {
      q: 'How do you handle AI reliability and hallucinations in your apps?',
      a: 'In InterviewAI, I paired a deterministic 100-point ATS rules engine with strict schema validation that rejects invented metrics, plus multi-provider fallback routing (Gemini -> Groq -> OpenAI) with timeouts and exponential backoff.',
    },
    {
      q: 'Have you built real-time and payment-integrated systems?',
      a: 'Yes. PizzaCraft synchronizes 4 order stages across 2 admin dashboards via Socket.IO with server-side Razorpay price & GST verification, while LPU Live uses Socket.IO + WebRTC/PeerJS to cut P2P messaging latency by ~40%.',
    },
    {
      q: 'What are your CS fundamentals and cloud credentials?',
      a: '250+ DSA problems solved on LeetCode & GeeksforGeeks, 240+ Google Cloud Arcade labs (IAM, networking, deployments), Oracle Cloud Generative AI Professional, MongoDB SQL/NoSQL, and NPTEL Advanced Computer Networks.',
    },
  ],
  te: [
    {
      q: 'ప్రస్తుతం మీరు ఎలాంటి జాబ్/ఇంటర్న్‌షిప్ అవకాశాల కోసం చూస్తున్నారు?',
      a: 'Software Engineer (SDE), Full-Stack MERN/TypeScript, మరియు AI Systems Engineering లో ఫుల్-టైమ్ లేదా ఇంటర్న్‌షిప్ అవకాశాల కోసం (భారతదేశం & రిమోట్ టీమ్స్) సిద్ధంగా ఉన్నాను.',
    },
    {
      q: 'మీ ప్రధాన టెక్ స్టాక్ ఏంటి?',
      a: 'ఫ్రంట్‌ఎండ్‌లో React 19, TypeScript, Vite, Tailwind CSS; బ్యాక్‌ఎండ్‌లో Node.js (Express/Fastify), Python (FastAPI), MongoDB Atlas, PostgreSQL/Prisma, Socket.IO మరియు WebRTC నా ప్రధాన స్టాక్.',
    },
    {
      q: 'AI ప్రాజెక్టులలో హాలోసినేషన్లు రాకుండా ఎలా కంట్రోల్ చేశారు?',
      a: 'InterviewAI లో 100-పాయింట్ల డిటర్మినిస్టిక్ ATS రూల్స్ ఇంజిన్ + AI రెజ్యూమేలలో లేని మెట్రిక్స్‌ను తిరస్కరించే వ్యాలిడేషన్, మరియు Gemini/Groq/OpenAI ఫాల్‌బ్యాక్ రౌటింగ్‌తో ఎక్స్‌పోనెన్షియల్ బ్యాక్‌ఆఫ్ పెట్టాను.',
    },
    {
      q: 'రియల్-టైమ్ & పేమెంట్ ఇంటిగ్రేషన్ అనుభవం ఉందా?',
      a: 'అవును. PizzaCraft లో Socket.IO తో 2 అడ్మిన్ డ్యాష్‌బోర్డ్‌ల మధ్య రియల్-టైమ్ ఆర్డర్ ట్రాకింగ్ & సర్వర్-సైడ్ Razorpay వెరిఫికేషన్, LPU Live లో Socket.IO + WebRTC/PeerJS తో ~40% లేటెన్సీ తగ్గించాను.',
    },
    {
      q: 'DSA మరియు క్లౌడ్ సర్టిఫికేషన్ వివరాలు ఏమిటి?',
      a: 'LeetCode & GFG లో 250+ DSA సమస్యలు, 240+ Google Cloud Arcade ల్యాబ్స్, Oracle Cloud Generative AI Professional, MongoDB SQL/NoSQL, మరియు NPTEL అడ్వాన్స్‌డ్ కంప్యూటర్ నెట్‌వర్క్స్ సర్టిఫికేషన్లు ఉన్నాయి.',
    },
  ],
};

export const NOTES: Record<'en' | 'te', NoteArticle[]> = {
  en: [
    {
      slug: 'multi-portal-pizzacraft-razorpay',
      cover: '/notes/razorpay-sync.webp',
      title: 'Multi-Portal Order Sync & Server-Side Razorpay Verification in PizzaCraft',
      description:
        'Coordinating Customer, Admin, and Super Admin portals over Socket.IO with atomic Razorpay signature verification, configured 8% GST calculation, and Vercel serverless + MongoDB Atlas.',
      date: '2025-12-10',
      minutes: 4,
      tags: ['Full-Stack', 'MERN & Razorpay'],
      repoUrl: 'https://github.com/Gundavenkatasai/pizza_craft',
      liveUrl: 'https://pizza-craft-1zi3.vercel.app/',
      body: [
        'Never trust cart totals coming from the browser. In PizzaCraft, the client submits item IDs and customizations, while the Express backend recalculates authoritative menu prices across 105+ items, applies the configured 8% demo GST tax rate, and generates the Razorpay order.',
        'On payment callback, HMAC-SHA256 signature verification executes server-side before an order transitions into the live kitchen pipeline.',
        'Using room-scoped Socket.IO events, all 4 order stages synchronize instantaneously across the customer tracker and two admin dashboards without polling.',
      ],
    },
    {
      slug: 'deterministic-ats-multi-llm-fallback',
      cover: '/notes/ats-architecture.webp',
      title: 'Engineering a 100-Point Deterministic ATS Engine Without LLM Hallucinations',
      description:
        'How InterviewAI blends a 20+ rule scoring rubric, 4-platform job deduplication, anti-hallucination guardrails, and Gemini/Groq/OpenAI fallback routing.',
      date: '2025-11-18',
      minutes: 6,
      tags: ['AI Systems', 'Fastify & FastAPI'],
      repoUrl: 'https://github.com/Gundavenkatasai/interviewai',
      body: [
        'Pure LLM ATS checkers often produce inconsistent scores on identical resumes and silently invent impressive percentages when tailoring bullet points. In InterviewAI, scoring and tailoring are strictly decoupled.',
        'First, a deterministic TypeScript + Python NLP scoring engine evaluates resumes across 7 weighted categories and 20+ verifiable rules (keyword density, section structure, measurable impact, role seniority fit) to compute a reproducible 100-point score.',
        'Second, job ingestion merges listings from LinkedIn, Indeed, Google Jobs, and Internshala using normalized company-title fingerprints so duplicate postings never clutter the user feed.',
        'Third, before any AI-tailored bullet reaches the UI, a numeric-claim diff validator compares generated text against the original parsed PDF/DOCX resume and rejects invented metrics. LLM calls run through primary and fallback providers with strict timeouts, retries, and exponential backoff.',
      ],
    },
    {
      slug: 'realtime-webrtc-socketio-lpulive',
      cover: '/notes/webrtc-latency.webp',
      title: 'Cutting Peer-to-Peer Chat Latency by ~40% with Socket.IO & WebRTC',
      description:
        'Inside LPU Live: JWT-secured REST endpoints, online presence tracking, and direct WebRTC PeerJS data channels for campus-scale messaging.',
      date: '2025-09-12',
      minutes: 5,
      tags: ['Real-Time', 'WebRTC & Socket.IO'],
      repoUrl: 'https://github.com/Gundavenkatasai/lpulive',
      liveUrl: 'https://lpunow.vercel.app/',
      body: [
        'University messaging spikes during class breaks and project deadlines. Relying solely on server-relayed WebSockets increases round-trip latency when two active students are chatting continuously.',
        'LPU Live uses Socket.IO for presence state, typing indicators, delivery/read receipts, and fallback message delivery, while establishing direct PeerJS/WebRTC peer connections between active online sessions—cutting perceived latency by ~40%.',
        'Every REST endpoint and socket handshake is gated behind JWT authentication tied to university registration numbers, ensuring session isolation and clean state recovery across reloads.',
      ],
    },
  ],
  te: [
    {
      slug: 'multi-portal-pizzacraft-razorpay',
      cover: '/notes/razorpay-sync.webp',
      title: 'PizzaCraft లో మల్టీ-పోర్టల్ సింక్ & Razorpay సర్వర్ వెరిఫికేషన్',
      description:
        'Customer, Admin, Super Admin పోర్టల్స్ మధ్య Socket.IO లైవ్ ఆర్డర్ ట్రాకింగ్ & కాన్ఫిగర్ చేసిన 8% డెమో GST సర్వర్-సైడ్ చెక్‌అవుట్.',
      date: '2025-12-10',
      minutes: 4,
      tags: ['ఫుల్-స్టాక్', 'MERN & Razorpay'],
      repoUrl: 'https://github.com/Gundavenkatasai/pizza_craft',
      liveUrl: 'https://pizza-craft-1zi3.vercel.app/',
      body: [
        'బ్రౌజర్ నుండి వచ్చే ధరలను ఎప్పుడూ నమ్మకూడదు. PizzaCraft బ్యాక్‌ఎండ్ 105+ ఐటమ్స్ ధరలను సర్వర్‌లోనే లెక్కించి, కాన్ఫిగర్ చేసిన 8% డెమో GST కలిపి Razorpay ఆర్డర్ క్రియేట్ చేస్తుంది.',
        'పేమెంట్ సక్సెస్ అయిన తర్వాత HMAC-SHA256 సిగ్నేచర్ వెరిఫికేషన్ పూర్తయితేనే 4 ఆర్డర్ స్టేజ్‌లు Socket.IO ద్వారా కస్టమర్ మరియు 2 అడ్మిన్ డ్యాష్‌బోర్డ్‌లలో లైవ్‌లో అప్‌డేట్ అవుతాయి.',
      ],
    },
    {
      slug: 'deterministic-ats-multi-llm-fallback',
      cover: '/notes/ats-architecture.webp',
      title: 'LLM హాలోసినేషన్ లేని 100-పాయింట్ డిటర్మినిస్టిక్ ATS ఇంజిన్ నిర్మాణం',
      description:
        'InterviewAI లో 20+ రూల్స్ స్కోరింగ్, 4-ప్లాట్‌ఫామ్ జాబ్ డిడూప్లికేషన్, మరియు Gemini/Groq/OpenAI ఫాల్‌బ్యాక్ రౌటింగ్ ఎలా పనిచేస్తాయో పూర్తి వివరణ.',
      date: '2025-11-18',
      minutes: 6,
      tags: ['AI సిస్టమ్స్', 'Fastify & FastAPI'],
      repoUrl: 'https://github.com/Gundavenkatasai/interviewai',
      body: [
        'సాధారణ LLM ATS టూల్స్ ఒకే రెజ్యూమేకు వేర్వేరు స్కోర్లు ఇస్తాయి మరియు లేని నంబర్లను సృష్టిస్తాయి. InterviewAI లో స్కోరింగ్ మరియు AI టైలరింగ్ పూర్తిగా వేరుగా ఉంటాయి.',
        '7 కేటగిరీలలో 20+ డిటర్మినిస్టిక్ రూల్స్‌తో ప్రతిసారి ఖచ్చితమైన 100-పాయింట్ స్కోరు వస్తుంది. AI మార్పులు చేసినప్పుడు అసలు PDF/DOCX లో లేని కొత్త మెట్రిక్స్ ఉంటే వ్యాలిడేటర్ వాటిని బ్లాక్ చేస్తుంది.',
        'LinkedIn, Indeed, Google Jobs, Internshala నుండి వచ్చే జాబ్స్‌ను నార్మలైజ్ చేసి డూప్లికేట్స్ తొలగిస్తుంది, మరియు Multi-LLM ఫాల్‌బ్యాక్ రౌటింగ్‌తో హై అవైలబిలిటీ అందిస్తుంది.',
      ],
    },
    {
      slug: 'realtime-webrtc-socketio-lpulive',
      cover: '/notes/webrtc-latency.webp',
      title: 'Socket.IO & WebRTC తో చాట్ లేటెన్సీని ~40% ఎలా తగ్గించాను',
      description:
        'LPU Live లో JWT సెక్యూరిటీ, ఆన్‌లైన్ ప్రెజెన్స్, మరియు PeerJS P2P కనెక్షన్ల ఆర్కిటెక్చర్.',
      date: '2025-09-12',
      minutes: 5,
      tags: ['రియల్-టైమ్', 'WebRTC & Socket.IO'],
      repoUrl: 'https://github.com/Gundavenkatasai/lpulive',
      liveUrl: 'https://lpunow.vercel.app/',
      body: [
        'LPU Live లో విద్యార్థులు రిజిస్ట్రేషన్ నంబర్లతో లాగిన్ అయి రియల్-టైమ్ చాట్ చేయగలరు. టైపింగ్ ఇండికేటర్లు, ఆన్‌లైన్ ప్రెజెన్స్ మరియు రీడ్ రసీదుల కోసం Socket.IO వాడాము.',
        'ఇద్దరు యాక్టివ్ యూజర్ల మధ్య నేరుగా WebRTC / PeerJS P2P ఛానెల్ ఏర్పాటు చేయడం ద్వారా సర్వర్ రిలే తగ్గి మెసేజ్ లేటెన్సీ దాదాపు ~40% తగ్గింది.',
      ],
    },
  ],
};
