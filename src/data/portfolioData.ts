export type ThemeMode = 'aigis' | 'abyss';
export type ScreenId = 'menu' | 'about' | 'skills' | 'projects' | 'resume' | 'socials';
export type AoaCharacter = 'aigis' | 'metis';

const BASE = import.meta.env.BASE_URL;
const DIR_STATUS_DLC =
  `${BASE}assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Status%20Portraits%20(DLC)/Status%20Portraits%20(DLC)/`;
const DIR_STATUS_BASE =
  `${BASE}assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Status%20Portraits/`;
const DIR_AOA_DLC =
  `${BASE}assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20Miscellaneous%20-%20All%20Out%20Attack%20Images%20(DLC)/All%20Out%20Attack%20Images%20(DLC)/`;
const DIR_COMMU =
  `${BASE}assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Social%20Link%20Menu/`;

export interface SeesMember {
  id: string;
  key: string;
  shortName: string;
  fullName: string;
  arcana: string;
  code: string;
  accent: string;
  quote: string;
  main: string;
  shadow: string;
  glass: string;
}

export const SEES_ROSTER: SeesMember[] = [
  {
    id: '0012',
    key: 'aigis-dlc',
    shortName: 'AIGIS',
    fullName: 'AIGIS — EPISODE AIGIS',
    arcana: 'XX // AEON · WILD CARD',
    code: 'UNIT-07',
    accent: '#ffd54f',
    quote: 'Papillon Heart resonance optimal. Select a command to dive in, as they say.',
    main: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_0012.png`,
    shadow: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Shadow_0012.png`,
    glass: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Glass_0012.png`
  },
  {
    id: '0011',
    key: 'metis',
    shortName: 'METIS',
    fullName: 'METIS — EPISODE AIGIS',
    arcana: 'DLC // ANTI-SHADOW SISTER',
    code: 'METIS',
    accent: '#ff1744',
    quote: 'Anything for my sister—and let me escort you through Rizki’s archive.',
    main: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_0011.png`,
    shadow: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Shadow_0011.png`,
    glass: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Glass_0011.png`
  },
  {
    id: '0007',
    key: 'aigis-classic',
    shortName: 'AIGIS II',
    fullName: 'AIGIS — CLASSIC RIBBON',
    arcana: 'XX // AEON',
    code: 'UNIT-07B',
    accent: '#f5c400',
    quote: 'I will protect this portfolio and maintain 60fps fluidity, as they say.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0007.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0007.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0007.png`
  },
  {
    id: '0001',
    key: 'makoto',
    shortName: 'MAKOTO',
    fullName: 'MAKOTO YUKI',
    arcana: '0 // THE FOOL',
    code: 'LEADER',
    accent: '#16cffb',
    quote: 'Memento Mori. Dive into the menu whenever you are ready.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0001.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0001.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0001.png`
  },
  {
    id: '0002',
    key: 'yukari',
    shortName: 'YUKARI',
    fullName: 'YUKARI TAKEBA',
    arcana: 'VI // THE LOVERS',
    code: 'ARCHER',
    accent: '#ff28b8',
    quote: 'Looks crisp! Check out the Projects and Persona Skills screens.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0002.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0002.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0002.png`
  },
  {
    id: '0003',
    key: 'junpei',
    shortName: 'JUNPEI',
    fullName: 'JUNPEI IORI',
    arcana: 'I // THE MAGICIAN',
    code: 'DA MAN',
    accent: '#2979ff',
    quote: 'Press [F] for the All-Out Attack finisher—you won’t regret it!',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0003.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0003.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0003.png`
  },
  {
    id: '0004',
    key: 'akihiko',
    shortName: 'AKIHIKO',
    fullName: 'AKIHIKO SANADA',
    arcana: 'IV // THE EMPEROR',
    code: 'STRIKER',
    accent: '#e53935',
    quote: 'I’ve been waiting for this! Let’s inspect the backend firepower.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0004.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0004.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0004.png`
  },
  {
    id: '0005',
    key: 'mitsuru',
    shortName: 'MITSURU',
    fullName: 'MITSURU KIRIJO',
    arcana: 'III // THE EMPRESS',
    code: 'KIRIJO',
    accent: '#ff1e56',
    quote: 'Magnifique. Every module is engineered to Kirijo Group precision.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0005.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0005.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0005.png`
  },
  {
    id: '0006',
    key: 'fuuka',
    shortName: 'FUUKA',
    fullName: 'FUUKA YAMAGISHI',
    arcana: 'II // PRIESTESS',
    code: 'NAVI',
    accent: '#00e5a8',
    quote: 'Scanning readings... Strong Flask, Laravel, TypeScript & WebGL signals detected!',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0006.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0006.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0006.png`
  },
  {
    id: '0008',
    key: 'ken',
    shortName: 'KEN',
    fullName: 'KEN AMADA',
    arcana: 'XI // JUSTICE',
    code: 'LANCER',
    accent: '#ff8c00',
    quote: 'CalcKu and GamePedia are logged and ready for inspection.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0008.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0008.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0008.png`
  },
  {
    id: '0009',
    key: 'koromaru',
    shortName: 'KOROMARU',
    fullName: 'KOROMARU',
    arcana: 'VIII // STRENGTH',
    code: 'KORO',
    accent: '#ff425b',
    quote: 'Arf! Woof! (Translation: Tap any menu item to explore!)',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0009.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0009.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0009.png`
  },
  {
    id: '0010',
    key: 'shinjiro',
    shortName: 'SHINJIRO',
    fullName: 'SHINJIRO ARAGAKI',
    arcana: 'V // HIEROPHANT',
    code: 'VANGUARD',
    accent: '#d62839',
    quote: 'Quit staring and inspect the builds. Clean code speaks for itself.',
    main: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_0010.png`,
    shadow: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Shadow_0010.png`,
    glass: `${DIR_STATUS_BASE}T_UI_Camp_Status_Character_Glass_0010.png`
  }
];

export const AOA_DATA: Record<
  AoaCharacter,
  {
    cutinGlass: string;
    cutinText: string;
    a1: string;
    a2: string;
    finishText: string;
    kicker: string;
    switchLabel: string;
  }
> = {
  aigis: {
    cutinGlass: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Glass_0012.png`,
    cutinText: 'ALL-OUT ATTACK!!',
    a1: `${DIR_AOA_DLC}T_Btl_AlloutFinish_Pc12_A1_texture.png`,
    a2: `${DIR_AOA_DLC}T_Btl_AlloutFinish_Pc12_A2_texture.png`,
    finishText: `${DIR_AOA_DLC}T_Btl_AlloutFinishText_Pc12.png`,
    kicker: 'S.E.E.S // ANTI-SHADOW WEAPON VII — AIGIS',
    switchLabel: 'METIS AOA'
  },
  metis: {
    cutinGlass: `${DIR_STATUS_DLC}T_UI_Camp_Status_Character_Glass_0011.png`,
    cutinText: 'METIS // FULL ASSAULT!',
    a1: `${DIR_AOA_DLC}T_Btl_AlloutFinish_Pc11_A1_texture.png`,
    a2: `${DIR_AOA_DLC}T_Btl_AlloutFinish_Pc11_A2_texture.png`,
    finishText: `${DIR_AOA_DLC}T_Btl_AlloutFinishText_Pc11.png`,
    kicker: 'EPISODE AIGIS // METIS FINISHER',
    switchLabel: 'AIGIS AOA'
  }
};

