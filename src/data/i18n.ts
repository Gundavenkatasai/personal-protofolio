import { createI18n } from 'vue-i18n';
import { nextTick } from 'vue';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revertAllSplits, scrollToTarget } from '../composables/useLenis';

export type Locale = 'en' | 'te';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'te'];

const messages = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Journey',
      work: 'Work',
      contact: 'Contact',
      blog: 'Notes',
      faq: 'FAQ',
      hire: 'Hire me',
      menu: 'Menu',
      theme: 'Toggle dark mode',
      language: 'Language',
    },
    loader: {
      hint: 'Preparing studio stage',
    },
    hero: {
      eyebrow: "Open to SWE & AI Roles · B.Tech CSE '27 {'@'} LPU",
      title1: 'Full-Stack',
      title2: 'MERN & AI Developer',
      iam: "I'm a",
      roles: ['Builder', 'Solver', 'Architect', 'Creator'],
      location: 'Guntur / Phagwara, India',
      scroll: 'Scroll',
    },
    stats: ['DSA Problems Solved', 'Google Cloud Labs', 'Shipped Repositories'],
    about: {
      label: 'About me',
      lead1: "I'm Venkata Sai — a full-stack MERN & AI developer engineering",
      leadEm: 'scalable apps, real-time systems & intelligent agents',
      lead2: 'that ship.',
      p1: 'I specialise in React 19, TypeScript, Node.js (Express/Fastify), Python (FastAPI), MongoDB Atlas and PostgreSQL — building everything from a deterministic 100-point ATS + multi-LLM platform (InterviewAI) to multi-portal Socket.IO & Razorpay commerce (PizzaCraft) and WebRTC chat (LPU Live).',
      p2: "B.Tech CSE ('27, CGPA 7.72) at Lovely Professional University, Punjab (Intermediate PCM 94.8%, SSC 10.0 GPA). Oracle Cloud Generative AI Professional & MongoDB certified with 250+ DSA problems solved and 240+ Google Cloud Arcade labs completed.",
      hire: 'Hire me',
      cv: 'Download CV (PDF)',
      github: 'GitHub Profile',
    },
    skills: {
      label: 'My skills',
      title: 'Stack I ship with',
      services: [
        {
          title: 'MERN & TypeScript',
          text: 'React 19, Vite, TypeScript, Tailwind CSS, Node.js, Express, Fastify & JWT architectures.',
        },
        {
          title: 'AI & LLM Systems',
          text: 'Python, FastAPI, Gemini/Groq/OpenAI routing, LangGraph RAG, Deepgram & OCR pipelines.',
        },
        {
          title: 'Real-Time & Cloud',
          text: 'Socket.IO, WebRTC/PeerJS, Google Cloud (IAM), MongoDB Atlas, PostgreSQL & Vercel.',
        },
        {
          title: 'CS Core & DSA',
          text: '250+ LeetCode & GFG problems in C++/Java, DBMS, OS, Computer Networks & OOP.',
        },
      ],
    },
    experience: {
      label: 'Journey & Credentials',
      title: 'Built by shipping',
    },
    work: {
      label: 'My projects',
      projects: 'projects',
      new: 'Featured',
      liveBadge: 'Live',
      repoBadge: 'Repo',
      title1: 'Work that',
      title2: 'ships.',
      hint: 'Scroll to fly through · move the mouse · click a project',
      view: 'Open',
      filters: {
        all: 'All',
        fullstack: 'Full-Stack',
        ai: 'AI & Agents',
        realtime: 'Real-Time',
        frontend: '3D & Web',
      },
    },
    modal: {
      close: 'Close',
      live: 'Visit live site',
      code: 'View source code',
      highlights: 'Key engineering',
      stack: 'Tech stack',
      gallery: 'Preview',
      prev: 'Previous',
      next: 'Next',
    },
    faq: {
      label: 'FAQ',
      title: 'Good to know',
    },
    blog: {
      label: 'Architecture Notes',
      title: 'Engineering notes',
      all: 'GitHub Repos',
      min: 'min read',
      read: 'Read breakdown',
      cursor: 'Read',
    },
    contact: {
      label: 'Contact',
      title1: "Let's build",
      title2: 'something',
      title3: 'loud.',
      linkedin: 'gunda-venkatasai',
      github: 'Gundavenkatasai',
      leetcode: 'Gundasai05 (250+ DSA)',
      location: 'Phagwara, Punjab · Guntur, Andhra Pradesh',
      workAuth: "B.Tech CSE '27 · Available for SWE, Full-Stack & AI Roles",
      copy: 'Copy',
      copied: 'Copied',
      tape: ['Available for work', 'Full-Stack MERN', 'AI & FastAPI', 'Remote / India', "Let's talk"],
      form: {
        name: 'Name',
        namePh: 'Your full name',
        email: 'Email',
        emailPh: "you{'@'}company.com",
        phone: 'Phone',
        optional: '(optional)',
        phonePh: '+91 …',
        message: 'Message',
        messagePh: 'Tell me about the role, team or project…',
        send: 'Send message',
        sending: 'Sending…',
        sent: 'Prepared!',
      },
      err: {
        nameReq: 'Please enter your name.',
        nameMin: 'Name must be at least 2 characters.',
        nameChars: "Name can only contain letters, spaces, . ' and -",
        emailReq: 'Please enter your email.',
        emailBad: "That email doesn't look right.",
        phoneBad: 'Use digits, spaces, + ( ) or - (7–20 characters).',
        msgReq: 'Please write a message.',
        msgMin: 'A little more detail please ({n} more characters).',
      },
      toast: {
        checkTitle: 'Check the form',
        checkMsg: 'Some fields need your attention.',
        okTitle: 'Message sent',
        okMsg: 'Thanks {name}! I received your message and will reply soon.',
        mailtoTitle: 'Opening your email app',
        mailtoMsg: 'Draft prepared for {email}. Or use Copy email to message directly.',
        copyTitle: 'Email copied',
        failTitle: 'Not sent',
        failMsg: 'Something went wrong — email me directly at {email}',
      },
    },
    footer: {
      hint: 'Grab & throw the letters',
      hintTouch: 'Tap to shake',
      built: 'Built with Vue 3, TypeScript, GSAP, Lenis & Matter.js',
      top: 'Back to top',
    },
  },
  te: {
    nav: {
      about: 'నా గురించి',
      skills: 'నైపుణ్యాలు',
      experience: 'ప్రయాణం',
      work: 'ప్రాజెక్ట్స్',
      contact: 'సంప్రదించండి',
      blog: 'నోట్స్',
      faq: 'ప్రశ్నలు',
      hire: 'హైర్ చేయండి',
      menu: 'మెనూ',
      theme: 'డార్క్/లైట్ మోడ్',
      language: 'భాష',
    },
    loader: {
      hint: 'పోర్ట్‌ఫోలియో లోడ్ అవుతోంది',
    },
    hero: {
      eyebrow: "SDE & AI రోల్స్ కోసం సిద్ధం · B.Tech CSE '27 {'@'} LPU",
      title1: 'ఫుల్-స్టాక్',
      title2: 'MERN & AI డెవలపర్',
      iam: 'నేను ఒక',
      roles: ['బిల్డర్', 'సాల్వర్', 'ఆర్కిటెక్ట్', 'క్రియేటర్'],
      location: 'గుంటూరు / ఫగ్వాడా, ఇండియా',
      scroll: 'స్క్రోల్',
    },
    stats: ['పరిష్కరించిన DSA సమస్యలు', 'Google Cloud ల్యాబ్స్', 'GitHub రిపోజిటరీలు'],
    about: {
      label: 'నా గురించి',
      lead1: 'నేను వెంకట సాయి — స్కేలబుల్',
      leadEm: 'వెబ్ యాప్స్, రియల్-టైమ్ సిస్టమ్స్ & AI ఏజెంట్స్',
      lead2: 'నిర్మించే ఫుల్-స్టాక్ డెవలపర్‌ని.',
      p1: 'React 19, TypeScript, Node.js (Express/Fastify), Python (FastAPI), MongoDB Atlas మరియు PostgreSQL లో నిపుణుడిని. InterviewAI, PizzaCraft (Socket.IO + Razorpay), మరియు LPU Live (WebRTC) వంటి ప్రొడక్షన్-గ్రేడ్ ప్రాజెక్టులు నిర్మించాను.',
      p2: "లవ్లీ ప్రొఫెషనల్ యూనివర్సిటీలో B.Tech CSE ('27, CGPA 7.72) చేస్తున్నాను (ఇంటర్ 94.8%, SSC 10.0 GPA). Oracle Cloud GenAI Professional & MongoDB సర్టిఫైడ్, 250+ DSA మరియు 240+ Google Cloud ల్యాబ్స్ పూర్తి చేశాను.",
      hire: 'హైర్ చేయండి',
      cv: 'CV డౌన్‌లోడ్ (PDF)',
      github: 'GitHub ప్రొఫైల్',
    },
    skills: {
      label: 'నా నైపుణ్యాలు',
      title: 'నేను వాడే టెక్ స్టాక్',
      services: [
        {
          title: 'MERN & TypeScript',
          text: 'React 19, Vite, TypeScript, Tailwind CSS, Node.js, Express, Fastify & JWT ఆర్కిటెక్చర్లు.',
        },
        {
          title: 'AI & LLM సిస్టమ్స్',
          text: 'Python, FastAPI, Gemini/Groq/OpenAI రౌటింగ్, LangGraph RAG, Deepgram & OCR పైప్‌లైన్లు.',
        },
        {
          title: 'రియల్-టైమ్ & క్లౌడ్',
          text: 'Socket.IO, WebRTC/PeerJS, Google Cloud (IAM), MongoDB Atlas, PostgreSQL & Vercel.',
        },
        {
          title: 'CS కోర్ & DSA',
          text: 'C++/Java లో 250+ LeetCode & GFG సమస్యలు, DBMS, OS, కంప్యూటర్ నెట్‌వర్క్స్ & OOP.',
        },
      ],
    },
    experience: {
      label: 'ప్రయాణం & సర్టిఫికేషన్స్',
      title: 'అనుభవం & విజయాలు',
    },
    work: {
      label: 'నా ప్రాజెక్ట్స్',
      projects: 'ప్రాజెక్ట్స్',
      new: 'హైలైట్',
      liveBadge: 'లైవ్',
      repoBadge: 'కోడ్',
      title1: 'రియల్ ఇంపాక్ట్',
      title2: 'ప్రాజెక్ట్స్.',
      hint: 'స్క్రోల్ చేయండి · మౌస్ కదపండి · ప్రాజెక్ట్ పై క్లిక్ చేయండి',
      view: 'చూడండి',
      filters: {
        all: 'అన్నీ',
        fullstack: 'ఫుల్-స్టాక్',
        ai: 'AI & ఏజెంట్లు',
        realtime: 'రియల్-టైమ్',
        frontend: '3D & వెబ్',
      },
    },
    modal: {
      close: 'మూసివేయండి',
      live: 'లైవ్ సైట్ చూడండి',
      code: 'సోర్స్ కోడ్',
      highlights: 'ప్రధాన అంశాలు',
      stack: 'టెక్ స్టాక్',
      gallery: 'ప్రివ్యూ',
      prev: 'మునుపటిది',
      next: 'తరువాతిది',
    },
    faq: {
      label: 'FAQ',
      title: 'ముఖ్య ప్రశ్నలు',
    },
    blog: {
      label: 'ఆర్కిటెక్చర్ నోట్స్',
      title: 'ఇంజనీరింగ్ నోట్స్',
      all: 'అన్ని GitHub రిపోలు',
      min: 'నిమిషాలు',
      read: 'పూర్తి వివరాలు',
      cursor: 'చదవండి',
    },
    contact: {
      label: 'సంప్రదించండి',
      title1: 'కలిసి గొప్పగా',
      title2: 'నిర్మిద్దాం',
      title3: 'రండి.',
      linkedin: 'gunda-venkatasai',
      github: 'Gundavenkatasai',
      leetcode: 'Gundasai05 (250+ DSA)',
      location: 'ఫగ్వాడా, పంజాబ్ · గుంటూరు, ఆంధ్రప్రదేశ్',
      workAuth: "B.Tech CSE '27 · ఫుల్-టైమ్ & ఇంటర్న్‌షిప్ అవకాశాలకు సిద్ధం",
      copy: 'కాపీ',
      copied: 'కాపీ అయింది',
      tape: ['అవకాశాలకు సిద్ధం', 'ఫుల్-స్టాక్ MERN', 'AI & FastAPI', 'రిమోట్ / ఇండియా', 'మాట్లాడుదాం'],
      form: {
        name: 'పేరు',
        namePh: 'మీ పూర్తి పేరు',
        email: 'ఈమెయిల్',
        emailPh: "you{'@'}company.com",
        phone: 'ఫోన్',
        optional: '(ఐచ్ఛికం)',
        phonePh: '+91 …',
        message: 'సందేశం',
        messagePh: 'మీ ప్రాజెక్ట్ లేదా జాబ్ రోల్ గురించి చెప్పండి…',
        send: 'మెసేజ్ పంపండి',
        sending: 'పంపుతోంది…',
        sent: 'సిద్ధమైంది!',
      },
      err: {
        nameReq: 'దయచేసి మీ పేరు నమోదు చేయండి.',
        nameMin: 'పేరు కనీసం 2 అక్షరాలు ఉండాలి.',
        nameChars: "పేరులో అక్షరాలు, ఖాళీలు, . ' మరియు - మాత్రమే అనుమతించబడతాయి.",
        emailReq: 'దయచేసి మీ ఈమెయిల్ నమోదు చేయండి.',
        emailBad: 'ఈమెయిల్ ఫార్మాట్ సరైనది కాదు.',
        phoneBad: 'అంకెలు, +, ( ) లేదా - మాత్రమే వాడండి (7–20 అక్షరాలు).',
        msgReq: 'దయచేసి సందేశం రాయండి.',
        msgMin: 'కొంచెం ఎక్కువ వివరాలు రాయండి (మరో {n} అక్షరాలు).',
      },
      toast: {
        checkTitle: 'ఫారమ్ తనిఖీ చేయండి',
        checkMsg: 'కొన్ని వివరాలు సరిగ్గా పూరించాలి.',
        okTitle: 'మెసేజ్ పంపబడింది',
        okMsg: 'ధన్యవాదాలు {name}! మీ సందేశం అందింది.',
        mailtoTitle: 'మీ ఈమెయిల్ యాప్ తెరుస్తున్నాము',
        mailtoMsg: '{email} కు డ్రాఫ్ట్ సిద్ధమైంది, లేదా కాపీ బటన్ వాడండి.',
        copyTitle: 'ఈమెయిల్ కాపీ అయింది',
        failTitle: 'పంపలేకపోయాము',
        failMsg: 'దయచేసి నేరుగా {email} కు ఈమెయిల్ చేయండి',
      },
    },
    footer: {
      hint: 'అక్షరాలను పట్టుకుని విసరండి',
      hintTouch: 'షేక్ చేయడానికి ట్యాప్ చేయండి',
      built: 'Vue 3, TypeScript, GSAP, Lenis & Matter.js తో నిర్మించబడింది',
      top: 'పైకి వెళ్ళండి',
    },
  },
};

function detectLocale(): Locale {
  try {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'te') return saved;
  } catch {
    // ignore storage failures
  }
  return 'en';
}

export const i18n = createI18n({
  legacy: false,
  locale: detectLocale(),
  fallbackLocale: 'en',
  messages,
});

export function setLocale(loc: Locale) {
  const y = window.scrollY;
  revertAllSplits();
  i18n.global.locale.value = loc;
  document.documentElement.lang = loc;
  try {
    localStorage.setItem('lang', loc);
  } catch {
    // ignore
  }
  nextTick(() => {
    ScrollTrigger.refresh();
    scrollToTarget(y, { immediate: true });
  });
}

export function pickLocalized<T>(val: { en: T; te: T }): T {
  return i18n.global.locale.value === 'te' ? val.te : val.en;
}
