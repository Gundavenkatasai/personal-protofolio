export type ProjectFilter = 'all' | 'fullstack' | 'ai' | 'realtime' | 'frontend';

export interface ProjectItem {
  id: string;
  isNew?: boolean;
  name: string;
  f: Exclude<ProjectFilter, 'all'>[];
  type: { en: string; te: string };
  desc: { en: string; te: string };
  highlights: { en: string[]; te: string[] };
  stack: string[];
  url?: string;
  codeUrl?: string;
  gallery: string[];
}

export const PROJECT_FILTERS: { key: ProjectFilter; icon: string }[] = [
  { key: 'all', icon: 'fa-solid fa-border-all' },
  { key: 'fullstack', icon: 'fa-solid fa-layer-group' },
  { key: 'ai', icon: 'fa-solid fa-brain' },
  { key: 'realtime', icon: 'fa-solid fa-bolt' },
  { key: 'frontend', icon: 'fa-solid fa-cube' },
];

export const CATEGORY_ICONS: Record<Exclude<ProjectFilter, 'all'>, string> = {
  fullstack: 'fa-solid fa-layer-group',
  ai: 'fa-solid fa-brain',
  realtime: 'fa-solid fa-bolt',
  frontend: 'fa-solid fa-cube',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'interviewai',
    isNew: true,
    name: 'InterviewAI',
    f: ['ai', 'fullstack'],
    type: {
      en: 'AI Career & ATS Platform · Aug – Nov 2025',
      te: 'AI కెరీర్ & ATS ప్లాట్‌ఫామ్ · ఆగ – నవం 2025',
    },
    desc: {
      en: 'AI-powered career intelligence & job aggregation platform featuring a deterministic 100-point ATS scoring engine (20+ rules across 7 categories), 4-platform job deduplication, anti-hallucination resume validation, and multi-LLM fallback routing.',
      te: '20+ రూల్స్‌తో కూడిన 100-పాయింట్ డిటర్మినిస్టిక్ ATS ఇంజిన్, 4-ప్లాట్‌ఫామ్ జాబ్ అగ్రిగేషన్, హాలోసినేషన్ చెక్ & Gemini/Groq/OpenAI ఫాల్‌బ్యాక్ రౌటింగ్‌తో కూడిన AI కెరీర్ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Deterministic 100-pt ATS scoring across 7 evaluation categories',
        'Aggregates & deduplicates jobs from LinkedIn, Indeed, Google Jobs & Internshala',
        'Primary + fallback LLM router with timeouts, retries & exponential backoff',
      ],
      te: [
        '7 కేటగిరీలలో ఖచ్చితమైన 100-పాయింట్ ATS స్కోరింగ్ ఇంజిన్',
        'LinkedIn, Indeed, Google Jobs, Internshala జాబ్ డిడూప్లికేషన్',
        'టైమ్‌అవుట్స్ & ఎక్స్‌పోనెన్షియల్ బ్యాక్‌ఆఫ్‌తో మల్టీ-LLM రౌటర్',
      ],
    },
    stack: ['React 19', 'TypeScript', 'FastAPI', 'Fastify', 'MongoDB', 'Gemini / Groq'],
    codeUrl: 'https://github.com/Gundavenkatasai/interviewai',
    gallery: ['/projects/interviewai.webp'],
  },
  {
    id: 'pizzacraft',
    isNew: true,
    name: 'PizzaCraft',
    f: ['fullstack', 'realtime'],
    type: {
      en: 'Multi-Portal Ordering · Live',
      te: 'మల్టీ-పోర్టల్ ఫుడ్ ఆర్డరింగ్ · లైవ్',
    },
    desc: {
      en: 'Unified full-stack food ordering platform with Customer, Admin, and Super Admin portals, 105+ menu items, 4-stage live Socket.IO order tracking, server-side Razorpay checkout verification, and a configured 8% demo GST calculation.',
      te: 'Customer, Admin & Super Admin పోర్టల్స్, 105+ మెనూ ఐటమ్స్, Socket.IO 4-స్టేజ్ లైవ్ ట్రాకింగ్ మరియు సర్వర్-సైడ్ Razorpay వెరిఫికేషన్ & 8% డెమో GST తో కూడిన ఫుల్-స్టాక్ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Role-based Customer, Admin & Super Admin portals synced via Socket.IO',
        'Server-side Razorpay payment signature verification & configured 8% demo GST',
        'Serverless deployment on Vercel + MongoDB Atlas with automated seed scripts',
      ],
      te: [
        'Socket.IO తో 2 అడ్మిన్ డ్యాష్‌బోర్డ్‌లకు రియల్-టైమ్ ఆర్డర్ సింక్',
        'సర్వర్-సైడ్ Razorpay వెరిఫికేషన్ & 8% డెమో GST క్యాలిక్యులేషన్',
        'Vercel + MongoDB Atlas పై ఆటోమేటెడ్ సీడ్ స్క్రిప్ట్స్‌తో డిప్లాయ్‌మెంట్',
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'MongoDB', 'Razorpay'],
    url: 'https://pizza-craft-1zi3.vercel.app/',
    codeUrl: 'https://github.com/Gundavenkatasai/pizza_craft',
    gallery: ['/projects/pizzacraft-home.webp', '/projects/pizzacraft-admin.webp'],
  },
  {
    id: 'lpulive',
    isNew: true,
    name: 'LPU Live',
    f: ['realtime', 'fullstack'],
    type: {
      en: 'Real-Time Chat & WebRTC · Live',
      te: 'రియల్-టైమ్ చాట్ & WebRTC · లైవ్',
    },
    desc: {
      en: 'Campus real-time messaging platform supporting 100+ registered users with Registration Number login, JWT-secured REST APIs, typing indicators, delivery/read receipts, and direct P2P WebRTC/PeerJS channels.',
      te: '100+ యూజర్ల కోసం JWT సెక్యూరిటీ, టైపింగ్ ఇండికేటర్లు, రీడ్ రసీదులు మరియు WebRTC/PeerJS P2P కనెక్షన్లతో ~40% తక్కువ లేటెన్సీతో కూడిన క్యాంపస్ మెసేజింగ్ యాప్.',
    },
    highlights: {
      en: [
        'WebRTC & PeerJS direct P2P connections cutting message latency by ~40%',
        'JWT authentication securing 10+ REST endpoints & session state',
        'Scalable Socket.IO rooms handling 100+ concurrent user sessions',
      ],
      te: [
        'WebRTC & PeerJS తో మెసేజ్ లేటెన్సీని ~40% తగ్గింపు',
        '10+ REST APIలకు JWT ఆథెంటికేషన్ & సెషన్ ప్రైవసీ',
        '100+ కాంకరెంట్ సెషన్ల కోసం స్కేలబుల్ Socket.IO ఆర్కిటెక్చర్',
      ],
    },
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'WebRTC'],
    url: 'https://lpunow.vercel.app/',
    codeUrl: 'https://github.com/Gundavenkatasai/lpulive',
    gallery: ['/projects/lpulive.webp'],
  },
  {
    id: 'smartaudit',
    isNew: true,
    name: 'Smart-Audit AI',
    f: ['ai', 'frontend'],
    type: {
      en: 'AI Call-Center QA · HackSmart Live',
      te: 'AI కాల్-సెంటర్ QA · హ్యాక్‌స్మార్ట్ లైవ్',
    },
    desc: {
      en: 'Enterprise AI call-center QA dashboard built for the Battery Smart × AWS HackSmart competition—analyzing 100+ daily support calls via Deepgram multilingual transcription, sentiment analysis, and SOP compliance tracking.',
      te: 'Battery Smart × AWS హ్యాకథాన్ కోసం Deepgram స్పీచ్-టు-టెక్స్ట్, సెంటిమెంట్ అనాలిసిస్ & 10+ SOP మెట్రిక్స్‌తో రూపొందించిన AI క్వాలిటీ అస్యూరెన్స్ డ్యాష్‌బోర్డ్.',
    },
    highlights: {
      en: [
        'Automated multilingual speech-to-text & sentiment scoring via Deepgram API',
        'Interactive analytics dashboard tracking 10+ live QA performance KPIs',
        'Google Sheets sync for rapid operational review',
      ],
      te: [
        'Deepgram API తో మల్టీలింగువల్ ట్రాన్స్‌క్రిప్షన్ & సెంటిమెంట్ అనాలిసిస్',
        '10+ పర్ఫార్మెన్స్ మెట్రిక్స్‌తో ఇంటరాక్టివ్ అనలిటిక్స్ డ్యాష్‌బోర్డ్',
        'ఆపరేషన్స్ కోసం Google Sheets API ఆటోమేషన్',
      ],
    },
    stack: ['React 18', 'Vite', 'Tailwind CSS', 'Deepgram API', 'Google Sheets'],
    url: 'https://hacksmart-rho.vercel.app/',
    codeUrl: 'https://github.com/Gundavenkatasai/hacksmart',
    gallery: ['/projects/smartaudit.webp'],
  },
  {
    id: 'auraclinic',
    isNew: true,
    name: 'Aura Health Clinic',
    f: ['fullstack', 'realtime'],
    type: {
      en: 'Clinic Booking + Automation · Live',
      te: 'క్లినిక్ బుకింగ్ & ఆటోమేషన్ · లైవ్',
    },
    desc: {
      en: 'Production-grade outpatient clinic booking system featuring a warm editorial patient portal, JWT-protected clinical admin console, concurrency-safe slot reservations, and automated n8n / Google Calendar / Gmail confirmations.',
      te: 'పేషెంట్ పోర్టల్, అడ్మిన్ కన్సోల్, కాంకరెన్సీ-సేఫ్ స్లాట్ రిజర్వేషన్ మరియు n8n / Google Calendar / Gmail ఆటోమేషన్‌తో కూడిన ఫుల్-స్టాక్ హెల్త్‌కేర్ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Dual Patient & Admin portals with concurrency-safe slot reservation store',
        'Automated booking sync with n8n, Google Sheets, Calendar & Gmail',
        'Editorial patient UI paired with rate-limited clinical console',
      ],
      te: [
        'పేషెంట్ & అడ్మిన్ డ్యూయల్ పోర్టల్స్ + కాంకరెన్సీ-సేఫ్ స్లాట్ బుకింగ్',
        'n8n, Google Calendar, Sheets & Gmail ఇన్‌స్టంట్ కన్ఫర్మేషన్లు',
        'రేట్-లిమిటెడ్ JWT అడ్మిన్ సెక్యూరిటీ',
      ],
    },
    stack: ['TypeScript', 'React', 'Node.js', 'Express', 'n8n', 'Google APIs'],
    url: 'https://aura-clinic-patient.vercel.app/',
    codeUrl: 'https://github.com/Gundavenkatasai/clinic_booking_automation',
    gallery: ['/projects/auraclinic-patient.webp', '/projects/auraclinic-admin.webp'],
  },
  {
    id: 'questionmind',
    isNew: true,
    name: 'QuestionMind AI',
    f: ['ai', 'fullstack'],
    type: {
      en: 'Document Intelligence Service · Live',
      te: 'డాక్యుమెంట్ ఇంటెలిజెన్స్ · లైవ్',
    },
    desc: {
      en: 'Asynchronous document intelligence service that ingests digital/scanned exam PDFs and images, resolves multi-page questions, aligns answer keys, computes confidence scores, and flags uncertain items for review.',
      te: 'డిజిటల్ & స్కాన్ చేసిన PDF/ఇమేజ్ ప్రశ్నపత్రాల నుండి ప్రశ్నలు, ఆప్షన్లు మరియు ఆన్సర్ కీలను వెలికితీసే అసింక్రోనస్ FastAPI డాక్యుమెంట్ ఇంటెలిజెన్స్ ఇంజిన్.',
    },
    highlights: {
      en: [
        'Async FastAPI + Pydantic v2 pipeline handling PDF, PNG & JPG ingestion',
        'Resolves split questions across page boundaries & cross-matches answer keys',
        'Transparent confidence metrics with human-review flagging queue',
      ],
      te: [
        'FastAPI & Pydantic v2 తో PDF/PNG/JPG అసింక్రోనస్ ప్రాసెసింగ్',
        'పేజీల మధ్య విడిపోయిన ప్రశ్నలను & ఆన్సర్ కీలను గుర్తించే పైప్‌లైన్',
        'కాన్ఫిడెన్స్ స్కోరింగ్ & హ్యూమన్-రివ్యూ క్యూ',
      ],
    },
    stack: ['Python', 'FastAPI', 'Pydantic v2', 'OCR', 'React', 'TypeScript'],
    url: 'https://questionmind-ai.vercel.app',
    codeUrl: 'https://github.com/Gundavenkatasai/Document_intelligence_Question_Extraction_Service',
    gallery: ['/projects/questionmind.webp'],
  },
  {
    id: 'piiredaction',
    isNew: true,
    name: 'PII Redaction Engine',
    f: ['ai', 'fullstack'],
    type: {
      en: 'Scaler AI Labs Challenge · Live',
      te: 'స్కేలర్ AI ల్యాబ్స్ ప్రాజెక్ట్ · లైవ్',
    },
    desc: {
      en: 'Privacy-first local .docx redaction engine for corporate documents—detects Indian & global PII (PAN, Aadhaar, DIN, emails, phones, names) via spaCy NER and replaces them with synthetic Faker values while preserving tables and formatting.',
      te: 'కార్పొరేట్ .docx ఫైల్స్ ఫార్మాటింగ్ పాడవకుండా PAN, ఆధార్, DIN, ఈమెయిల్స్ మొదలైన PII ని spaCy NER & Faker తో రీప్లేస్ చేసే ప్రైవసీ-ఫస్ట్ ఇంజిన్.',
    },
    highlights: {
      en: [
        'Detects Aadhaar, PAN, DIN, phone, email, and organization entities',
        'Preserves original Word tables, fonts, and hyperlinks without cloud storage',
        'Exports sanitized .docx alongside full JSON audit map',
      ],
      te: [
        'ఆధార్, PAN, DIN, ఫోన్, ఈమెయిల్ ఎంటిటీల ఖచ్చితమైన గుర్తింపు',
        'టెక్స్ట్ ఫార్మాటింగ్, టేబుల్స్, హైపర్‌లింక్స్ చెదరకుండా లోకల్ రిడాక్షన్',
        'JSON ఆడిట్ మ్యాప్‌తో కూడిన శానిటైజ్డ్ .docx ఎక్స్‌పోర్ట్',
      ],
    },
    stack: ['Python', 'spaCy NER', 'Faker', 'React', 'TypeScript'],
    url: 'https://scalar-sandy.vercel.app',
    codeUrl: 'https://github.com/Gundavenkatasai/-SCALER-AI-LABS',
    gallery: ['/projects/piiredaction.webp'],
  },
  {
    id: 'civicmind',
    isNew: true,
    name: 'CivicMind AI',
    f: ['ai', 'fullstack'],
    type: {
      en: 'Civic Intelligence Platform · Capstone',
      te: 'సివిక్ ఇంటెలిజెన్స్ · క్యాప్‌స్టోన్',
    },
    desc: {
      en: 'Enterprise civic decision-support platform transforming unorganized citizen grievances into actionable intelligence via multilingual semantic classification, cross-encoder duplicate detection, spatial density analysis, and SLA prediction.',
      te: 'పౌర ఫిర్యాదులను మల్టీలింగువల్ సెమాంటిక్ క్లాసిఫికేషన్, డూప్లికేట్ ఇంటెలిజెన్స్ మరియు ML రెజల్యూషన్ ప్రిడిక్షన్‌తో విశ్లేషించే మున్సిపల్ గవర్నెన్స్ AI ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Cross-encoder duplicate grievance detection & multilingual NLP triage',
        'Predictive resolution-time modeling & spatial hotspot analytics',
        'Designed for municipal operations and SLA governance',
      ],
      te: [
        'క్రాస్-ఎన్‌కోడర్ డూప్లికేట్ ఫిర్యాదుల గుర్తింపు & మల్టీలింగువల్ NLP',
        'ప్రిడిక్టివ్ రెజల్యూషన్ టైమ్ & స్పాషియల్ డెన్సిటీ అనలిటిక్స్',
        'మున్సిపల్ ఆపరేషన్స్ కోసం పూర్తిస్థాయి డెసిషన్ సపోర్ట్',
      ],
    },
    stack: ['Python', 'NLP', 'ML', 'FastAPI', 'React'],
    codeUrl: 'https://github.com/Gundavenkatasai/capstoneproject',
    gallery: ['/projects/civicmind.webp'],
  },
  {
    id: 'ktm',
    isNew: true,
    name: 'KTM: Beyond The Ride',
    f: ['frontend'],
    type: {
      en: '3D WebGL Automotive Experience',
      te: '3D WebGL ఆటోమోటివ్ ఎక్స్‌పీరియన్స్',
    },
    desc: {
      en: 'Cinematic, scroll-controlled 3D WebGL product launch experience for the 2026 KTM 1390 Super Duke R & EVO—featuring industrial spotlight reveals, atmospheric smoke, and architectural camera choreography.',
      te: '2026 KTM 1390 Super Duke R & EVO కోసం స్క్రోల్-కంట్రోల్డ్ 3D WebGL కెమెరా యానిమేషన్లు మరియు సినిమాటిక్ ఇండస్ట్రియల్ స్పాట్‌లైట్ ఎక్స్‌పీరియన్స్.',
    },
    highlights: {
      en: [
        'Scroll-driven 3D camera choreography and atmospheric shader reveals',
        'Built with TypeScript, WebGL scenes & precision motion timing',
        'Inspired by flagship automotive launch studios',
      ],
      te: [
        'స్క్రోల్-కంట్రోల్డ్ 3D WebGL కెమెరా & స్పాట్‌లైట్ రివీల్',
        'TypeScript మరియు WebGL సీన్లతో సినిమాటిక్ మోషన్',
        'ఇండస్ట్రియల్ ఆర్కిటెక్చరల్ విజువల్ డిజైన్',
      ],
    },
    stack: ['TypeScript', 'WebGL / 3D', 'GSAP', 'Motion'],
    codeUrl: 'https://github.com/Gundavenkatasai/ktm',
    gallery: ['/projects/ktm.webp'],
  },
  {
    id: 'medicare',
    name: 'Health Hub Live',
    f: ['fullstack', 'realtime'],
    type: {
      en: 'Emergency Healthcare Platform · Live',
      te: 'ఎమర్జెన్సీ హెల్త్‌కేర్ ప్లాట్‌ఫామ్ · లైవ్',
    },
    desc: {
      en: 'Full-stack emergency medical platform offering hospital routing with Leaflet maps, doctor consultations, pharmacy ordering, community first-responder alerts, emergency medical QR cards, and Groq AI assistance.',
      te: 'లైవ్ హాస్పిటల్ రూటింగ్, డాక్టర్ కన్సల్టేషన్, ఫార్మసీ, ఎమర్జెన్సీ QR కోడ్స్ మరియు Groq AI హెల్త్ అసిస్టెన్స్‌తో కూడిన మెడికల్ ఎమర్జెన్సీ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Real-time emergency route navigation with Leaflet hospital mapping',
        'Image-based medicine detection & Groq AI health assistant',
        'Emergency QR medical cards & live responder incident feed',
      ],
      te: [
        'Leaflet మ్యాప్స్‌తో రియల్-టైమ్ ఎమర్జెన్సీ హాస్పిటల్ రూటింగ్',
        'Groq AI మెడికల్ అసిస్టెంట్ & ఇమేజ్-బేస్డ్ మెడిసిన్ డిటెక్షన్',
        'ఎమర్జెన్సీ QR కార్డులు & రెస్పాండర్ ఇన్సిడెంట్ ఫీడ్',
      ],
    },
    stack: ['React', 'Vite', 'Node.js', 'MongoDB', 'Groq AI', 'Leaflet'],
    url: 'https://medical-emergency-main.vercel.app/',
    codeUrl: 'https://github.com/Gundavenkatasai/Medical_emergency-main-',
    gallery: ['/projects/medicare.webp'],
  },
  {
    id: 'openbench',
    name: 'OpenBench',
    f: ['fullstack'],
    type: {
      en: 'Managed Talent Collective Platform',
      te: 'టాలెంట్ కలెక్టివ్ ప్లాట్‌ఫామ్',
    },
    desc: {
      en: 'Production-ready two-sided vetted talent marketplace operating across US, UK, Europe & India—featuring a multi-stage vetting pipeline and tokenized 72-hour availability ping links.',
      te: 'US, UK, యూరప్ & ఇండియా మార్కెట్ల కోసం వెట్టెడ్ టాలెంట్ పైప్‌లైన్ & టోకెనైజ్డ్ 72-గంటల అవైలబిలిటీ సిస్టమ్‌తో కూడిన ఫుల్-స్టాక్ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Strict vetting workflow: WAITLISTED -> VETTING -> ACTIVE_BENCH -> ON_PROJECT',
        'Tokenized /availability/:token ping system keeping bench readiness live',
        'TypeScript full-stack architecture with PostgreSQL',
      ],
      te: [
        'మల్టీ-స్టేజ్ వెట్టింగ్ వర్క్‌ఫ్లో & టాలెంట్ బెంచ్ స్టేట్ మెషిన్',
        '72-గంటల అవైలబిలిటీని ట్రాక్ చేసే టోకెనైజ్డ్ పింగ్ సిస్టమ్',
        'React 19, TypeScript, Node.js & PostgreSQL స్టాక్',
      ],
    },
    stack: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL'],
    codeUrl: 'https://github.com/Gundavenkatasai/start',
    gallery: ['/projects/openbench.webp'],
  },
  {
    id: 'deepresearch',
    name: 'Engineering Oracle',
    f: ['ai', 'fullstack'],
    type: {
      en: 'Multi-Agent RAG Engine · LangGraph',
      te: 'మల్టీ-ఏజెంట్ RAG ఇంజిన్ · LangGraph',
    },
    desc: {
      en: 'Multi-agent RAG research and benchmark engine built with LangGraph, OpenRouter models, and Next.js 15—orchestrating Discovery, Harvest, Clean, Reasoning, and Supervisor Evaluation loops.',
      te: 'LangGraph, OpenRouter మరియు Next.js 15 తో Discovery, Harvest, Clean & Evaluation ఏజెంట్లుగా ఆటోమేటెడ్ టెక్నికల్ రీసెర్చ్ చేసే మల్టీ-ఏజెంట్ RAG ఇంజిన్.',
    },
    highlights: {
      en: [
        'Supervisor feedback loop iterating until confidence threshold is met',
        'Dedicated agents for source discovery, extraction & code-pattern analysis',
        'Structured benchmark report generation',
      ],
      te: [
        'కాన్ఫిడెన్స్ థ్రెషోల్డ్ చేరే వరకు పనిచేసే సూపర్‌వైజర్ ఏజెంట్ లూప్',
        'సోర్స్ డిస్కవరీ, హార్వెస్ట్ & కోడ్ ప్యాటర్న్ అనాలిసిస్ ఏజెంట్లు',
        'స్ట్రక్చర్డ్ టెక్నికల్ బెంచ్‌మార్క్ రిపోర్ట్స్',
      ],
    },
    stack: ['Next.js 15', 'LangGraph', 'Python', 'OpenRouter', 'RAG'],
    codeUrl: 'https://github.com/Gundavenkatasai/deep_research_agent',
    gallery: ['/projects/deepresearch.webp'],
  },
  {
    id: 'movieguru',
    name: 'MovieGuru AI',
    f: ['fullstack', 'ai'],
    type: {
      en: 'Streaming & ML Discovery Platform',
      te: 'మూవీ డిస్కవరీ & ML ప్లాట్‌ఫామ్',
    },
    desc: {
      en: 'Intelligent movie & TV discovery platform tailored for regional & Telugu cinema—combining ML recommendations, official streaming availability, and interactive dynamic audio-language stream routing.',
      te: 'తెలుగు & రీజనల్ సినిమాలపై ప్రత్యేక దృష్టితో ML రికమెండేషన్లు మరియు డైనమిక్ ఆడియో లాంగ్వేజ్ స్విచింగ్‌తో కూడిన స్ట్రీమింగ్ డిస్కవరీ ప్లాట్‌ఫామ్.',
    },
    highlights: {
      en: [
        'Interactive audio language switching & smart multi-provider stream routing',
        'Prisma + PostgreSQL relational catalog paired with Python ML recommender',
        'Tailored discovery for South Indian & Telugu cinema',
      ],
      te: [
        'డైనమిక్ ఆడియో లాంగ్వేజ్ స్విచింగ్ & స్మార్ట్ స్ట్రీమ్ రౌటింగ్',
        'Prisma + PostgreSQL తో Python ML రికమెండేషన్ ఇంజిన్',
        'దక్షిణ భారత & తెలుగు సినిమాల ప్రత్యేక డిస్కవరీ',
      ],
    },
    stack: ['React', 'TypeScript', 'Node.js', 'Prisma', 'PostgreSQL', 'Python ML'],
    codeUrl: 'https://github.com/Gundavenkatasai/movieguru',
    gallery: ['/projects/movieguru.webp'],
  },
  {
    id: 'echoassist',
    name: 'EchoAssist Voice Server',
    f: ['realtime', 'ai'],
    type: {
      en: 'Cloud Telephony AI Server · Exotel + LiveKit',
      te: 'క్లౌడ్ AI వాయిస్ సర్వర్ · Exotel + LiveKit',
    },
    desc: {
      en: 'Real-time two-way AI telephony bridge routing GSM call forwarding through Exotel 8kHz PCM WebSockets, LiveKit, Sarvam AI Telugu/multilingual speech synthesis, and Supabase call logs.',
      te: 'Exotel 8kHz PCM WebSocket స్ట్రీమింగ్, LiveKit, Sarvam AI మరియు Supabase తో పనిచేసే రియల్-టైమ్ టూ-వే క్లౌడ్ AI కాల్ అసిస్టెంట్ సర్వర్.',
    },
    highlights: {
      en: [
        'Streams 8kHz 16-bit PCM audio over WebSocket between Exotel & AI pipeline',
        'Bypasses Android uplink hardware AEC via 1-tap carrier forwarding',
        'Integrates Sarvam AI voice intelligence + Supabase persistence',
      ],
      te: [
        'Exotel నుండి 8kHz 16-bit PCM ఆడియో WebSocket స్ట్రీమింగ్',
        'ఆండ్రాయిడ్ AEC పరిమితిని దాటడానికి 1-ట్యాప్ క్లౌడ్ కాల్ ఫార్వార్డింగ్',
        'Sarvam AI వాయిస్ & Supabase ఇంటిగ్రేషన్',
      ],
    },
    stack: ['Node.js', 'WebSocket', 'Exotel', 'LiveKit', 'Sarvam AI', 'Supabase'],
    codeUrl: 'https://github.com/Gundavenkatasai/voice-server',
    gallery: ['/projects/echoassist.webp'],
  },
  {
    id: 'queueanalytics',
    name: 'Queue Analytics System',
    f: ['ai', 'realtime'],
    type: {
      en: 'Computer Vision · YOLOv8 + ByteTrack',
      te: 'కంప్యూటర్ విజన్ · YOLOv8 + ByteTrack',
    },
    desc: {
      en: 'Real-time crowd & queue monitoring system combining YOLOv8n person detection and ByteTrack multi-object tracking with a Flask REST API and live React telemetry dashboard.',
      te: 'YOLOv8n పర్సన్ డిటెక్షన్, ByteTrack మల్టీ-ఆబ్జెక్ట్ ట్రాకింగ్, Flask API మరియు React లైవ్ డ్యాష్‌బోర్డ్‌తో కూడిన రియల్-టైమ్ క్యూ అనలిటిక్స్ సిస్టమ్.',
    },
    highlights: {
      en: [
        'YOLOv8n real-time person detection + ByteTrack persistent ID tracking',
        'Flask REST backend serving queue wait-time and throughput metrics',
        'React real-time visualization dashboard with CUDA acceleration support',
      ],
      te: [
        'YOLOv8n & ByteTrack తో రియల్-టైమ్ వ్యక్తుల కౌంట్ మరియు ట్రాకింగ్',
        'Flask REST API ద్వారా లైవ్ వెయిట్-టైమ్ అనలిటిక్స్',
        'React లో రియల్-టైమ్ క్యూ విజువలైజేషన్',
      ],
    },
    stack: ['Python', 'YOLOv8n', 'ByteTrack', 'Flask', 'React'],
    codeUrl: 'https://github.com/Gundavenkatasai/Queue-Analytics-System-',
    gallery: ['/projects/queueanalytics.webp'],
  },
  {
    id: 'foodchemistry',
    name: 'Wine Cultivar ML + NoSQL',
    f: ['ai', 'fullstack'],
    type: {
      en: 'MongoDB Atlas & Scikit-Learn App',
      te: 'MongoDB Atlas & Scikit-Learn యాప్',
    },
    desc: {
      en: 'Interactive academic implementation pairing a MongoDB Atlas & PyMongo NoSQL data pipeline with a Scikit-learn / Joblib classifier for 3-class Italian wine cultivar prediction.',
      te: 'MongoDB Atlas, PyMongo మరియు Scikit-learn / Joblib తో 3-క్లాస్ వైన్ కల్టివర్ వర్గీకరణ చేసే ఇంటరాక్టివ్ NoSQL + ML వెబ్ అప్లికేషన్.',
    },
    highlights: {
      en: [
        'Cloud NoSQL ingestion & feature querying with MongoDB Atlas & PyMongo',
        'Trained Scikit-learn 3-class classification pipeline serialized with Joblib',
        'Interactive web UI for chemical feature prediction',
      ],
      te: [
        'MongoDB Atlas & PyMongo క్లౌడ్ NoSQL డేటా వర్క్‌ఫ్లో',
        'Scikit-learn & Joblib తో త్రీ-క్లాస్ క్లాసిఫికేషన్ మోడల్',
        'కెమికల్ ఫీచర్ ప్రిడిక్షన్ కోసం ఇంటరాక్టివ్ వెబ్ UI',
      ],
    },
    stack: ['Python', 'MongoDB Atlas', 'PyMongo', 'Scikit-learn', 'HTML5'],
    codeUrl: 'https://github.com/Gundavenkatasai/Food-chemistry',
    gallery: ['/projects/foodchemistry.webp'],
  },
  {
    id: 'agrimarket',
    name: 'AgriMarket',
    f: ['fullstack'],
    type: {
      en: 'Farmers E-Commerce Marketplace',
      te: 'రైతుల ఈ-కామర్స్ మార్కెట్‌ప్లేస్',
    },
    desc: {
      en: 'Digital agricultural marketplace connecting farmers directly with verified seed and fertilizer suppliers—featuring dynamic online payment discounts (5%), AJAX/JSON order placement, and supplier ratings.',
      te: 'రైతులను నేరుగా ధృవీకరించిన విత్తనాలు & ఎరువుల విక్రేతలతో అనుసంధానించే PHP + MySQL + Tailwind మార్కెట్‌ప్లేస్.',
    },
    highlights: {
      en: [
        'Farmer & Supplier dual portals with product catalogs & certifications',
        'Real-time AJAX/JSON order placement & 5% online payment discount engine',
        'Clean mobile-first interface built with Tailwind CSS & PHP/MySQL',
      ],
      te: [
        'రైతు & విక్రేత పోర్టల్స్ + సర్టిఫైడ్ ప్రొడక్ట్ కేటలాగ్',
        'AJAX/JSON రియల్-టైమ్ ఆర్డర్ & 5% ఆన్‌లైన్ పేమెంట్ డిస్కౌంట్',
        'Tailwind CSS, PHP & MySQL తో మొబైల్-ఫ్రెండ్లీ UI',
      ],
    },
    stack: ['PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'AJAX'],
    codeUrl: 'https://github.com/Gundavenkatasai/farmer_marketplace',
    gallery: ['/projects/agrimarket.webp'],
  },
  {
    id: 'animprot',
    name: 'Motion Portfolio v1',
    f: ['frontend'],
    type: {
      en: 'Animated Portfolio · Live Archive',
      te: 'యానిమేటెడ్ పోర్ట్‌ఫోలియో v1 · లైవ్',
    },
    desc: {
      en: 'Early personal showcase exploring custom CSS keyframes, gradient blob lighting, interactive project cards, and dark glassmorphism UI before leveling up to the GSAP + Lenis + Matter.js v2 architecture.',
      te: 'GSAP + Lenis + Matter.js v2 ఆర్కిటెక్చర్‌కు ముందు కస్టమ్ CSS యానిమేషన్లు & గ్లాస్‌మార్ఫిజంతో రూపొందించిన తొలి పోర్ట్‌ఫోలియో.',
    },
    highlights: {
      en: [
        'Custom CSS gradient blobs and responsive single-page layout',
        'Showcase of early coursework, certifications & projects',
        'Hosted live on GitHub Pages',
      ],
      te: [
        'కస్టమ్ CSS గ్రేడియంట్ బ్లాబ్స్ & రెస్పాన్సివ్ సింగిల్-పేజ్ డిజైన్',
        'సర్టిఫికేషన్లు & ప్రాజెక్టుల ప్రదర్శన',
        'GitHub Pages పై లైవ్ హోస్టింగ్',
      ],
    },
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    url: 'https://gundavenkatasai.github.io/animatedprotfolio/',
    codeUrl: 'https://github.com/Gundavenkatasai/animatedprotfolio',
    gallery: ['/projects/animprot.webp'],
  },
];