export interface MenuItemSpec {
  id: ScreenId;
  index: string;
  label: string;
  sub: string;
  watermarkTop: string;
  watermarkBot: string;
  offsetX: number;
  rot: number;
  skewX: number;
  size: number;
}

export const MENU_ITEMS: MenuItemSpec[] = [
  {
    id: 'about',
    index: '01',
    label: 'STATUS',
    sub: 'Dossier & Social Stats',
    watermarkTop: 'EPISODE AIGIS',
    watermarkBot: 'STATUS',
    offsetX: -28,
    rot: -3.2,
    skewX: -9,
    size: 74
  },
  {
    id: 'skills',
    index: '02',
    label: 'PERSONA',
    sub: 'Technical Compendium',
    watermarkTop: 'ATHENA',
    watermarkBot: 'PERSONA',
    offsetX: 26,
    rot: 2.1,
    skewX: -12,
    size: 68
  },
  {
    id: 'projects',
    index: '03',
    label: 'PROJECTS',
    sub: 'Completed Missions',
    watermarkTop: 'MISSIONS',
    watermarkBot: 'PROJECTS',
    offsetX: -12,
    rot: -1.9,
    skewX: -8,
    size: 72
  },
  {
    id: 'resume',
    index: '04',
    label: 'RESUME',
    sub: 'Chronicle & Record',
    watermarkTop: 'CHRONICLE',
    watermarkBot: 'THE ANSWER',
    offsetX: 34,
    rot: 2.6,
    skewX: -11,
    size: 64
  },
  {
    id: 'socials',
    index: '05',
    label: 'SOCIAL LINK',
    sub: 'Bonds & Live Links',
    watermarkTop: 'AEON BONDS',
    watermarkBot: 'SOCIAL LINK',
    offsetX: 6,
    rot: -2.2,
    skewX: -7,
    size: 66
  }
];

