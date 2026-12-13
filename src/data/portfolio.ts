export type SuitType = "spades" | "hearts" | "diamonds" | "clubs";

export interface SkillGroup {
  id: string;
  suit: SuitType;
  suitSymbol: "♠" | "♥" | "♦" | "♣";
  rank: string;
  title: string;
  domain: string;
  description: string;
  accent: "ivory" | "burgundy" | "gold";
  skills: {
    name: string;
    detail: string;
    tag: string;
  }[];
  craftNote: string;
}

export interface ProjectCardData {
  id: string;
  rank: string;
  suit: SuitType;
  suitSymbol: "♠" | "♥" | "♦" | "♣";
  title: string;
  category: string;
  status: "Released" | "Active Build" | "Upcoming";
  edition: "obsidian" | "ivory";
  summary: string;
  details: string;
  architectureHighlights: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  artworkId: "tempo" | "electricity" | "scholarhub" | "aegis" | "pcb-node";
}

export interface ExperienceCardData {
  id: string;
  rank: string;
  suit: SuitType;
  suitSymbol: "♠" | "♥" | "♦" | "♣";
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const PERSONAL_INFO = {
  monogram: "LA",
  name: "Laziz Abdelhadi",
  upperName: "LAZIZ ABDELHADI",
  subtitle: "Developer | Electronics Engineering Student",
  tagline:
    "Crafting resilient mobile experiences, embedded hardware systems, and intelligent automation—dealt with precision and creative intent.",
  location: "Algeria",
  editionCode: "FIRST EDITION // DECK MMXXVI",
  email: "lazizabdeelhadi@gmail.com",
  github: "https://github.com/lazizabdelhadi",
  linkedin: "https://www.linkedin.com/in/laziz-abde-elhadi-8a1b7a3a0/",
  interests: [
    "Artificial Intelligence",
    "Workflow Automation",
    "Embedded Systems",
    "Cybersecurity",
    "Creative Engineering",
  ],
  aboutLead:
    "Where physical silicon meets human-centered software, every system becomes an exercise in clarity, discipline, and craft.",
  aboutParagraphs: [
    "I am Laziz Abdelhadi—an Electronics Engineering student, Flutter & mobile app builder, and Python developer driven by the space where hardware signals transform into intuitive digital tools.",
    "Whether designing custom PCBs and programming microcontrollers in C, orchestrating intelligent Python bots and automation pipelines, or crafting fluid cross-platform Flutter interfaces backed by SQLite and Firebase, I approach every problem like a master cardmaker: balancing structural rigor with tactile elegance.",
    "Beyond code and schematics, I thrive in collaborative spaces—leading logistics at Hive Club, coordinating hackathons, running Arduino and PCB workshops, and shaping technical media operations for student builders.",
  ],
  pillars: [
    {
      label: "Primary Discipline",
      value: "Electronics Engineering & Software Craft",
    },
    {
      label: "Core Stack",
      value: "Flutter · Dart · Python · C · Embedded",
    },
    {
      label: "Frontier Focus",
      value: "AI · Automation · Cybersecurity",
    },
    {
      label: "Signature Trait",
      value: "Creative Systems Problem Solver",
    },
  ],
} as const;

export const SKILL_SUITS: SkillGroup[] = [
  {
    id: "spades",
    suit: "spades",
    suitSymbol: "♠",
    rank: "A",
    title: "Technology & Programming",
    domain: "Core Languages & Web",
    description:
      "Foundational languages powering automation scripts, low-level firmware, interactive interfaces, and algorithmic problem solving.",
    accent: "gold",
    skills: [
      {
        name: "Python",
        detail: "Automation bots, data pipelines, AI scripting & tooling",
        tag: "Automation & AI",
      },
      {
        name: "C",
        detail: "Deterministic firmware, memory-aware logic & MCU routines",
        tag: "Systems",
      },
      {
        name: "JavaScript",
        detail: "Interactive web applications, DOM logic & async APIs",
        tag: "Frontend",
      },
      {
        name: "HTML / CSS",
        detail: "Editorial layouts, responsive design systems & motion",
        tag: "Web Craft",
      },
    ],
    craftNote: "Clean abstractions from bare-metal registers to browser DOM.",
  },
  {
    id: "hearts",
    suit: "hearts",
    suitSymbol: "♥",
    rank: "K",
    title: "Mobile Development",
    domain: "Cross-Platform Products",
    description:
      "Human-first mobile applications engineered for offline resilience, fluid 60fps interactions, and dependable local-to-cloud sync.",
    accent: "burgundy",
    skills: [
      {
        name: "Flutter",
        detail: "Custom widgets, responsive UI & expressive motion systems",
        tag: "UI Framework",
      },
      {
        name: "Dart",
        detail: "Type-safe application architecture & reactive state flows",
        tag: "Language",
      },
      {
        name: "SQLite",
        detail: "Structured offline-first persistence, queries & migrations",
        tag: "Local DB",
      },
      {
        name: "Firebase",
        detail: "Authentication, real-time cloud sync & scalable backends",
        tag: "Cloud",
      },
    ],
    craftNote: "Tactile mobile utilities crafted for real-world everyday speed.",
  },
  {
    id: "diamonds",
    suit: "diamonds",
    suitSymbol: "♦",
    rank: "Q",
    title: "Engineering & Electronics",
    domain: "Hardware & Silicon",
    description:
      "Physical computing, board layout, and digital logic translating real-world electrical signals into reliable embedded behavior.",
    accent: "burgundy",
    skills: [
      {
        name: "Arduino",
        detail: "Rapid prototyping, sensor buses & actuator orchestration",
        tag: "Prototyping",
      },
      {
        name: "Embedded Systems",
        detail: "Timers, interrupts, serial protocols (I2C, SPI, UART)",
        tag: "Firmware",
      },
      {
        name: "PCB Design",
        detail: "Schematic capture, routing discipline & manufacturable boards",
        tag: "Hardware",
      },
      {
        name: "Digital Electronics",
        detail: "Combinational/sequential logic, interfacing & signal integrity",
        tag: "Foundations",
      },
    ],
    craftNote: "From schematic netlists to soldered boards ready for the field.",
  },
  {
    id: "clubs",
    suit: "clubs",
    suitSymbol: "♣",
    rank: "J",
    title: "Creative & Professional Skills",
    domain: "Leadership & Execution",
    description:
      "Translating technical vision into organized events, cohesive teams, clear storytelling, and calm execution under pressure.",
    accent: "gold",
    skills: [
      {
        name: "Problem Solving",
        detail: "First-principles debugging across hardware & software boundaries",
        tag: "Mindset",
      },
      {
        name: "Teamwork",
        detail: "Cross-functional collaboration with engineers, designers & leads",
        tag: "Collaboration",
      },
      {
        name: "Event Organization",
        detail: "Hackathons, workshops & end-to-end logistics coordination",
        tag: "Operations",
      },
      {
        name: "Media & Technical Operations",
        detail: "AV workflows, stage tech & crisp digital communication",
        tag: "Production",
      },
    ],
    craftNote: "Engineering systems only shine when teams and logistics align.",
  },
];

export const PROJECTS: ProjectCardData[] = [
  {
    id: "tempo",
    rank: "Q",
    suit: "hearts",
    suitSymbol: "♥",
    title: "Tempo",
    category: "Mobile Productivity",
    status: "Released",
    edition: "ivory",
    summary:
      "A refined time management mobile application designed to turn daily focus blocks, routines, and deadlines into a calm, intentional rhythm.",
    details:
      "Built with Flutter and Dart on an offline-first SQLite core, Tempo pairs tactile visual scheduling with distraction-free focus timers and progress insights—helping students and builders guard their most valuable resource.",
    architectureHighlights: [
      "Offline-first SQLite relational store for instant task & session recall",
      "Custom Flutter focus chronometer with fluid milestone feedback",
      "Modular state architecture cleanly separating timers, tasks, and analytics",
    ],
    technologies: ["Flutter", "Dart", "SQLite", "State Management"],
    githubUrl: "https://github.com/lazizabdelhadi",
    liveUrl: "#contact",
    artworkId: "tempo",
  },
  {
    id: "electricity-manager",
    rank: "10",
    suit: "diamonds",
    suitSymbol: "♦",
    title: "Electricity Manager",
    category: "Utility & Billing",
    status: "Released",
    edition: "obsidian",
    summary:
      "A practical electricity billing management application that computes tiered consumption tariffs, tracks meter readings, and simplifies utility auditing.",
    details:
      "Engineered to eliminate manual spreadsheet errors and billing surprises, Electricity Manager calculates progressive kWh slabs, preserves historical meter cycles in SQLite, and produces transparent breakdowns for households and shared properties.",
    architectureHighlights: [
      "Accurate multi-tier tariff engine modeled on real billing brackets",
      "Historical consumption log with cycle-over-cycle cost comparisons",
      "Clean, legible Flutter interface optimized for fast meter entry",
    ],
    technologies: ["Flutter", "Dart", "SQLite", "Tariff Logic"],
    githubUrl: "https://github.com/lazizabdelhadi",
    artworkId: "electricity",
  },
  {
    id: "scholarhub",
    rank: "9",
    suit: "spades",
    suitSymbol: "♠",
    title: "ScholarHub",
    category: "Automation & Python Bot",
    status: "Active Build",
    edition: "ivory",
    summary:
      "A weekly scholarship discovery Telegram bot that automates opportunity curation, filtering, and structured delivery directly to students.",
    details:
      "Written in Python, ScholarHub collects, normalizes, and deduplicates verified scholarship listings on a weekly cadence, delivering clean, actionable digests via Telegram with eligibility summaries and deadline reminders.",
    architectureHighlights: [
      "Automated Python ingestion & normalization pipeline with deduplication",
      "Scheduled weekly Telegram broadcast engine with rich formatting",
      "Structured filtering by degree track, funding scope, and deadline",
    ],
    technologies: ["Python", "Telegram Bot API", "Automation", "Scraping"],
    githubUrl: "https://github.com/lazizabdelhadi",
    liveUrl: "#contact",
    artworkId: "scholarhub",
  },
  {
    id: "aegis-sentinel",
    rank: "8",
    suit: "spades",
    suitSymbol: "♠",
    title: "Sentinel Telemetry & Cyber Lab",
    category: "AI & Security R&D",
    status: "Upcoming",
    edition: "obsidian",
    summary:
      "An upcoming Python & AI-assisted anomaly monitor for local networks and embedded telemetry nodes—exploring defensive cybersecurity automation.",
    details:
      "Designed as an applied cybersecurity and automation workbench, Sentinel correlates packet and device telemetry streams with lightweight anomaly heuristics to surface irregular behavior in real time.",
    architectureHighlights: [
      "Python telemetry collector with rule-based and AI-assisted anomaly flags",
      "Structured incident cards & exportable diagnostic logs",
      "Designed with a minimal security-first command footprint",
    ],
    technologies: ["Python", "Cybersecurity", "AI Workflows", "Networking"],
    githubUrl: "https://github.com/lazizabdelhadi",
    artworkId: "aegis",
  },
  {
    id: "volt-sense-pcb",
    rank: "7",
    suit: "diamonds",
    suitSymbol: "♦",
    title: "VoltSense Embedded Node",
    category: "PCB & Embedded Systems",
    status: "Upcoming",
    edition: "ivory",
    summary:
      "An upcoming custom-designed PCB and C firmware sensor module that bridges physical energy telemetry straight into mobile dashboards.",
    details:
      "Closing the loop between Electricity Manager and real hardware, VoltSense pairs isolated current/voltage sensing hardware on a custom PCB with low-power embedded C firmware and wireless telemetry sync.",
    architectureHighlights: [
      "Custom 2-layer PCB layout with isolated analog front-end protection",
      "Interrupt-driven C sampling routine for accurate RMS estimation",
      "Bridge-ready data frame compatible with mobile & Python dashboards",
    ],
    technologies: ["PCB Design", "Embedded C", "Arduino", "Digital Electronics"],
    githubUrl: "https://github.com/lazizabdelhadi",
    artworkId: "pcb-node",
  },
];

export const EXPERIENCES: ExperienceCardData[] = [
  {
    id: "hive-logistics",
    rank: "J",
    suit: "clubs",
    suitSymbol: "♣",
    period: "Leadership",
    role: "Logistics Department Leadership",
    organization: "Hive Club",
    location: "University Tech Community",
    summary:
      "Directed end-to-end operational logistics for club initiatives—turning ambitious technical concepts into smooth, well-equipped live experiences.",
    highlights: [
      "Coordinated venues, equipment inventories, schedules, and cross-team handoffs",
      "Built repeatable operational checklists for multi-day student tech events",
      "Balanced tight timelines with calm, proactive problem solving on event floors",
    ],
    tags: ["Leadership", "Operations", "Resource Planning"],
  },
  {
    id: "hackathon-org",
    rank: "10",
    suit: "clubs",
    suitSymbol: "♣",
    period: "Event Architecture",
    role: "Hackathon Organizer",
    organization: "Student Innovation Challenges",
    location: "Multi-Team Coordination",
    summary:
      "Planned and executed competitive hackathons—managing participant flow, mentor stations, technical infrastructure, and judging timelines.",
    highlights: [
      "Structured 24–48 hour operational runbooks keeping teams focused on shipping",
      "Coordinated power, network, and workspace readiness for competing squads",
      "Supported jury logistics and live final demo transitions without friction",
    ],
    tags: ["Hackathons", "Logistics", "Team Execution"],
  },
  {
    id: "tech-media-ops",
    rank: "9",
    suit: "spades",
    suitSymbol: "♠",
    period: "Production",
    role: "Technical & Media Operations",
    organization: "Campus Conferences & Club Media",
    location: "AV & Stage Engineering",
    summary:
      "Managed audio-visual pipelines, stage tech, live recording setups, and visual presentation systems for technical talks and showcases.",
    highlights: [
      "Operated sound, projection, and live camera routing under real-time constraints",
      "Collaborated with media creatives to deliver crisp technical storytelling",
      "Eliminated keynote tech friction through systematic pre-flight testing",
    ],
    tags: ["Media Ops", "AV Systems", "Live Production"],
  },
  {
    id: "arduino-pcb-workshops",
    rank: "8",
    suit: "diamonds",
    suitSymbol: "♦",
    period: "Mentorship",
    role: "Arduino & PCB Workshop Facilitator",
    organization: "Hands-On Hardware Labs",
    location: "Electronics Training",
    summary:
      "Guided fellow students from their first blinking LED to reading datasheets, wiring sensors, and laying out custom printed circuit boards.",
    highlights: [
      "Taught practical microcontroller programming, breadboarding, and debugging",
      "Demystified schematic capture, footprint selection, and PCB trace routing",
      "Empowered beginners to ship tangible hardware prototypes with confidence",
    ],
    tags: ["Arduino", "PCB Design", "Technical Teaching"],
  },
  {
    id: "student-community",
    rank: "7",
    suit: "hearts",
    suitSymbol: "♥",
    period: "Community",
    role: "Student Community Builder",
    organization: "Peer Engineering Network",
    location: "Collaborative Ecosystem",
    summary:
      "Fostered an open culture of peer learning—connecting mobile builders, electronics tinkerers, and Python learners across disciplines.",
    highlights: [
      "Connected students across electronics, mobile development, and automation",
      "Contributed to collaborative study jams, demo nights, and peer reviews",
      "Championed curiosity, craft, and shared ownership in student projects",
    ],
    tags: ["Community", "Mentoring", "Collaboration"],
  },
];

export const COLLABORATION_CARDS = [
  {
    id: "mobile",
    suit: "♥" as const,
    suitName: "Hearts",
    title: "Build a Mobile Product",
    prompt:
      "Need a tactile, offline-capable Flutter & Dart application crafted with clean architecture and thoughtful UI?",
    tags: ["Flutter", "Dart", "SQLite", "Firebase"],
  },
  {
    id: "hardware",
    suit: "♦" as const,
    suitName: "Diamonds",
    title: "Engineer Embedded Hardware",
    prompt:
      "Looking to bridge physical sensors, custom PCBs, and deterministic C firmware with modern software?",
    tags: ["Arduino", "PCB Design", "Embedded C"],
  },
  {
    id: "automation",
    suit: "♠" as const,
    suitName: "Spades",
    title: "Automate & Secure Systems",
    prompt:
      "Want intelligent Python workflows, Telegram bots, AI pipelines, or security-conscious tooling?",
    tags: ["Python", "AI & Automation", "Cybersecurity"],
  },
] as const;
