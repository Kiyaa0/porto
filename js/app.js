/**
 * ==========================================================================
 * PERSONA 3 RELOAD: EPISODE AIGIS — PORTFOLIO ENGINE
 * Features:
 *  - Dedicated Episode Aigis DLC Submerged Abyss of Time Background
 *  - Free 12-Member S.E.E.S. Party Character Switcher (Official 3-layer portraits)
 *  - Game-Accurate 4-Beat P3R All-Out Attack (Cut-In -> Rush -> Flash -> Pose + Quote)
 *  - Pure assets/select.mp3 Click SFX Pool + assets/hover.mp3 Hover Pool
 *  - 3 Switchable Themes (AIGIS DLC / ABYSS / DARK HOUR) + Orgia Mode Overdrive
 *  - Real-time Canvas 2D: Blue/Gold Butterflies, Underwater Bubbles, Shards & Ripples
 * ==========================================================================
 */
(function () {
  'use strict';

  // ==========================================================================
  // OFFICIAL ASSET DIRECTORIES (URL-ENCODED)
  // ==========================================================================
  const DIR_STATUS_DLC = 'assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Status%20Portraits%20(DLC)/Status%20Portraits%20(DLC)/';
  const DIR_STATUS_BASE = 'assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Status%20Portraits/';
  const DIR_AOA_DLC = 'assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20Miscellaneous%20-%20All%20Out%20Attack%20Images%20(DLC)/All%20Out%20Attack%20Images%20(DLC)/';
  const DIR_COMMU = 'assets/PC%20_%20Computer%20-%20Persona%203%20Reload%20-%20UI%20-%20Social%20Link%20Menu/';

  function makePortrait(dir, id) {
    return {
      main: `${dir}T_UI_Camp_Status_Character_${id}.png`,
      shadow: `${dir}T_UI_Camp_Status_Character_Shadow_${id}.png`,
      glass: `${dir}T_UI_Camp_Status_Character_Glass_${id}.png`
    };
  }

  // COMPLETE 12-CHARACTER S.E.E.S. ROSTER (FREE CHOICE ON MENU & STATUS!)
  const SEES_ROSTER = [
    {
      key: 'aigis-dlc',
      shortName: 'AIGIS (DLC)',
      speaker: 'AIGIS // WILD CARD',
      code: 'UNIT-07 // EPISODE AIGIS',
      state: 'SUBMERGED IN ABYSS OF TIME',
      arcanaKicker: 'ARCANA XX // AEON & THE FOOL',
      accent: '#ffd54f',
      quote: '"Scanning Rizki\'s portfolio archives... All systems are operational, as they say."',
      ...makePortrait(DIR_STATUS_DLC, '0012')
    },
    {
      key: 'metis',
      shortName: 'METIS',
      speaker: 'METIS // SISTER UNIT',
      code: 'EPISODE AIGIS // METIS',
      state: 'GUARDING THE ABYSS OF TIME',
      arcanaKicker: 'ARCANA XI // STRENGTH',
      accent: '#ff1744',
      quote: '"I\'ll protect Sister\'s portfolio with everything I have! Go ahead and inspect any section!"',
      ...makePortrait(DIR_STATUS_DLC, '0011')
    },
    {
      key: 'aigis-classic',
      shortName: 'AIGIS CLASSIC',
      speaker: 'AIGIS // AEON',
      code: 'UNIT-07 // PAPILLON HEART',
      state: 'CLASSIC RIBBON SYNC',
      arcanaKicker: 'ARCANA XX // AEON',
      accent: '#f5c400',
      quote: '"Every line of code carries meaning. Please explore Rizki\'s projects at your own pace."',
      ...makePortrait(DIR_STATUS_BASE, '0007')
    },
    {
      key: 'makoto',
      shortName: 'MAKOTO',
      speaker: 'MAKOTO YUKI // LEADER',
      code: 'S.E.E.S. // WILD CARD',
      state: 'MEMENTO MORI — SEASIDE ABYSS',
      arcanaKicker: 'ARCANA 0 // THE FOOL',
      accent: '#16cffb',
      quote: '"...Looks solid. Pick a menu option and dive deeper into Rizki\'s work."',
      ...makePortrait(DIR_STATUS_BASE, '0001')
    },
    {
      key: 'yukari',
      shortName: 'YUKARI',
      speaker: 'YUKARI TAKEBA // LOVERS',
      code: 'S.E.E.S. // WIND ARCHER',
      state: 'SUPPORTING FROM REAR',
      arcanaKicker: 'ARCANA VI // THE LOVERS',
      accent: '#ff3ec9',
      quote: '"Whoa, this UI looks seriously stylish! Check out the Projects tab when you get a chance."',
      ...makePortrait(DIR_STATUS_BASE, '0002')
    },
    {
      key: 'junpei',
      shortName: 'JUNPEI',
      speaker: 'JUNPEI IORI // ACE DEFECTIVE',
      code: 'S.E.E.S. // DA MAN',
      state: 'READY FOR A CRITICAL HIT',
      arcanaKicker: 'ARCANA I // THE MAGICIAN',
      accent: '#2979ff',
      quote: '"Ta-da-da-daaa! Rizki leveled up his web dev skills! Hit [F] for the All-Out Attack!"',
      ...makePortrait(DIR_STATUS_BASE, '0003')
    },
    {
      key: 'akihiko',
      shortName: 'AKIHIKO',
      speaker: 'AKIHIKO SANADA // EMPEROR',
      code: 'S.E.E.S. // BOXING CAPTAIN',
      state: 'I\'VE BEEN WAITING FOR THIS',
      arcanaKicker: 'ARCANA IV // THE EMPEROR',
      accent: '#ef4444',
      quote: '"I\'ve been waiting for this! Let\'s see what Rizki built in the Projects & Skills archives."',
      ...makePortrait(DIR_STATUS_BASE, '0004')
    },
    {
      key: 'mitsuru',
      shortName: 'MITSURU',
      speaker: 'MITSURU KIRIJO // EMPRESS',
      code: 'S.E.E.S. // EXECUTIONER',
      state: 'TACTICAL ANALYSIS ACTIVE',
      arcanaKicker: 'ARCANA III // THE EMPRESS',
      accent: '#ff1744',
      quote: '"Très bien. The architecture is well-structured. Review the Status and Resume records."',
      ...makePortrait(DIR_STATUS_BASE, '0005')
    },
    {
      key: 'fuuka',
      shortName: 'FUUKA',
      speaker: 'FUUKA YAMAGISHI // NAVIGATOR',
      code: 'S.E.E.S. // ORACLE SCAN',
      state: 'FULL SCAN COMPLETE',
      arcanaKicker: 'ARCANA II // PRIESTESS',
      accent: '#00e5a8',
      quote: '"*Gasp* I\'m detecting high frontend and backend resonance across four completed projects!"',
      ...makePortrait(DIR_STATUS_BASE, '0006')
    },
    {
      key: 'ken',
      shortName: 'KEN',
      speaker: 'KEN AMADA // JUSTICE',
      code: 'S.E.E.S. // SPEAR UNIT',
      state: 'FOCUSED & READY',
      arcanaKicker: 'ARCANA VIII // JUSTICE',
      accent: '#ff9100',
      quote: '"Everything is neatly organized. Just press Enter or tap any menu command to inspect."',
      ...makePortrait(DIR_STATUS_BASE, '0008')
    },
    {
      key: 'koromaru',
      shortName: 'KOROMARU',
      speaker: 'KOROMARU // STRENGTH',
      code: 'S.E.E.S. // CERBERUS',
      state: 'LOYAL GUARDIAN ONLINE',
      arcanaKicker: 'ARCANA XI // STRENGTH',
      accent: '#ff4d6d',
      quote: '"Arf! Arf! (Koromaru approves of this portfolio and urges you to try Orgia Mode!)"',
      ...makePortrait(DIR_STATUS_BASE, '0009')
    },
    {
      key: 'shinjiro',
      shortName: 'SHINJIRO',
      speaker: 'SHINJIRO ARAGAKI // HIEROPHANT',
      code: 'S.E.E.S. // HEAVY HITTER',
      state: 'LET\'S GET THIS DONE',
      arcanaKicker: 'ARCANA V // HIEROPHANT',
      accent: '#e11d48',
      quote: '"Hmph. Not bad at all. Quit staring and open up those GitHub repositories already."',
      ...makePortrait(DIR_STATUS_BASE, '0010')
    }
  ];

  const AOA_ASSETS = {
    aigis: {
      cutinGlass: DIR_STATUS_DLC + 'T_UI_Camp_Status_Character_Glass_0012.png',
      cutinText: 'ALL-OUT ATTACK // EXECUTE!',
      a1: DIR_AOA_DLC + 'T_Btl_AlloutFinish_Pc12_A1_texture.png',
      a2: DIR_AOA_DLC + 'T_Btl_AlloutFinish_Pc12_A2_texture.png',
      finishText: DIR_AOA_DLC + 'T_Btl_AlloutFinishText_Pc12.png',
      kicker: 'S.E.E.S // ANTI-SHADOW WEAPON VII — AIGIS',
      switchLabel: 'SWITCH: METIS AOA'
    },
    metis: {
      cutinGlass: DIR_STATUS_DLC + 'T_UI_Camp_Status_Character_Glass_0011.png',
      cutinText: 'METIS // FULL ASSAULT!',
      a1: DIR_AOA_DLC + 'T_Btl_AlloutFinish_Pc11_A1_texture.png',
      a2: DIR_AOA_DLC + 'T_Btl_AlloutFinish_Pc11_A2_texture.png',
      finishText: DIR_AOA_DLC + 'T_Btl_AlloutFinishText_Pc11.png',
      kicker: 'EPISODE AIGIS // METIS FINISHER',
      switchLabel: 'SWITCH: AIGIS AOA'
    }
  };

  // Preload Aigis & Metis All-Out Attack textures for instant zero-lag execution
  [
    AOA_ASSETS.aigis.a1, AOA_ASSETS.aigis.a2, AOA_ASSETS.aigis.finishText,
    AOA_ASSETS.metis.a1, AOA_ASSETS.metis.a2, AOA_ASSETS.metis.finishText
  ].forEach((src) => { const i = new Image(); i.src = src; });

  // ==========================================================================
  // PURE OFFICIAL AUDIO ENGINE (assets/select.mp3 FOR ALL CLICKS!)
  // ==========================================================================
  const audioBgm = document.getElementById('audioBgm');
  const audioHover = document.getElementById('audioHover');
  const audioSelect = document.getElementById('audioSelect');
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioBtnText = document.getElementById('audioBtnText');

  let bgmPlaying = false;

  function playSelectSfx(volume = 0.72) {
    if (!audioSelect) return;
    try {
      // Clone audio node so rapid clicks NEVER cut off select.mp3!
      const clone = audioSelect.cloneNode(true);
      clone.volume = volume;
      clone.play().catch(() => {
        audioSelect.currentTime = 0;
        audioSelect.volume = volume;
        audioSelect.play().catch(() => {});
      });
    } catch (e) {}
  }

  function playHoverSfx(volume = 0.45) {
    if (!audioHover) return;
    try {
      const clone = audioHover.cloneNode(true);
      clone.volume = volume;
      clone.play().catch(() => {
        audioHover.currentTime = 0;
        audioHover.volume = volume;
        audioHover.play().catch(() => {});
      });
    } catch (e) {}
  }

  function setBgmState(play) {
    if (!audioBgm || !audioToggleBtn || !audioBtnText) return;
    if (play) {
      audioBgm.volume = 0.42;
      audioBgm.play().then(() => {
        bgmPlaying = true;
        audioBtnText.textContent = 'BGM: ON';
        audioToggleBtn.classList.add('playing');
      }).catch(() => {
        bgmPlaying = false;
        audioBtnText.textContent = 'BGM';
        audioToggleBtn.classList.remove('playing');
      });
    } else {
      audioBgm.pause();
      bgmPlaying = false;
      audioBtnText.textContent = 'BGM';
      audioToggleBtn.classList.remove('playing');
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', () => {
      playSelectSfx();
      setBgmState(!bgmPlaying);
    });
  }

  // ==========================================================================
  // DATASETS
  // ==========================================================================
  const menuItems = [
    {
      id: 'about',
      index: '01',
      label: 'STATUS',
      page: 'about',
      arcana: 'XX // AEON — PERSONAL DOSSIER & SOCIAL STATS',
      desc: 'Inspect Rizki\'s profile dossier, STT Wastukancana background, and animated Social Stats pentagon.',
      watermarkTop: 'EPISODE AIGIS',
      watermarkBot: 'STATUS DOSSIER',
      fontSize: 66,
      offsetX: -14,
      offsetY: 0,
      rot: -2.4,
      skewX: -8,
      skewY: 4
    },
    {
      id: 'skills',
      index: '02',
      label: 'PERSONA',
      page: 'skills',
      arcana: 'I // ATHENA COMPENDIUM — TECHNICAL ARSENAL',
      desc: 'Explore Arcana skill cards: Laravel, Python Flask, JavaScript, MySQL, Git workflow, and Figma UI/UX.',
      watermarkTop: 'ATHENA',
      watermarkBot: 'PERSONA SKILLS',
      fontSize: 62,
      offsetX: 28,
      offsetY: 2,
      rot: 1.8,
      skewX: -11,
      skewY: -4
    },
    {
      id: 'projects',
      index: '03',
      label: 'PROJECTS',
      page: 'projects',
      arcana: 'II // ABYSS OF TIME — COMPLETED MISSIONS',
      desc: 'Live missions: CalcKu (Vercel), GamePedia (RAWG API), elaina-downloader (Python CLI), and uts-pwl.',
      watermarkTop: 'MISSIONS',
      watermarkBot: 'TARGET LOCKED',
      fontSize: 64,
      offsetX: -4,
      offsetY: 4,
      rot: -1.5,
      skewX: -7,
      skewY: 3
    },
    {
      id: 'resume',
      index: '04',
      label: 'RESUME',
      page: 'resume',
      arcana: 'III // CHRONICLE — MEMORY RECORD & TIMELINE',
      desc: 'Structured academic timeline, production launches, technical matrix, and direct repository index.',
      watermarkTop: 'CHRONICLE',
      watermarkBot: 'THE ANSWER',
      fontSize: 58,
      offsetX: 34,
      offsetY: 4,
      rot: 2.1,
      skewX: -10,
      skewY: -3
    },
    {
      id: 'socials',
      index: '05',
      label: 'SOCIAL LINK',
      page: 'socials',
      arcana: 'IV // AEON BONDS — GITHUB & LIVE NETWORK',
      desc: 'Connect directly via GitHub (@Kiyaa0), live Vercel deployments, and open-source repositories.',
      watermarkTop: 'SOCIAL LINK',
      watermarkBot: 'AEON MAX',
      fontSize: 60,
      offsetX: 12,
      offsetY: 6,
      rot: -1.8,
      skewX: -6,
      skewY: 3
    }
  ];

  const socialStatsData = [
    { label: 'FRONTEND', value: 0.91 },
    { label: 'BACKEND', value: 0.88 },
    { label: 'ALGO', value: 0.84 },
    { label: 'UI / UX', value: 0.89 },
    { label: 'DATABASE', value: 0.85 }
  ];

  const skillsData = [
    {
      roman: 'I',
      arcana: 'I // THE MAGICIAN',
      name: 'Laravel (PHP)',
      category: 'backend',
      categoryLabel: 'BACKEND FRAMEWORK',
      level: 88,
      desc: 'Building clean MVC web applications, RESTful API endpoints, structured database migrations, authentication, and Blade templates.',
      tags: ['MVC', 'REST API', 'Eloquent ORM', 'Blade']
    },
    {
      roman: 'II',
      arcana: 'II // PRIESTESS',
      name: 'Flask (Python)',
      category: 'backend',
      categoryLabel: 'PYTHON MICRO-FRAMEWORK',
      level: 86,
      desc: 'Developing symbolic math computation engines with SymPy, lightweight microservices, and fast serverless deployments on Vercel.',
      tags: ['Python 3', 'SymPy', 'Vercel Serverless', 'Jinja2']
    },
    {
      roman: 'III',
      arcana: 'XX // AEON',
      name: 'HTML5, CSS3 & JS',
      category: 'frontend',
      categoryLabel: 'INTERACTIVE FRONTEND',
      level: 93,
      desc: 'Crafting Atlus-grade interactive interfaces: diagonal polygon clip-paths, multi-beat cinematic animations, Canvas 2D FX, and mobile-first layouts.',
      tags: ['Vanilla JS', 'CSS Clip-Path', 'Canvas 2D', 'Motion UI']
    },
    {
      roman: 'IV',
      arcana: 'IV // EMPEROR',
      name: 'MySQL & SQL',
      category: 'tools',
      categoryLabel: 'DATABASE ARCHITECTURE',
      level: 84,
      desc: 'Designing normalized relational schemas, optimizing SQL queries, indexing tables, and maintaining strict relational data integrity.',
      tags: ['ERD Design', 'Normalization', 'Indexing', 'Queries']
    },
    {
      roman: 'V',
      arcana: 'V // HIEROPHANT',
      name: 'Git & GitHub',
      category: 'tools',
      categoryLabel: 'VERSION CONTROL',
      level: 87,
      desc: 'Managing open-source repositories (@Kiyaa0), structured branching workflows, clean commit history, and continuous deployment.',
      tags: ['Git CLI', 'GitHub', 'Branching', 'CI/CD']
    },
    {
      roman: 'VI',
      arcana: 'VI // LOVERS',
      name: 'Figma UI/UX',
      category: 'frontend',
      categoryLabel: 'INTERFACE & MOTION DESIGN',
      level: 86,
      desc: 'Designing wireframes, bold typographic design systems, interactive prototypes, and responsive layouts before production coding.',
      tags: ['Wireframing', 'Design System', 'Prototyping', 'Typography']
    },
    {
      roman: 'VII',
      arcana: 'VII // CHARIOT',
      name: 'Python Automation',
      category: 'backend',
      categoryLabel: 'CLI & SCRIPTING',
      level: 83,
      desc: 'Engineering fast, reliable Python CLI utilities and automated media downloaders designed for effortless terminal workflows.',
      tags: ['CLI Tooling', 'Scripting', 'File I/O', 'Automation']
    }
  ];

  const projectsData = [
    {
      roman: 'I',
      title: 'CalcKu — Calculus Solver',
      shortSub: 'Python Flask • SymPy • Vercel',
      status: 'LIVE ON VERCEL',
      badge: 'WEB APP',
      desc: 'Interactive calculus web app that computes symbolic derivatives and integrals automatically using Python Flask & SymPy — clean, instant, and ready to use right in the browser.',
      stack: ['Python', 'Flask', 'SymPy', 'HTML/CSS', 'Vercel'],
      highlight: 'Real-time symbolic calculus solver for derivatives & integrals with zero local setup.',
      demoUrl: 'https://calcku.vercel.app',
      repoUrl: 'https://github.com/Kiyaa0/kalkulator-kalkulus'
    },
    {
      roman: 'II',
      title: 'GamePedia',
      shortSub: 'Laravel • RAWG API • Game Catalog',
      status: 'GITHUB REPOSITORY',
      badge: 'FULL-STACK',
      desc: 'Modern game discovery and tracking web app consuming live data from RAWG API — browse game details, ratings, platforms, and track favorite titles effortlessly.',
      stack: ['Laravel', 'PHP', 'RAWG API', 'Blade', 'MySQL'],
      highlight: 'RESTful RAWG API integration with fast search and structured game detail views.',
      demoUrl: null,
      repoUrl: 'https://github.com/Kiyaa0/GamePedia'
    },
    {
      roman: 'III',
      title: 'elaina-downloader',
      shortSub: 'Python • CLI Automation Tool',
      status: 'OPEN SOURCE CLI',
      badge: 'AUTOMATION',
      desc: 'Python CLI download automation project built for speed, reliability, and streamlined batch file fetching right from the command line.',
      stack: ['Python', 'CLI', 'Automation', 'Networking'],
      highlight: 'Lightweight terminal automation engineered for fast and repeatable downloads.',
      demoUrl: null,
      repoUrl: 'https://github.com/Kiyaa0/elaina-downloader'
    },
    {
      roman: 'IV',
      title: 'uts-pwl (Dynamic Web)',
      shortSub: 'PHP • MySQL • Advanced Web Programming',
      status: 'ACADEMIC MILESTONE',
      badge: 'BACKEND',
      desc: 'Structured dynamic web programming evaluation built with PHP and MySQL database integration following clean academic engineering standards.',
      stack: ['PHP', 'MySQL', 'CRUD', 'Web Architecture'],
      highlight: 'End-to-end dynamic CRUD architecture with clean relational database integration.',
      demoUrl: null,
      repoUrl: 'https://github.com/Kiyaa0/uts-pwl'
    }
  ];

  const resumeSections = [
    {
      id: 'events',
      title: 'Event List',
      subtitle: 'Academic & Release Timeline',
      helper: 'Use ▲/▼ for sections, ◄/► for rows, Enter to launch links.',
      rows: [
        {
          title: 'STT Wastukancana Purwakarta',
          meta: 'B.Sc. Informatics Engineering — Morning Class B (Active)',
          description: 'Focusing on Algorithms & Data Structures, Discrete Mathematics, Statistics, Relational Databases, and Full-Stack Web Engineering.'
        },
        {
          title: 'CalcKu Production Launch',
          meta: 'Vercel Live Deployment',
          description: 'Designed and deployed a live symbolic calculus web calculator (derivatives & integrals) powered by Python Flask & SymPy.',
          href: 'https://calcku.vercel.app'
        },
        {
          title: 'GamePedia & Open Source Work',
          meta: 'GitHub (@Kiyaa0)',
          description: 'Actively publishing public web apps, Laravel + RAWG API integrations, Python CLI tools, and Persona 3 Reload interactive UI experiments.',
          href: 'https://github.com/Kiyaa0'
        }
      ]
    },
    {
      id: 'skills',
      title: 'Skills Matrix',
      subtitle: 'Technical & Creative Stack',
      helper: 'Core technical stack applied across practical web engineering builds.',
      rows: [
        {
          title: 'Laravel (PHP) & Flask (Python)',
          meta: 'Backend Engineering',
          description: 'MVC architecture, REST APIs, SymPy symbolic computing, authentication, and serverless cloud deployment.'
        },
        {
          title: 'HTML5, Modern CSS & Vanilla JS',
          meta: 'Interactive Frontend',
          description: 'Atlus / Persona 3 Reload inspired UI motion, clip-path geometry, Canvas 2D particles, and mobile-responsive engineering.'
        },
        {
          title: 'MySQL, Git/GitHub & Figma',
          meta: 'Database, Version Control & Design',
          description: 'Relational SQL design, Git collaboration workflows, and visual UI/UX prototyping.'
        }
      ]
    },
    {
      id: 'projects',
      title: 'Project Index',
      subtitle: 'Direct Launch Links',
      helper: 'Press Enter or tap OPEN ↗ to visit the live demo or GitHub repository.',
      rows: projectsData.map((p) => ({
        title: p.title,
        meta: p.shortSub,
        description: p.desc,
        href: p.demoUrl || p.repoUrl
      }))
    }
  ];

  const socialsList = [
    {
      arcana: 'ARCANA XX // AEON (AIGIS)',
      title: 'GITHUB (@Kiyaa0)',
      subtitle: 'Open Source Repositories, Codebase & Contributions',
      rank: '★★★★★ MAX',
      actionLabel: 'VISIT GITHUB ↗',
      url: 'https://github.com/Kiyaa0',
      charImg: DIR_COMMU + 'T_UI_Camp_Commu_Bustup_2200.png'
    },
    {
      arcana: 'ARCANA 0 // WILD CARD (EP. AIGIS)',
      title: 'CALCKU WEB APP',
      subtitle: 'Live Production Calculus App on Vercel (Flask + SymPy)',
      rank: '★★★★★ MAX',
      actionLabel: 'LAUNCH APP ↗',
      url: 'https://calcku.vercel.app',
      charImg: SEES_ROSTER[0].main
    },
    {
      arcana: 'ARCANA XI // STRENGTH (METIS)',
      title: 'GAMEPEDIA REPO',
      subtitle: 'Laravel + RAWG API Interactive Game Discovery Platform',
      rank: '★★★★☆ RANK 9',
      actionLabel: 'VIEW SOURCE ↗',
      url: 'https://github.com/Kiyaa0/GamePedia',
      charImg: SEES_ROSTER[1].main
    },
    {
      arcana: 'ARCANA XX // AEON (CLASSIC AIGIS)',
      title: 'ELAINA-DOWNLOADER',
      subtitle: 'Python CLI Automation Utility Repository',
      rank: '★★★★☆ RANK 8',
      actionLabel: 'OPEN REPO ↗',
      url: 'https://github.com/Kiyaa0/elaina-downloader',
      charImg: SEES_ROSTER[2].main
    }
  ];

  // ==========================================================================
  // STATE & DOM REFERENCES
  // ==========================================================================
  const THEMES = [
    { className: 'theme-aigis', label: 'AIGIS DLC', periodOverride: 'ABYSS OF TIME' },
    { className: 'theme-abyss', label: 'ABYSS', periodOverride: null },
    { className: 'theme-dark-hour', label: 'DARK HOUR', periodOverride: 'DARK HOUR' }
  ];
  let themeIndex = 0; // Default: Episode Aigis DLC Background!
  let selectedCharIndex = 0; // Default: Episode Aigis (0012), freely switchable among all 12!
  let orgiaActive = false;
  let aoaActive = false;
  let aoaCharMode = 'aigis';
  let aoaTimers = [];

  let activeMenuIndex = 0;
  let activeSkillFilter = 'all';
  let activeSkillIndex = 0;
  let activeProjectIndex = 0;
  let activeSectionIndex = 0;
  let activeRowIndex = 0;
  let activeSocialIndex = 0;
  let currentScreen = 'menu';
  let isTransitioning = false;
  let introDismissed = false;

  const p3Intro = document.getElementById('p3Intro');
  const introEnterBtn = document.getElementById('introEnterBtn');
  const globalBackBtn = document.getElementById('globalBackBtn');
  const themeCycleBtn = document.getElementById('themeCycleBtn');
  const themeCycleLabel = document.getElementById('themeCycleLabel');
  const orgiaToggleBtn = document.getElementById('orgiaToggleBtn');
  const orgiaLabel = document.getElementById('orgiaLabel');
  const aoaTriggerBtn = document.getElementById('aoaTriggerBtn');
  const calendarHud = document.getElementById('calendarHud');
  const philTickerText = document.getElementById('philTickerText');

  const bgLayer = document.getElementById('bgLayer');
  const bgVideoMain = document.getElementById('bgVideoMain');
  const bgWatermark = document.getElementById('bgWatermark');
  const wmTop = document.getElementById('wmTop');
  const wmBot = document.getElementById('wmBot');

  const charStage = document.getElementById('charStage');
  const stageGlassImg = document.getElementById('stageGlassImg');
  const stageCharShadow = document.getElementById('stageCharShadow');
  const stageCharMain = document.getElementById('stageCharMain');
  const stageCharCode = document.getElementById('stageCharCode');
  const stageCharState = document.getElementById('stageCharState');

  // S.E.E.S. Character Switcher DOM
  const seesActiveName = document.getElementById('seesActiveName');
  const seesRosterStrip = document.getElementById('seesRosterStrip');
  const charPrevBtn = document.getElementById('charPrevBtn');
  const charNextBtn = document.getElementById('charNextBtn');
  const charRandomBtn = document.getElementById('charRandomBtn');

  const mainMenuNav = document.getElementById('mainMenuNav');
  const menuIndexBadge = document.getElementById('menuIndexBadge');
  const menuArcanaSub = document.getElementById('menuArcanaSub');
  const menuActiveDesc = document.getElementById('menuActiveDesc');
  const aigisDiagSpeaker = document.getElementById('aigisDiagSpeaker');
  const aigisDiagText = document.getElementById('aigisDiagText');
  const diagEyeImg = document.getElementById('diagEyeImg');

  const screens = {
    menu: document.getElementById('screen-menu'),
    about: document.getElementById('screen-about'),
    skills: document.getElementById('screen-skills'),
    projects: document.getElementById('screen-projects'),
    resume: document.getElementById('screen-resume'),
    socials: document.getElementById('screen-socials')
  };

  const p3Transition = document.getElementById('p3Transition');
  const p3TransFlashText = document.getElementById('p3TransFlashText');

  // Status screen refs
  const radarDataPoly = document.getElementById('radarDataPoly');
  const radarNodes = document.getElementById('radarNodes');
  const aboutPanel = document.getElementById('aboutPanel');
  const aboutGoProjectsBtn = document.getElementById('aboutGoProjectsBtn');
  const aboutPlayAoaBtn = document.getElementById('aboutPlayAoaBtn');
  const statusArcanaKicker = document.getElementById('statusArcanaKicker');
  const statusGlassBg = document.getElementById('statusGlassBg');
  const statusCharShadow = document.getElementById('statusCharShadow');
  const statusCharImg = document.getElementById('statusCharImg');
  const statusPrevCharBtn = document.getElementById('statusPrevCharBtn');
  const statusNextCharBtn = document.getElementById('statusNextCharBtn');
  const statusCurCharLabel = document.getElementById('statusCurCharLabel');

  // Skills screen refs
  const skillsFilterBar = document.getElementById('skillsFilterBar');
  const skillsGrid = document.getElementById('skillsGrid');
  const spotArcana = document.getElementById('spotArcana');
  const spotName = document.getElementById('spotName');
  const spotRole = document.getElementById('spotRole');
  const spotLv = document.getElementById('spotLv');
  const spotBar = document.getElementById('spotBar');
  const spotDesc = document.getElementById('spotDesc');
  const spotTags = document.getElementById('spotTags');

  // Projects screen refs
  const projectsList = document.getElementById('projectsList');
  const projCountNum = document.getElementById('projCountNum');
  const projCountTotal = document.getElementById('projCountTotal');
  const projRoman = document.getElementById('projRoman');
  const projStatus = document.getElementById('projStatus');
  const projTitle = document.getElementById('projTitle');
  const projTagline = document.getElementById('projTagline');
  const projDesc = document.getElementById('projDesc');
  const projStackPills = document.getElementById('projStackPills');
  const projHighlight = document.getElementById('projHighlight');
  const projActions = document.getElementById('projActions');

  // Resume & Socials refs
  const resumeNavList = document.getElementById('resumeNavList');
  const resumePanelTitle = document.getElementById('resumePanelTitle');
  const resumePanelSubtitle = document.getElementById('resumePanelSubtitle');
  const resumeRows = document.getElementById('resumeRows');
  const resumeDetailText = document.getElementById('resumeDetailText');
  const resumeHelper = document.getElementById('resumeHelper');
  const socialsBarsContainer = document.getElementById('socialsBarsContainer');

  // All-Out Attack Overlay refs
  const p3AoaOverlay = document.getElementById('p3AoaOverlay');
  const aoaCutinEyeImg = document.getElementById('aoaCutinEyeImg');
  const aoaCutinLabel = document.getElementById('aoaCutinLabel');
  const aoaCharGhost = document.getElementById('aoaCharGhost');
  const aoaCharA1 = document.getElementById('aoaCharA1');
  const aoaCharA2 = document.getElementById('aoaCharA2');
  const aoaQuoteKicker = document.getElementById('aoaQuoteKicker');
  const aoaFinishTextImg = document.getElementById('aoaFinishTextImg');
  const aoaSwitchCharBtn = document.getElementById('aoaSwitchCharBtn');
  const aoaReplayBtn = document.getElementById('aoaReplayBtn');
  const aoaCloseBtn = document.getElementById('aoaCloseBtn');

  if (bgVideoMain) {
    bgVideoMain.addEventListener('error', () => { bgVideoMain.style.display = 'none'; });
  }

  // ==========================================================================
  // 1. FREE 12-CHARACTER S.E.E.S. ROSTER ENGINE
  // ==========================================================================
  function buildRosterStrip() {
    if (!seesRosterStrip) return;
    seesRosterStrip.innerHTML = '';
    SEES_ROSTER.forEach((ch, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sees-char-pill ${idx === selectedCharIndex ? 'active' : ''}`;
      btn.textContent = ch.shortName;
      btn.dataset.index = String(idx);
      btn.addEventListener('click', () => {
        playSelectSfx();
        setSelectedCharacter(idx);
      });
      seesRosterStrip.appendChild(btn);
    });
  }

  function setSelectedCharacter(idx, silent = false) {
    selectedCharIndex = ((idx % SEES_ROSTER.length) + SEES_ROSTER.length) % SEES_ROSTER.length;
    const ch = SEES_ROSTER[selectedCharIndex];

    // Update dynamic character accent CSS variable!
    document.documentElement.style.setProperty('--char-accent', ch.accent);

    // Update Main Stage floating submerged portrait (Shadow + Main + Glass)
    if (stageCharMain) {
      stageCharMain.style.opacity = '0';
      if (stageCharShadow) stageCharShadow.style.opacity = '0';
      setTimeout(() => {
        stageCharMain.src = ch.main;
        if (stageCharShadow) stageCharShadow.src = ch.shadow;
        if (stageGlassImg) stageGlassImg.src = ch.glass;
        stageCharMain.style.opacity = '1';
        if (stageCharShadow) stageCharShadow.style.opacity = '0.68';
      }, 90);
    }
    if (stageCharCode) stageCharCode.textContent = ch.code;
    if (stageCharState) stageCharState.textContent = ch.state;

    // Update Dialogue & Roster Labels
    if (seesActiveName) seesActiveName.textContent = ch.shortName;
    if (aigisDiagSpeaker) aigisDiagSpeaker.textContent = ch.speaker;
    if (aigisDiagText) aigisDiagText.textContent = ch.quote;
    if (diagEyeImg) diagEyeImg.src = ch.glass;

    // Sync Status Screen Portrait too!
    if (statusGlassBg) statusGlassBg.src = ch.glass;
    if (statusCharShadow) statusCharShadow.src = ch.shadow;
    if (statusCharImg) statusCharImg.src = ch.main;
    if (statusArcanaKicker) statusArcanaKicker.textContent = ch.arcanaKicker;
    if (statusCurCharLabel) statusCurCharLabel.textContent = ch.shortName;

    // Highlight active pill & scroll into view
    if (seesRosterStrip) {
      const pills = seesRosterStrip.querySelectorAll('.sees-char-pill');
      pills.forEach((p, i) => {
        const isAct = i === selectedCharIndex;
        p.classList.toggle('active', isAct);
        if (isAct && !silent) {
          p.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' });
        }
      });
    }

    if (!silent) {
      spawnRipple(window.innerWidth * 0.28, window.innerHeight * 0.55, false);
    }
  }

  if (charPrevBtn) {
    charPrevBtn.addEventListener('click', () => {
      playSelectSfx();
      setSelectedCharacter(selectedCharIndex - 1);
    });
  }
  if (charNextBtn) {
    charNextBtn.addEventListener('click', () => {
      playSelectSfx();
      setSelectedCharacter(selectedCharIndex + 1);
    });
  }
  if (charRandomBtn) {
    charRandomBtn.addEventListener('click', () => {
      playSelectSfx();
      let rnd = selectedCharIndex;
      while (rnd === selectedCharIndex) rnd = Math.floor(Math.random() * SEES_ROSTER.length);
      setSelectedCharacter(rnd);
    });
  }
  if (statusPrevCharBtn) {
    statusPrevCharBtn.addEventListener('click', () => {
      playSelectSfx();
      setSelectedCharacter(selectedCharIndex - 1);
    });
  }
  if (statusNextCharBtn) {
    statusNextCharBtn.addEventListener('click', () => {
      playSelectSfx();
      setSelectedCharacter(selectedCharIndex + 1);
    });
  }

  // ==========================================================================
  // 2. REAL-TIME CANVAS 2D: BLUE/GOLD BUTTERFLIES, BUBBLES, SHARDS & RIPPLES
  // ==========================================================================
  const fxCanvas = document.getElementById('p3FxCanvas');
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;
  let cw = window.innerWidth;
  let ch = window.innerHeight;

  const bubbles = [];
  const shards = [];
  const butterflies = [];
  const ripples = [];
  const sparks = [];

  function resizeCanvas() {
    if (!fxCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth;
    ch = window.innerHeight;
    fxCanvas.width = cw * dpr;
    fxCanvas.height = ch * dpr;
    if (fxCtx) fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    bubbles.length = 0;
    shards.length = 0;
    butterflies.length = 0;

    const bubbleCount = Math.min(28, Math.max(12, Math.floor(cw / 50)));
    const shardCount = Math.min(16, Math.max(7, Math.floor(cw / 95)));
    const butterflyCount = Math.min(7, Math.max(3, Math.floor(cw / 230)));

    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 2 + Math.random() * 7.5,
        speedY: 0.32 + Math.random() * 1.05,
        swayAmp: 0.3 + Math.random() * 0.85,
        swayFreq: 0.008 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.32
      });
    }

    for (let i = 0; i < shardCount; i++) {
      shards.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        size: 10 + Math.random() * 25,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.25 - Math.random() * 0.55,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.015,
        alpha: 0.10 + Math.random() * 0.22,
        isRed: Math.random() > 0.52
      });
    }

    for (let i = 0; i < butterflyCount; i++) {
      butterflies.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.65),
        vy: -0.25 - Math.random() * 0.45,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.12 + Math.random() * 0.08,
        size: 7 + Math.random() * 6,
        isGold: Math.random() > 0.5
      });
    }
  }

  function spawnRipple(x, y, intense = false) {
    ripples.push({ x, y, r: 8, maxR: intense ? 240 : 125, alpha: intense ? 0.88 : 0.6, lineWidth: intense ? 3.5 : 2 });
    if (intense) ripples.push({ x, y, r: 2, maxR: 165, alpha: 0.72, lineWidth: 1.5 });
    const count = intense ? 16 : 8;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = (intense ? 3.8 : 1.8) + Math.random() * 4.2;
      sparks.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        size: 3 + Math.random() * 5.5, life: 1, decay: 0.022 + Math.random() * 0.024, isAccent: Math.random() > 0.5
      });
    }
  }

  function drawButterfly(ctx, bf, speedMult) {
    bf.x += bf.vx * speedMult;
    bf.y += (bf.vy + Math.sin(bf.wingPhase * 0.35) * 0.4) * speedMult;
    bf.wingPhase += bf.wingSpeed * speedMult;

    if (bf.y < -40) { bf.y = ch + 40; bf.x = Math.random() * cw; }
    if (bf.x < -40) bf.x = cw + 40;
    if (bf.x > cw + 40) bf.x = -40;

    const flap = Math.abs(Math.sin(bf.wingPhase));
    const s = bf.size;
    const isDark = THEMES[themeIndex].className === 'theme-dark-hour';
    const wingCol = isDark
      ? 'rgba(43, 255, 168, 0.72)'
      : (bf.isGold ? 'rgba(255, 213, 79, 0.72)' : 'rgba(34, 184, 255, 0.78)');

    ctx.save();
    ctx.translate(bf.x, bf.y);
    ctx.rotate(Math.atan2(bf.vy, bf.vx) + Math.PI / 2);
    ctx.fillStyle = wingCol;
    ctx.shadowBlur = 12;
    ctx.shadowColor = wingCol;
    ctx.beginPath();
    ctx.ellipse(-s * 0.45 * flap, -s * 0.2, s * 0.65 * flap, s * 0.45, -0.4, 0, Math.PI * 2);
    ctx.ellipse(-s * 0.32 * flap, s * 0.32, s * 0.42 * flap, s * 0.3, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.45 * flap, -s * 0.2, s * 0.65 * flap, s * 0.45, 0.4, 0, Math.PI * 2);
    ctx.ellipse(s * 0.32 * flap, s * 0.32, s * 0.42 * flap, s * 0.3, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function renderFxLoop() {
    if (!fxCtx) return;
    fxCtx.clearRect(0, 0, cw, ch);

    const curTheme = THEMES[themeIndex].className;
    const speedMult = orgiaActive ? 2.15 : 1;

    const primaryRgb = curTheme === 'theme-dark-hour'
      ? '43, 255, 168'
      : (curTheme === 'theme-abyss' ? '22, 207, 251' : '255, 213, 79');
    const seaRgb = curTheme === 'theme-dark-hour' ? '140, 255, 203' : '34, 184, 255';
    const accentRgb = curTheme === 'theme-dark-hour' ? '255, 214, 10' : '255, 23, 68';

    for (let i = 0; i < shards.length; i++) {
      const s = shards[i];
      s.x += s.vx * speedMult;
      s.y += s.vy * speedMult;
      s.rot += s.vRot * speedMult;
      if (s.y < -60) { s.y = ch + 60; s.x = Math.random() * cw; }
      if (s.x < -60) s.x = cw + 60;
      if (s.x > cw + 60) s.x = -60;

      const rgb = (curTheme === 'theme-aigis' && s.isRed) ? accentRgb : primaryRgb;
      fxCtx.save();
      fxCtx.translate(s.x, s.y);
      fxCtx.rotate(s.rot);
      fxCtx.beginPath();
      fxCtx.moveTo(0, -s.size);
      fxCtx.lineTo(s.size * 0.65, s.size * 0.55);
      fxCtx.lineTo(-s.size * 0.45, s.size * 0.85);
      fxCtx.closePath();
      fxCtx.fillStyle = `rgba(${rgb}, ${s.alpha * 0.42})`;
      fxCtx.fill();
      fxCtx.strokeStyle = `rgba(${rgb}, ${s.alpha})`;
      fxCtx.lineWidth = 1;
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = 0; i < bubbles.length; i++) {
      const b = bubbles[i];
      b.y -= b.speedY * speedMult;
      b.phase += b.swayFreq * speedMult;
      b.x += Math.sin(b.phase) * b.swayAmp;
      if (b.y < -20) { b.y = ch + 20; b.x = Math.random() * cw; }
      fxCtx.beginPath();
      fxCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      fxCtx.strokeStyle = `rgba(${seaRgb}, ${b.alpha})`;
      fxCtx.lineWidth = 1.2;
      fxCtx.stroke();
      fxCtx.beginPath();
      fxCtx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, Math.PI * 2);
      fxCtx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 1.2})`;
      fxCtx.fill();
    }

    for (let i = 0; i < butterflies.length; i++) {
      drawButterfly(fxCtx, butterflies[i], speedMult);
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += (rp.maxR - rp.r) * 0.11 + 1.8;
      rp.alpha *= 0.92;
      fxCtx.beginPath();
      fxCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      fxCtx.strokeStyle = `rgba(${primaryRgb}, ${rp.alpha})`;
      fxCtx.lineWidth = rp.lineWidth;
      fxCtx.stroke();
      if (rp.alpha < 0.02 || rp.r >= rp.maxR) ripples.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.94;
      sp.vy *= 0.94;
      sp.life -= sp.decay;
      if (sp.life <= 0) { sparks.splice(i, 1); continue; }
      fxCtx.save();
      fxCtx.translate(sp.x, sp.y);
      fxCtx.rotate(Math.PI / 4);
      fxCtx.fillStyle = `rgba(${sp.isAccent ? accentRgb : primaryRgb}, ${sp.life})`;
      fxCtx.fillRect(-sp.size / 2, -sp.size / 2, sp.size, sp.size);
      fxCtx.restore();
    }

    requestAnimationFrame(renderFxLoop);
  }

  resizeCanvas();
  initParticles();
  window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });
  requestAnimationFrame(renderFxLoop);

  window.addEventListener('pointerdown', (e) => {
    spawnRipple(e.clientX, e.clientY, orgiaActive);
  });

  // ==========================================================================
  // 3. 3D DEPTH MOUSE PARALLAX & TARGETING RETICLE
  // ==========================================================================
  const p3Cursor = document.getElementById('p3Cursor');
  let targetMouseX = 0;
  let targetMouseY = 0;
  let currentMouseX = 0;
  let currentMouseY = 0;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    if (p3Cursor) {
      p3Cursor.classList.add('visible');
      p3Cursor.style.left = `${e.clientX}px`;
      p3Cursor.style.top = `${e.clientY}px`;
      const interactive = e.target.closest('a, button, .p3-row, .sc-bar, .p3-calendar-hud');
      p3Cursor.classList.toggle('hovering', Boolean(interactive));
    }
  });

  document.addEventListener('mouseleave', () => {
    if (p3Cursor) p3Cursor.classList.remove('visible');
  });

  function animateParallax() {
    currentMouseX += (targetMouseX - currentMouseX) * 0.08;
    currentMouseY += (targetMouseY - currentMouseY) * 0.08;

    if (bgLayer) {
      bgLayer.style.transform = `translate3d(${currentMouseX * -14}px, ${currentMouseY * -10}px, 0)`;
    }
    if (bgWatermark) {
      bgWatermark.style.transform = `rotate(-10deg) scale(1.12) translate3d(${currentMouseX * -22}px, ${currentMouseY * -12}px, 0)`;
    }
    if (currentScreen === 'menu') {
      if (stageCharMain) {
        stageCharMain.style.transform = `translateX(calc(-50% + ${currentMouseX * 14}px)) translateY(${currentMouseY * 8}px)`;
      }
      if (stageCharShadow) {
        stageCharShadow.style.transform = `translateX(calc(-50% - 18px + ${currentMouseX * 26}px)) translateY(${10 + currentMouseY * 14}px)`;
      }
    }

    requestAnimationFrame(animateParallax);
  }
  requestAnimationFrame(animateParallax);

  // ==========================================================================
  // 4. GAME-ACCURATE 4-BEAT P3R ALL-OUT ATTACK CONTROLLER!
  //    Beat 1: Glass Eye Cut-In -> Beat 2: Multi-Hit Rush & Comic Dust ->
  //    Beat 3: Exposure Shutter Flash -> Beat 4: Pose Slam + "TARGET NEUTRALIZED."
  // ==========================================================================
  function clearAoaTimers() {
    aoaTimers.forEach((t) => clearTimeout(t));
    aoaTimers = [];
  }

  function applyAoaCharacter(charKey) {
    aoaCharMode = charKey === 'metis' ? 'metis' : 'aigis';
    const data = AOA_ASSETS[aoaCharMode];
    if (p3AoaOverlay) p3AoaOverlay.classList.toggle('aoa-metis', aoaCharMode === 'metis');
    if (aoaCutinEyeImg) aoaCutinEyeImg.src = data.cutinGlass;
    if (aoaCutinLabel) aoaCutinLabel.textContent = data.cutinText;
    if (aoaCharGhost) aoaCharGhost.src = data.a1;
    if (aoaCharA1) aoaCharA1.src = data.a1;
    if (aoaCharA2) aoaCharA2.src = data.a2;
    if (aoaQuoteKicker) aoaQuoteKicker.textContent = data.kicker;
    if (aoaFinishTextImg) aoaFinishTextImg.src = data.finishText;
    if (aoaSwitchCharBtn) aoaSwitchCharBtn.textContent = data.switchLabel;
  }

  function triggerAllOutAttack(charKey = aoaCharMode) {
    if (!p3AoaOverlay) return;
    clearAoaTimers();
    applyAoaCharacter(charKey);

    aoaActive = true;
    p3AoaOverlay.classList.remove('active', 'phase-cutin', 'phase-rush', 'phase-flash', 'phase-finisher');
    void p3AoaOverlay.offsetWidth;

    // BEAT 1 (0ms): Shattered Glass Eye Cut-In
    p3AoaOverlay.classList.add('active', 'phase-cutin');
    p3AoaOverlay.setAttribute('aria-hidden', 'false');
    playSelectSfx(0.8);
    spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, true);

    // BEAT 2 (440ms): Multi-Hit Rush & Comic Explosion Cloud ("WEAK!! 1 MORE! CRITICAL!!")
    aoaTimers.push(setTimeout(() => {
      p3AoaOverlay.classList.remove('phase-cutin');
      p3AoaOverlay.classList.add('phase-rush');
      playHoverSfx(0.65);
      spawnRipple(window.innerWidth * 0.35, window.innerHeight * 0.45, true);
    }, 440));

    aoaTimers.push(setTimeout(() => {
      playHoverSfx(0.65);
      spawnRipple(window.innerWidth * 0.65, window.innerHeight * 0.55, true);
    }, 640));

    // BEAT 3 (920ms): High-Exposure Camera Impact Flash
    aoaTimers.push(setTimeout(() => {
      p3AoaOverlay.classList.add('phase-flash');
      playSelectSfx(0.95);
    }, 920));

    // BEAT 4 (1020ms): Official P3R Finisher Slam (Aigis Pose + "TARGET NEUTRALIZED.")
    aoaTimers.push(setTimeout(() => {
      p3AoaOverlay.classList.remove('phase-rush');
      p3AoaOverlay.classList.add('phase-finisher');
      spawnRipple(window.innerWidth * 0.55, window.innerHeight * 0.48, true);
    }, 1020));
  }

  function closeAllOutAttack() {
    if (!aoaActive || !p3AoaOverlay) return;
    clearAoaTimers();
    aoaActive = false;
    playSelectSfx(0.55);
    p3AoaOverlay.classList.remove('active', 'phase-cutin', 'phase-rush', 'phase-flash', 'phase-finisher');
    p3AoaOverlay.setAttribute('aria-hidden', 'true');
  }

  if (aoaTriggerBtn) aoaTriggerBtn.addEventListener('click', () => triggerAllOutAttack('aigis'));
  if (aboutPlayAoaBtn) aboutPlayAoaBtn.addEventListener('click', () => triggerAllOutAttack('aigis'));
  if (aoaReplayBtn) {
    aoaReplayBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerAllOutAttack(aoaCharMode);
    });
  }
  if (aoaSwitchCharBtn) {
    aoaSwitchCharBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      triggerAllOutAttack(aoaCharMode === 'aigis' ? 'metis' : 'aigis');
    });
  }
  if (aoaCloseBtn) {
    aoaCloseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeAllOutAttack();
    });
  }
  if (p3AoaOverlay) {
    p3AoaOverlay.addEventListener('click', (e) => {
      if (!e.target.closest('.aoa-controls-bar')) closeAllOutAttack();
    });
  }

  // ==========================================================================
  // 5. THEME SWITCHER (AIGIS DLC / ABYSS / DARK HOUR) + ORGIA MODE + CLOCK
  // ==========================================================================
  const hudMonth = document.getElementById('hudMonth');
  const hudDay = document.getElementById('hudDay');
  const hudWeekday = document.getElementById('hudWeekday');
  const hudPeriod = document.getElementById('hudPeriod');
  const hudClock = document.getElementById('hudClock');
  const hudMoonPhase = document.getElementById('hudMoonPhase');
  const hudMoonDays = document.getElementById('hudMoonDays');
  const hudMoonShadow = document.getElementById('hudMoonShadow');

  function updateCalendarAndMoon() {
    const now = new Date();
    const curTheme = THEMES[themeIndex];
    const months = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const weekdays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const hrs = now.getHours();
    const mins = String(now.getMinutes()).padStart(2, '0');

    if (hudMonth) hudMonth.textContent = months;
    if (hudDay) hudDay.textContent = day;
    if (hudWeekday) hudWeekday.textContent = weekdays[now.getDay()];
    if (hudClock) hudClock.textContent = curTheme.className === 'theme-dark-hour' ? '00:00' : `${String(hrs).padStart(2, '0')}:${mins}`;

    let period = curTheme.periodOverride;
    if (!period) {
      if (hrs >= 5 && hrs < 12) period = 'MORNING';
      else if (hrs >= 12 && hrs < 15) period = 'AFTERNOON';
      else if (hrs >= 15 && hrs < 18) period = 'AFTER SCHOOL';
      else if (hrs >= 18 && hrs < 23) period = 'EVENING';
      else period = 'LATE NIGHT';
    }
    if (hudPeriod) hudPeriod.textContent = orgiaActive ? 'ORGIA OVERDRIVE' : period;

    const synodicMonth = 29.53058867;
    const refNewMoon = Date.UTC(2000, 0, 6, 18, 14, 0);
    const daysSince = (now.getTime() - refNewMoon) / 86400000;
    const cycleAge = ((daysSince % synodicMonth) + synodicMonth) % synodicMonth;
    let daysToFull = Math.round(synodicMonth / 2 - cycleAge);
    if (daysToFull < 0) daysToFull += Math.round(synodicMonth);

    let phaseName = 'WAXING';
    if (cycleAge < 1.8 || cycleAge > 27.7) phaseName = 'NEW MOON';
    else if (cycleAge < 6.4) phaseName = 'WAXING CRESCENT';
    else if (cycleAge < 8.4) phaseName = 'HALF MOON';
    else if (cycleAge < 13.5) phaseName = 'WAXING GIBBOUS';
    else if (cycleAge < 16.2) phaseName = 'FULL MOON';
    else if (cycleAge < 21.2) phaseName = 'WANING GIBBOUS';
    else if (cycleAge < 23.2) phaseName = 'HALF MOON';
    else phaseName = 'WANING CRESCENT';

    if (hudMoonPhase) hudMoonPhase.textContent = phaseName;
    if (hudMoonDays) hudMoonDays.textContent = daysToFull === 0 ? 'TONIGHT!' : `FULL: ${daysToFull}D`;
    if (hudMoonShadow) {
      const offsetPct = (cycleAge / synodicMonth - 0.5) * 200;
      hudMoonShadow.style.transform = `translateX(${offsetPct}%)`;
    }
  }

  function cycleTheme() {
    playSelectSfx();
    themeIndex = (themeIndex + 1) % THEMES.length;
    document.body.classList.remove('theme-aigis', 'theme-abyss', 'theme-dark-hour');
    const cur = THEMES[themeIndex];
    document.body.classList.add(cur.className);
    if (themeCycleLabel) themeCycleLabel.textContent = cur.label;
    spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, true);
    updateCalendarAndMoon();
  }

  function toggleOrgiaMode() {
    playSelectSfx();
    orgiaActive = !orgiaActive;
    document.body.classList.toggle('orgia-active', orgiaActive);
    if (orgiaToggleBtn) orgiaToggleBtn.classList.toggle('active', orgiaActive);
    if (orgiaLabel) orgiaLabel.textContent = orgiaActive ? 'ORGIA: MAX' : 'ORGIA';
    if (philTickerText) {
      philTickerText.textContent = orgiaActive
        ? 'WARNING // ORGIA MODE ENGAGED — PERFORMANCE LIMITERS RELEASED!'
        : 'EPISODE AIGIS // ABYSS OF TIME — MEMENTO MORI';
    }
    if (aigisDiagText && orgiaActive) {
      aigisDiagText.textContent = '"Orgia Mode activated! Limiters disengaged. Press [F] to execute All-Out Attack!"';
    }
    spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, true);
    updateCalendarAndMoon();
  }

  if (themeCycleBtn) themeCycleBtn.addEventListener('click', cycleTheme);
  if (calendarHud) calendarHud.addEventListener('click', cycleTheme);
  if (orgiaToggleBtn) orgiaToggleBtn.addEventListener('click', toggleOrgiaMode);

  updateCalendarAndMoon();
  setInterval(updateCalendarAndMoon, 15000);

  // ==========================================================================
  // 6. INTRO CURTAIN DISMISSAL
  // ==========================================================================
  function dismissIntro() {
    if (introDismissed) return;
    introDismissed = true;
    playSelectSfx(0.85);
    spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, true);
    if (p3Intro) p3Intro.classList.add('dismissed');
    const rows = mainMenuNav ? mainMenuNav.querySelectorAll('.p3-row') : [];
    rows.forEach((row, idx) => {
      row.classList.remove('mounted');
      setTimeout(() => row.classList.add('mounted'), 120 + idx * 75);
    });
  }

  if (introEnterBtn) introEnterBtn.addEventListener('click', dismissIntro);
  if (p3Intro) {
    p3Intro.addEventListener('click', (e) => {
      if (e.target === p3Intro) dismissIntro();
    });
  }

  // ==========================================================================
  // 7. MAIN MENU (ZERO-FLICKER PERSISTENT DOM)
  // ==========================================================================
  function calcPolygon(w, h) {
    return `polygon(0px 0px, ${w}px ${h * 0.5}px, 0px ${h}px)`;
  }

  function buildMainMenuOnce() {
    if (!mainMenuNav) return;
    mainMenuNav.innerHTML = '';

    menuItems.forEach((item, n) => {
      const clipWidth = item.label.length * item.fontSize * 0.62 + 96;
      const clipHeight = item.fontSize * 1.02;
      const clipPathVal = calcPolygon(clipWidth, clipHeight);

      const a = document.createElement('a');
      a.href = `#${item.page}`;
      a.className = 'p3-row mounted';
      a.dataset.index = String(n);
      a.style.setProperty('--row-x', `${item.offsetX}px`);
      a.style.setProperty('--row-y', `${item.offsetY}px`);
      a.style.setProperty('--row-rot', `${item.rot}deg`);

      a.innerHTML = `
        <div class="p3-glow"></div>
        <div class="p3-skew-wrap" style="transform: skewX(${item.skewX}deg) skewY(${item.skewY}deg);">
          <div class="p3-shadow-tri" style="width: ${clipWidth}px; height: ${clipHeight}px; clip-path: ${clipPathVal};"></div>
          <div class="p3-highlight" style="width: ${clipWidth}px; height: ${clipHeight}px; clip-path: ${clipPathVal};"></div>
          <div class="p3-label-wrap">
            <span class="p3-row-tag">${item.index}</span>
            <span class="p3-label-stack">
              <span class="p3-label-base p3-label-dark" style="font-size: ${item.fontSize}px;">${item.label}</span>
              <span class="p3-label-base p3-label-bright" style="font-size: ${item.fontSize}px; clip-path: ${clipPathVal};">${item.label}</span>
            </span>
          </div>
        </div>
      `;

      a.addEventListener('mouseenter', () => {
        if (activeMenuIndex !== n) {
          playHoverSfx();
          setActiveMenuIndex(n);
        }
      });

      a.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveMenuIndex(n, true);
        selectMenuItem(n);
      });

      mainMenuNav.appendChild(a);
    });

    setActiveMenuIndex(activeMenuIndex, true);
  }

  function setActiveMenuIndex(index, silent = false) {
    activeMenuIndex = index;
    const item = menuItems[index];
    const rows = mainMenuNav ? mainMenuNav.querySelectorAll('.p3-row') : [];

    rows.forEach((row, n) => {
      const isActive = n === index;
      const dist = Math.abs(n - index);
      row.classList.toggle('active', isActive);
      const wrap = row.querySelector('.p3-label-wrap');
      if (wrap) wrap.style.opacity = isActive ? '1' : String(Math.max(0.42, 1 - dist * 0.22));
    });

    if (menuIndexBadge) menuIndexBadge.textContent = item.index;
    if (menuArcanaSub) menuArcanaSub.textContent = item.arcana;
    if (menuActiveDesc) menuActiveDesc.textContent = item.desc;
    if (wmTop) wmTop.textContent = item.watermarkTop;
    if (wmBot) wmBot.textContent = item.watermarkBot;

    if (!silent) {
      const activeRow = rows[index];
      if (activeRow) {
        const rect = activeRow.getBoundingClientRect();
        spawnRipple(rect.left + rect.width * 0.35, rect.top + rect.height * 0.5, false);
      }
    }
  }

  function selectMenuItem(index) {
    const item = menuItems[index];
    playSelectSfx();
    spawnRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, true);
    transitionToScreen(item.page, item.label);
  }

  // ==========================================================================
  // 8. STATUS SCREEN: ANIMATED SVG PENTAGON
  // ==========================================================================
  function animateSocialStatsPentagon() {
    if (!radarDataPoly || !radarNodes) return;
    const cx = 140;
    const cy = 125;
    const maxR = 95;

    radarDataPoly.setAttribute('points', socialStatsData.map(() => `${cx},${cy}`).join(' '));
    radarNodes.innerHTML = '';

    requestAnimationFrame(() => {
      setTimeout(() => {
        const pts = [];
        socialStatsData.forEach((stat, i) => {
          const angle = -Math.PI / 2 + (i * 2 * Math.PI) / socialStatsData.length;
          const r = maxR * stat.value;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);

          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          circle.setAttribute('cx', x.toFixed(1));
          circle.setAttribute('cy', y.toFixed(1));
          circle.setAttribute('r', '4.5');
          circle.setAttribute('class', 'radar-node');
          radarNodes.appendChild(circle);
        });
        radarDataPoly.setAttribute('points', pts.join(' '));
      }, 90);
    });
  }

  // ==========================================================================
  // 9. SKILLS / PERSONA COMPENDIUM
  // ==========================================================================
  function getFilteredSkills() {
    return activeSkillFilter === 'all' ? skillsData : skillsData.filter((s) => s.category === activeSkillFilter);
  }

  function renderSkillsScreen() {
    const list = getFilteredSkills();
    if (activeSkillIndex >= list.length) activeSkillIndex = 0;

    if (skillsGrid) {
      skillsGrid.innerHTML = '';
      list.forEach((skill, idx) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `skill-arcana-card ${idx === activeSkillIndex ? 'active' : ''}`;
        card.dataset.roman = skill.roman;
        card.innerHTML = `
          <div class="skill-card-arcana">${skill.arcana}</div>
          <div class="skill-card-name">${skill.name}</div>
          <div class="skill-card-cat">${skill.categoryLabel}</div>
          <div class="skill-card-meter">
            <div class="skill-card-track"><div class="skill-card-fill" style="width: ${skill.level}%;"></div></div>
            <span class="skill-card-lv">LV.${skill.level}</span>
          </div>
        `;
        card.addEventListener('mouseenter', () => {
          if (activeSkillIndex !== idx) {
            playHoverSfx();
            activeSkillIndex = idx;
            updateSkillsSelectionOnly();
          }
        });
        card.addEventListener('click', () => {
          playSelectSfx();
          activeSkillIndex = idx;
          updateSkillsSelectionOnly();
        });
        skillsGrid.appendChild(card);
      });
    }
    updateSkillSpotlight(list[activeSkillIndex] || list[0]);
  }

  function updateSkillsSelectionOnly() {
    const list = getFilteredSkills();
    const cards = skillsGrid ? skillsGrid.querySelectorAll('.skill-arcana-card') : [];
    cards.forEach((c, idx) => c.classList.toggle('active', idx === activeSkillIndex));
    updateSkillSpotlight(list[activeSkillIndex] || list[0]);
  }

  function updateSkillSpotlight(skill) {
    if (!skill) return;
    if (spotArcana) spotArcana.textContent = skill.arcana;
    if (spotName) spotName.textContent = skill.name;
    if (spotRole) spotRole.textContent = skill.categoryLabel;
    if (spotLv) spotLv.textContent = `LV. ${skill.level}`;
    if (spotDesc) spotDesc.textContent = skill.desc;
    if (spotBar) {
      spotBar.style.width = '0%';
      requestAnimationFrame(() => { spotBar.style.width = `${skill.level}%`; });
    }
    if (spotTags) spotTags.innerHTML = skill.tags.map((t) => `<span class="spotlight-tag">${t}</span>`).join('');
  }

  if (skillsFilterBar) {
    skillsFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.skill-filter-btn');
      if (!btn) return;
      playSelectSfx();
      activeSkillFilter = btn.dataset.filter || 'all';
      activeSkillIndex = 0;
      skillsFilterBar.querySelectorAll('.skill-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderSkillsScreen();
    });
  }

  // ==========================================================================
  // 10. PROJECTS / MISSIONS
  // ==========================================================================
  function renderProjectsScreen() {
    if (projCountTotal) projCountTotal.textContent = `/ ${String(projectsData.length).padStart(2, '0')}`;
    if (projectsList) {
      projectsList.innerHTML = '';
      projectsData.forEach((proj, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `proj-list-item ${idx === activeProjectIndex ? 'active' : ''}`;
        btn.innerHTML = `
          <span class="proj-item-num">${proj.roman}</span>
          <div>
            <div class="proj-item-title">${proj.title}</div>
            <div class="proj-item-sub">${proj.shortSub}</div>
          </div>
          <span class="proj-item-badge">${proj.badge}</span>
        `;
        btn.addEventListener('mouseenter', () => {
          if (activeProjectIndex !== idx) {
            playHoverSfx();
            activeProjectIndex = idx;
            updateProjectsPreviewOnly();
          }
        });
        btn.addEventListener('click', () => {
          playSelectSfx();
          activeProjectIndex = idx;
          updateProjectsPreviewOnly();
        });
        projectsList.appendChild(btn);
      });
    }
    updateProjectsPreviewOnly();
  }

  function updateProjectsPreviewOnly() {
    const proj = projectsData[activeProjectIndex] || projectsData[0];
    const items = projectsList ? projectsList.querySelectorAll('.proj-list-item') : [];
    items.forEach((el, idx) => el.classList.toggle('active', idx === activeProjectIndex));

    if (projCountNum) projCountNum.textContent = String(activeProjectIndex + 1).padStart(2, '0');
    if (projRoman) projRoman.textContent = proj.roman;
    if (projStatus) projStatus.textContent = proj.status;
    if (projTitle) projTitle.textContent = proj.title;
    if (projTagline) projTagline.textContent = proj.shortSub;
    if (projDesc) projDesc.textContent = proj.desc;
    if (projHighlight) projHighlight.textContent = proj.highlight;
    if (projStackPills) projStackPills.innerHTML = proj.stack.map((s) => `<span class="proj-stack-pill">${s}</span>`).join('');

    if (projActions) {
      projActions.innerHTML = '';
      if (proj.demoUrl) {
        const demoLink = document.createElement('a');
        demoLink.href = proj.demoUrl;
        demoLink.target = '_blank';
        demoLink.rel = 'noopener noreferrer';
        demoLink.className = 'about-action-btn btn-secondary-p3';
        demoLink.innerHTML = '<span>LAUNCH LIVE DEMO</span><span class="btn-arrow">↗</span>';
        demoLink.addEventListener('click', () => playSelectSfx());
        projActions.appendChild(demoLink);
      }
      if (proj.repoUrl) {
        const repoLink = document.createElement('a');
        repoLink.href = proj.repoUrl;
        repoLink.target = '_blank';
        repoLink.rel = 'noopener noreferrer';
        repoLink.className = 'about-action-btn btn-primary-p3';
        repoLink.innerHTML = '<span>VIEW GITHUB REPO</span><span class="btn-arrow">↗</span>';
        repoLink.addEventListener('click', () => playSelectSfx());
        projActions.appendChild(repoLink);
      }
      const aoaLaunchBtn = document.createElement('button');
      aoaLaunchBtn.type = 'button';
      aoaLaunchBtn.className = 'about-action-btn btn-aoa-inline';
      aoaLaunchBtn.innerHTML = '<span>★ ALL-OUT FINISH</span>';
      aoaLaunchBtn.addEventListener('click', () => triggerAllOutAttack('aigis'));
      projActions.appendChild(aoaLaunchBtn);
    }
  }

  // ==========================================================================
  // 11. RESUME & SOCIAL LINKS
  // ==========================================================================
  function renderResumeScreen() {
    if (resumeNavList) {
      resumeNavList.innerHTML = '';
      resumeSections.forEach((section, sIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `resume-nav-card ${activeSectionIndex === sIdx ? 'active' : ''}`;
        btn.innerHTML = `
          <div class="resume-nav-card-title">${section.title}</div>
          <div class="resume-nav-card-subtitle">${section.subtitle}</div>
        `;
        btn.addEventListener('mouseenter', () => {
          if (activeSectionIndex !== sIdx) {
            playHoverSfx();
            activeSectionIndex = sIdx;
            activeRowIndex = 0;
            renderResumeScreen();
          }
        });
        btn.addEventListener('click', () => {
          playSelectSfx();
          activeSectionIndex = sIdx;
          activeRowIndex = 0;
          renderResumeScreen();
        });
        resumeNavList.appendChild(btn);
      });
    }

    const curSection = resumeSections[activeSectionIndex];
    if (resumePanelTitle) resumePanelTitle.textContent = curSection.title;
    if (resumePanelSubtitle) resumePanelSubtitle.textContent = curSection.subtitle;
    if (resumeHelper) resumeHelper.textContent = curSection.helper;

    if (resumeRows) {
      resumeRows.innerHTML = '';
      curSection.rows.forEach((row, rIdx) => {
        const rowBtn = document.createElement('button');
        rowBtn.type = 'button';
        rowBtn.className = `resume-row ${activeRowIndex === rIdx ? 'focused' : ''}`;
        rowBtn.innerHTML = `
          <div class="resume-row-main">
            <div class="resume-row-title">${row.title}</div>
            <div class="resume-row-meta">${row.meta}</div>
          </div>
          ${row.href ? '<span class="resume-row-cta">OPEN ↗</span>' : ''}
        `;
        rowBtn.addEventListener('mouseenter', () => {
          if (activeRowIndex !== rIdx) {
            playHoverSfx();
            activeRowIndex = rIdx;
            renderResumeRowsOnly();
          }
        });
        rowBtn.addEventListener('click', () => {
          playSelectSfx();
          activeRowIndex = rIdx;
          renderResumeRowsOnly();
          if (row.href) window.open(row.href, '_blank', 'noopener,noreferrer');
        });
        resumeRows.appendChild(rowBtn);
      });
    }

    const curRow = curSection.rows[activeRowIndex] || curSection.rows[0];
    if (resumeDetailText) resumeDetailText.textContent = curRow ? curRow.description : 'No details available.';
  }

  function renderResumeRowsOnly() {
    const curSection = resumeSections[activeSectionIndex];
    const rowElements = resumeRows ? resumeRows.querySelectorAll('.resume-row') : [];
    rowElements.forEach((el, idx) => {
      if (idx === activeRowIndex) {
        el.classList.add('focused');
        el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else {
        el.classList.remove('focused');
      }
    });
    const curRow = curSection.rows[activeRowIndex] || curSection.rows[0];
    if (resumeDetailText) resumeDetailText.textContent = curRow ? curRow.description : 'No details available.';
  }

  function renderSocialsScreen() {
    if (!socialsBarsContainer) return;
    socialsBarsContainer.innerHTML = '';
    socialsList.forEach((soc, idx) => {
      const outer = document.createElement('div');
      outer.className = `sc-bar-outer ${activeSocialIndex === idx ? 'active' : ''}`;
      outer.style.transitionDelay = `${idx * 65}ms`;
      outer.innerHTML = `
        <div class="sc-bar-red"></div>
        <div class="sc-bar">
          <img src="${soc.charImg}" alt="" class="sc-bar-char" aria-hidden="true">
          <div class="sc-bar-info">
            <span class="sc-bar-arcana">${soc.arcana}</span>
            <span class="sc-bar-name">${soc.title}</span>
            <span class="sc-bar-sub">${soc.subtitle}</span>
          </div>
          <div class="sc-bar-right">
            <span class="sc-bar-stars">${soc.rank}</span>
            <span class="sc-bar-action">${soc.actionLabel}</span>
          </div>
        </div>
      `;
      outer.addEventListener('mouseenter', () => {
        if (activeSocialIndex !== idx) {
          playHoverSfx();
          activeSocialIndex = idx;
          renderSocialsBarsOnly();
        }
      });
      outer.addEventListener('click', () => {
        playSelectSfx();
        window.open(soc.url, '_blank', 'noopener,noreferrer');
      });
      socialsBarsContainer.appendChild(outer);

      requestAnimationFrame(() => {
        setTimeout(() => outer.classList.add('mounted'), 40 + idx * 70);
      });
    });
  }

  function renderSocialsBarsOnly() {
    const outerElements = socialsBarsContainer ? socialsBarsContainer.querySelectorAll('.sc-bar-outer') : [];
    outerElements.forEach((el, idx) => el.classList.toggle('active', idx === activeSocialIndex));
  }

  // ==========================================================================
  // 12. DIAGONAL GLASS SHARD TRANSITIONS
  // ==========================================================================
  function transitionToScreen(targetScreen, flashLabel) {
    if (isTransitioning || targetScreen === currentScreen || !screens[targetScreen]) return;
    isTransitioning = true;

    const labelMap = {
      menu: 'EPISODE AIGIS',
      about: 'STATUS',
      skills: 'PERSONA',
      projects: 'PROJECTS',
      resume: 'RESUME',
      socials: 'SOCIAL LINK'
    };

    if (p3TransFlashText) p3TransFlashText.textContent = flashLabel || labelMap[targetScreen] || 'LOADING';
    if (p3Transition) p3Transition.classList.add('animating');

    setTimeout(() => {
      Object.keys(screens).forEach((key) => {
        if (screens[key]) screens[key].classList.remove('active');
      });
      screens[targetScreen].classList.add('active');
      currentScreen = targetScreen;

      if (globalBackBtn) globalBackBtn.classList.toggle('show', targetScreen !== 'menu');
      if (charStage) charStage.classList.toggle('dimmed', targetScreen !== 'menu');

      if (targetScreen === 'menu') {
        setActiveMenuIndex(activeMenuIndex, true);
      } else if (targetScreen === 'about') {
        if (wmTop) wmTop.textContent = 'STATUS';
        if (wmBot) wmBot.textContent = 'AEON SYNC';
        animateSocialStatsPentagon();
      } else if (targetScreen === 'skills') {
        if (wmTop) wmTop.textContent = 'ATHENA';
        if (wmBot) wmBot.textContent = 'COMPENDIUM';
        renderSkillsScreen();
      } else if (targetScreen === 'projects') {
        if (wmTop) wmTop.textContent = 'PROJECTS';
        if (wmBot) wmBot.textContent = 'MISSIONS';
        renderProjectsScreen();
      } else if (targetScreen === 'resume') {
        if (wmTop) wmTop.textContent = 'RESUME';
        if (wmBot) wmBot.textContent = 'CHRONICLE';
        renderResumeScreen();
      } else if (targetScreen === 'socials') {
        if (wmTop) wmTop.textContent = 'SOCIAL LINK';
        if (wmBot) wmBot.textContent = 'AEON BONDS';
        renderSocialsScreen();
      }
    }, 260);

    setTimeout(() => {
      if (p3Transition) p3Transition.classList.remove('animating');
      isTransitioning = false;
    }, 620);
  }

  if (globalBackBtn) {
    globalBackBtn.addEventListener('click', () => {
      playSelectSfx();
      transitionToScreen('menu', 'EPISODE AIGIS');
    });
  }
  if (aboutGoProjectsBtn) {
    aboutGoProjectsBtn.addEventListener('click', () => {
      playSelectSfx();
      transitionToScreen('projects', 'PROJECTS');
    });
  }

  // Play select.mp3 on any external link click on Status page too
  document.querySelectorAll('.about-action-btn[href]').forEach((lnk) => {
    lnk.addEventListener('click', () => playSelectSfx());
  });

  // ==========================================================================
  // 13. KEYBOARD & WHEEL CONTROLS
  // ==========================================================================
  function handleKeyDown(e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    const key = e.key.toLowerCase();

    if (aoaActive) {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        closeAllOutAttack();
      } else if (key === 'f') {
        e.preventDefault();
        triggerAllOutAttack(aoaCharMode === 'aigis' ? 'metis' : 'aigis');
      }
      return;
    }

    if (!introDismissed) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        dismissIntro();
      }
      return;
    }

    // Global Hotkeys
    if (key === 'f') { e.preventDefault(); triggerAllOutAttack('aigis'); return; }
    if (key === 'o') { e.preventDefault(); toggleOrgiaMode(); return; }
    if (key === 'h') { e.preventDefault(); cycleTheme(); return; }
    if (key === 'm') { e.preventDefault(); playSelectSfx(); setBgmState(!bgmPlaying); return; }
    if (key === 'q') { e.preventDefault(); playSelectSfx(); setSelectedCharacter(selectedCharIndex - 1); return; }
    if (key === 'e') { e.preventDefault(); playSelectSfx(); setSelectedCharacter(selectedCharIndex + 1); return; }
    if (key === 'r' && currentScreen === 'menu') {
      e.preventDefault();
      playSelectSfx();
      let rnd = selectedCharIndex;
      while (rnd === selectedCharIndex) rnd = Math.floor(Math.random() * SEES_ROSTER.length);
      setSelectedCharacter(rnd);
      return;
    }

    if (isTransitioning) return;

    if (currentScreen === 'menu') {
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        playHoverSfx();
        setActiveMenuIndex((activeMenuIndex - 1 + menuItems.length) % menuItems.length);
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        playHoverSfx();
        setActiveMenuIndex((activeMenuIndex + 1) % menuItems.length);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectMenuItem(activeMenuIndex);
      }
    } else if (currentScreen === 'about') {
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        if (aboutPanel) aboutPanel.scrollBy({ top: -100, behavior: 'smooth' });
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        if (aboutPanel) aboutPanel.scrollBy({ top: 100, behavior: 'smooth' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        playSelectSfx();
        window.open('https://github.com/Kiyaa0', '_blank', 'noopener,noreferrer');
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        playSelectSfx();
        transitionToScreen('menu', 'EPISODE AIGIS');
      }
    } else if (currentScreen === 'skills') {
      const list = getFilteredSkills();
      if (e.key === 'ArrowLeft' || key === 'a' || e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        playHoverSfx();
        activeSkillIndex = (activeSkillIndex - 1 + list.length) % list.length;
        updateSkillsSelectionOnly();
      } else if (e.key === 'ArrowRight' || key === 'd' || e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        playHoverSfx();
        activeSkillIndex = (activeSkillIndex + 1) % list.length;
        updateSkillsSelectionOnly();
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        playSelectSfx();
        transitionToScreen('menu', 'EPISODE AIGIS');
      }
    } else if (currentScreen === 'projects') {
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        playHoverSfx();
        activeProjectIndex = (activeProjectIndex - 1 + projectsData.length) % projectsData.length;
        updateProjectsPreviewOnly();
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        playHoverSfx();
        activeProjectIndex = (activeProjectIndex + 1) % projectsData.length;
        updateProjectsPreviewOnly();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const proj = projectsData[activeProjectIndex];
        const targetUrl = proj.demoUrl || proj.repoUrl;
        if (targetUrl) {
          playSelectSfx();
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        }
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        playSelectSfx();
        transitionToScreen('menu', 'EPISODE AIGIS');
      }
    } else if (currentScreen === 'resume') {
      const curSection = resumeSections[activeSectionIndex];
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        playHoverSfx();
        activeSectionIndex = Math.max(0, activeSectionIndex - 1);
        activeRowIndex = 0;
        renderResumeScreen();
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        playHoverSfx();
        activeSectionIndex = Math.min(resumeSections.length - 1, activeSectionIndex + 1);
        activeRowIndex = 0;
        renderResumeScreen();
      } else if (e.key === 'ArrowLeft' || key === 'a') {
        e.preventDefault();
        playHoverSfx();
        activeRowIndex = Math.max(0, activeRowIndex - 1);
        renderResumeRowsOnly();
      } else if (e.key === 'ArrowRight' || key === 'd') {
        e.preventDefault();
        playHoverSfx();
        activeRowIndex = Math.min(curSection.rows.length - 1, activeRowIndex + 1);
        renderResumeRowsOnly();
      } else if (e.key === 'Enter') {
        const curRow = curSection.rows[activeRowIndex];
        if (curRow && curRow.href) {
          e.preventDefault();
          playSelectSfx();
          window.open(curRow.href, '_blank', 'noopener,noreferrer');
        }
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        playSelectSfx();
        transitionToScreen('menu', 'EPISODE AIGIS');
      }
    } else if (currentScreen === 'socials') {
      if (e.key === 'ArrowUp' || key === 'w') {
        e.preventDefault();
        playHoverSfx();
        activeSocialIndex = (activeSocialIndex - 1 + socialsList.length) % socialsList.length;
        renderSocialsBarsOnly();
      } else if (e.key === 'ArrowDown' || key === 's') {
        e.preventDefault();
        playHoverSfx();
        activeSocialIndex = (activeSocialIndex + 1) % socialsList.length;
        renderSocialsBarsOnly();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        playSelectSfx();
        window.open(socialsList[activeSocialIndex].url, '_blank', 'noopener,noreferrer');
      } else if (e.key === 'Escape' || e.key === 'Backspace') {
        e.preventDefault();
        playSelectSfx();
        transitionToScreen('menu', 'EPISODE AIGIS');
      }
    }
  }

  let wheelLocked = false;
  window.addEventListener('wheel', (e) => {
    if (!introDismissed || aoaActive || isTransitioning || wheelLocked || currentScreen !== 'menu') return;
    if (e.target.closest('.sees-roster-strip')) return; // Allow horizontal scrolling on roster!
    if (Math.abs(e.deltaY) < 12) return;
    wheelLocked = true;
    playHoverSfx();
    setActiveMenuIndex(e.deltaY > 0
      ? (activeMenuIndex + 1) % menuItems.length
      : (activeMenuIndex - 1 + menuItems.length) % menuItems.length);
    setTimeout(() => { wheelLocked = false; }, 130);
  }, { passive: true });

  window.addEventListener('keydown', handleKeyDown);

  // Initialize Full Episode Aigis Stage & 12-Character S.E.E.S. Roster!
  buildRosterStrip();
  setSelectedCharacter(0, true);
  buildMainMenuOnce();
})();