export const SOCIAL_STATS = [
  { label: 'FRONTEND', value: 0.92 },
  { label: 'BACKEND', value: 0.88 },
  { label: 'ALGO', value: 0.84 },
  { label: 'UI / UX', value: 0.91 },
  { label: 'DATABASE', value: 0.85 }
];

export interface SkillItem {
  roman: string;
  arcana: string;
  name: string;
  category: 'backend' | 'frontend' | 'tools';
  role: string;
  level: number;
  desc: string;
  tags: string[];
}

export const SKILLS_DATA: SkillItem[] = [
  {
    roman: 'I',
    arcana: 'I // MAGICIAN',
    name: 'Laravel (PHP)',
    category: 'backend',
    role: 'BACKEND FRAMEWORK',
    level: 88,
    desc: 'Building clean MVC web architectures, RESTful APIs, relational migrations, authentication systems, and Blade templating.',
    tags: ['MVC', 'REST API', 'Eloquent ORM', 'Blade']
  },
  {
    roman: 'II',
    arcana: 'II // PRIESTESS',
    name: 'Flask (Python)',
    category: 'backend',
    role: 'PYTHON MICRO-FRAMEWORK',
    level: 86,
    desc: 'Developing symbolic calculus backends with SymPy, fast lightweight APIs, and serverless Vercel deployments.',
    tags: ['Python 3', 'SymPy', 'Vercel', 'Jinja2']
  },
  {
    roman: 'III',
    arcana: 'XX // AEON',
    name: 'TypeScript & React',
    category: 'frontend',
    role: 'INTERACTIVE FRONTEND',
    level: 93,
    desc: 'Crafting Atlus-grade motion interfaces using React, TypeScript, Framer Motion spring physics, Three.js GLSL shaders & responsive CSS.',
    tags: ['TypeScript', 'React', 'Framer Motion', 'Three.js']
  },
  {
    roman: 'IV',
    arcana: 'IV // EMPEROR',
    name: 'MySQL & SQL',
    category: 'tools',
    role: 'DATABASE ARCHITECTURE',
    level: 84,
    desc: 'Designing normalized relational schemas, query optimization, indexing, and reliable transactional data integrity.',
    tags: ['ERD Design', 'Normalization', 'Indexing', 'SQL']
  },
  {
    roman: 'V',
    arcana: 'V // HIEROPHANT',
    name: 'Git & GitHub',
    category: 'tools',
    role: 'VERSION CONTROL',
    level: 87,
    desc: 'Managing public repositories (@Kiyaa0), structured branching workflows, documentation, and continuous Vercel deployments.',
    tags: ['Git CLI', 'GitHub', 'Branching', 'CI/CD']
  },
  {
    roman: 'VI',
    arcana: 'VI // LOVERS',
    name: 'Figma UI/UX',
    category: 'frontend',
    role: 'INTERFACE & MOTION',
    level: 87,
    desc: 'Designing editorial/game-inspired layouts, interactive motion prototypes, and high-contrast typographic hierarchies.',
    tags: ['Wireframing', 'Design Systems', 'Prototyping', 'Typography']
  },
  {
    roman: 'VII',
    arcana: 'VII // CHARIOT',
    name: 'Python Automation',
    category: 'backend',
    role: 'CLI & SCRIPTING',
    level: 83,
    desc: 'Engineering fast, modular CLI utilities for automated downloads and reliable terminal-first workflows.',
    tags: ['CLI Tooling', 'Scripting', 'Automation', 'File I/O']
  }
];

export interface ProjectItem {
  roman: string;
  title: string;
  sub: string;
  status: string;
  badge: string;
  desc: string;
  stack: string[];
  highlight: string;
  demoUrl?: string;
  repoUrl: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    roman: 'I',
    title: 'CalcKu — Calculus Solver',
    sub: 'Python Flask · SymPy · Vercel',
    status: 'LIVE ON VERCEL',
    badge: 'WEB APP',
    desc: 'Interactive calculus web application that computes symbolic derivatives and integrals automatically using Python Flask & SymPy, deployed live on Vercel.',
    stack: ['Python', 'Flask', 'SymPy', 'HTML/CSS', 'Vercel'],
    highlight: 'Real-time symbolic differentiation & integration directly in the browser.',
    demoUrl: 'https://calcku.vercel.app',
    repoUrl: 'https://github.com/Kiyaa0/kalkulator-kalkulus'
  },
  {
    roman: 'II',
    title: 'GamePedia',
    sub: 'Laravel · RAWG API · Game Catalog',
    status: 'GITHUB REPOSITORY',
    badge: 'FULL-STACK',
    desc: 'Modern game discovery platform consuming live data from the RAWG API with responsive search, ratings, platform filters, and detailed game pages.',
    stack: ['Laravel', 'PHP', 'RAWG API', 'Blade', 'MySQL'],
    highlight: 'RESTful RAWG API integration with fast search and clean Blade views.',
    repoUrl: 'https://github.com/Kiyaa0/GamePedia'
  },
  {
    roman: 'III',
    title: 'elaina-downloader',
    sub: 'Python · CLI Automation Tool',
    status: 'OPEN SOURCE CLI',
    badge: 'AUTOMATION',
    desc: 'Lightweight Python CLI automation utility engineered for fast, reliable batch media downloads directly from the terminal.',
    stack: ['Python', 'CLI', 'Automation', 'Networking'],
    highlight: 'Terminal-first workflow built for speed and minimal overhead.',
    repoUrl: 'https://github.com/Kiyaa0/elaina-downloader'
  },
  {
    roman: 'IV',
    title: 'uts-pwl (Dynamic Web)',
    sub: 'PHP · MySQL · Advanced Web Dev',
    status: 'ACADEMIC MILESTONE',
    badge: 'BACKEND',
    desc: 'Structured dynamic web application combining PHP backend architecture with relational MySQL CRUD management.',
    stack: ['PHP', 'MySQL', 'CRUD', 'Architecture'],
    highlight: 'End-to-end relational data handling built for Informatics coursework.',
    repoUrl: 'https://github.com/Kiyaa0/uts-pwl'
  }
];

export const RESUME_SECTIONS = [
  {
    id: 'events',
    title: 'Event List',
    subtitle: 'Academic & Release Timeline',
    rows: [
      {
        title: 'STT Wastukancana Purwakarta',
        meta: 'B.Sc. Informatics Engineering — Kelas Pagi B',
        description:
          'Active Informatics Engineering undergraduate focusing on Algorithms, Discrete Mathematics, Statistics, Relational Databases, and Full-Stack Web Development.'
      },
      {
        title: 'CalcKu Production Launch',
        meta: 'Vercel Live Deployment',
        description:
          'Engineered and deployed CalcKu, a symbolic calculus web solver powered by Python Flask + SymPy at calcku.vercel.app.',
        href: 'https://calcku.vercel.app'
      },
      {
        title: 'GamePedia & Open Source',
        meta: 'GitHub (@Kiyaa0)',
        description:
          'Building public repositories spanning Laravel + RAWG API apps, Python CLI automation utilities, and Persona 3 Reload interactive WebGL/React UI builds.',
        href: 'https://github.com/Kiyaa0'
      }
    ]
  },
  {
    id: 'skills',
    title: 'Skills Matrix',
    subtitle: 'Technical & Creative Stack',
    rows: [
      {
        title: 'Laravel (PHP) & Flask (Python)',
        meta: 'Backend Engineering',
        description: 'MVC architecture, RESTful APIs, SymPy symbolic computing, authentication, and serverless deployments.'
      },
      {
        title: 'TypeScript, React, Three.js & Framer Motion',
        meta: 'Interactive Frontend & Graphics',
        description: 'Atlus-grade Persona 3 Reload UI engineering, GLSL shaders, spring choreography, and mobile-first layouts.'
      },
      {
        title: 'MySQL, Git/GitHub & Figma',
        meta: 'Database, Version Control & Design',
        description: 'Relational ERD & SQL design, structured Git workflow, and interactive UI/UX design systems.'
      }
    ]
  },
  {
    id: 'projects',
    title: 'Project Index',
    subtitle: 'Direct Launch Links',
    rows: PROJECTS_DATA.map((p) => ({
      title: p.title,
      meta: p.sub,
      description: p.desc,
      href: p.demoUrl || p.repoUrl
    }))
  }
];

export const SOCIAL_LINKS = [
  {
    arcana: 'XX // AEON — AIGIS',
    title: 'GITHUB (@Kiyaa0)',
    subtitle: 'Open Source Repositories & Contributions',
    rank: '★★★★★ MAX',
    actionLabel: 'VISIT GITHUB ↗',
    url: 'https://github.com/Kiyaa0',
    charImg: `${DIR_COMMU}T_UI_Camp_Commu_Bustup_2200.png`
  },
  {
    arcana: '0 // WILD CARD — EPISODE AIGIS',
    title: 'CALCKU WEB APP',
    subtitle: 'Live Symbolic Calculus Solver on Vercel',
    rank: '★★★★★ MAX',
    actionLabel: 'LAUNCH APP ↗',
    url: 'https://calcku.vercel.app',
    charImg: SEES_ROSTER[0].main
  },
  {
    arcana: 'DLC // METIS',
    title: 'GAMEPEDIA REPO',
    subtitle: 'Laravel + RAWG API Game Discovery Platform',
    rank: '★★★★☆ RANK 9',
    actionLabel: 'VIEW SOURCE ↗',
    url: 'https://github.com/Kiyaa0/GamePedia',
    charImg: SEES_ROSTER[1].main
  },
  {
    arcana: 'IX // HERMIT — CLASSIC AIGIS',
    title: 'ELAINA-DOWNLOADER',
    subtitle: 'Python CLI Automation Utility Repository',
    rank: '★★★★☆ RANK 8',
    actionLabel: 'OPEN REPO ↗',
    url: 'https://github.com/Kiyaa0/elaina-downloader',
    charImg: SEES_ROSTER[2].main
  }
];
