export const PROFILE = {
  name: "Abderrahmane Khalili",
  shortName: "AK",
  title:
    "Energy Engineering & Environment Student | Industrial Automation, Electrical Systems & Applied AI",
  location: "Casablanca, Morocco",
  phone: "+212 657 41 92 07",
  phoneHref: "tel:+212657419207",
  email: "abderrahmannekhalili@gmail.com",
  emailHref: "mailto:abderrahmannekhalili@gmail.com",
  linkedin: "https://linkedin.com/in/khaliliabderrahmane/",
  github: "https://github.com/Khalili-abderrahmane",
  githubPortfolioRepo: "https://github.com/Khalili-abderrahmane/portfolio",
  cvPath: "/Abderrahmane_Khalili_CV.pdf",
  heroBio:
    "Engineering student at ENSA Berrechid specializing in industrial automation (Siemens PLCs, VFDs, TGBT), thermal & energy systems, and applied Python/AI engineering. Focused on delivering reliable, measurable solutions across electrical maintenance, QA/QC, and energy efficiency.",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Leadership", href: "#leadership" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_METRICS = [
  {
    value: ">40%",
    label: "Thermal Efficiency",
    detail: "Solarflow validated model",
    accent: "emerald" as const,
  },
  {
    value: "8+",
    label: "Engineering Projects",
    detail: "Thermal, PLC, TGBT & Python",
    accent: "cyan" as const,
  },
  {
    value: "ISO",
    label: "50001 & 9001",
    detail: "Energy & Quality Systems",
    accent: "emerald" as const,
  },
  {
    value: "150+",
    label: "Attendees Led",
    detail: "20+ volunteers · 0 incidents",
    accent: "cyan" as const,
  },
] as const;

export const CORE_PILLARS = [
  {
    code: "SYS-01",
    title: "Industrial Automation & Electrical",
    summary:
      "Hands-on design, wiring, and troubleshooting of Siemens PLCs, Variable Frequency Drives (VFDs), control cabinets, and low-voltage TGBT boards.",
    accent: "cyan" as const,
  },
  {
    code: "THM-02",
    title: "Thermal, Solar & Energy Systems",
    summary:
      "Thermal sizing, automatic regulation loops, CFD laminar-flow diagnostics, HVAC fundamentals, and solar-wind hybrid installations.",
    accent: "emerald" as const,
  },
  {
    code: "DEV-03",
    title: "Applied Python & AI Engineering",
    summary:
      "Modular software development, automated calculations, engineering validation scripts, and foundational AI workflows for measurable impact.",
    accent: "cyan" as const,
  },
] as const;

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  current?: boolean;
  coursework?: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    institution: "National School of Applied Sciences (ENSA), Berrechid",
    location: "Berrechid, Morocco",
    degree: "Engineering Program: Energy Engineering and Environment",
    period: "Oct 2024 – Present",
    current: true,
    coursework: [
      "Physical Sensors",
      "Electrical Machines",
      "Fluid Mechanics",
      "Industrial Computing",
    ],
  },
  {
    institution: "Faculty of Science and Technology, Settat",
    location: "Settat, Morocco",
    degree:
      "Bachelor's Degree in Science and Technology: Electronics, Electrical Engineering & Automation",
    period: "June 2024",
    coursework: [
      "Digital Electronics",
      "Analog Electronics",
      "Physical Sensors",
      "Automation",
      "Microprocessor Systems",
      "Local Networks",
    ],
  },
  {
    institution: "BTS Al Khawarizmi, Casablanca",
    location: "Casablanca, Morocco",
    degree: "Higher Technician Diploma (BTS) in Electrical Engineering",
    period: "June 2023",
    coursework: [
      "Electrical Systems and Automation",
      "Electrical Machines",
      "Power Electronics",
      "Electrical Installation",
    ],
  },
  {
    institution: "Al Khawarizmi High School, Casablanca",
    location: "Casablanca, Morocco",
    degree: "Baccalaureate in Electrical Technology Science",
    period: "June 2021",
  },
];

export interface ExperienceItem {
  company: string;
  location: string;
  role: string;
  period: string;
  type: "Specialist" | "Internship";
  highlights: {
    lead?: string;
    text: string;
  }[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "BEN-Hassan",
    location: "Casablanca, Morocco",
    role: "Electrical Maintenance & Systems Specialist",
    period: "June 2026 – Sept 2026",
    type: "Specialist",
    highlights: [
      {
        lead: "Critical Equipment Restoration",
        text: "Diagnosed and executed complex repairs on the production line's sole rotary saw, resolving a single-point-of-failure bottleneck and preventing severe manufacturing downtime.",
      },
      {
        lead: "Electrical Infrastructure Redesign",
        text: "Audited and overhauled the facility's electrical system, engineering and installing custom low-voltage electrical security blocks to mitigate operational hazards and stabilize production.",
      },
      {
        lead: "Waste-to-Revenue Optimization",
        text: "Designed and proposed a sustainable waste treatment system to monetize carpentry byproducts into a net-new income stream.",
      },
      {
        lead: "Risk Management & Cross-Functional Strategy",
        text: "Reported directly to the CEO while working hands-on with the production line, conducting continuous risk analyses.",
      },
    ],
    tags: [
      "Root-Cause Diagnostics",
      "Low-Voltage Security",
      "Risk Analysis",
      "Sustainability",
    ],
  },
  {
    company: "TEAM TEC",
    location: "Casablanca, Morocco",
    role: "Automation Specialist Intern",
    period: "April 2024 – June 2024",
    type: "Internship",
    highlights: [
      { text: "Designed and built electrical and automation panels." },
      {
        text: "Programmed Siemens PLCs and Variable Frequency Drives (VFDs) for industrial applications.",
      },
      {
        text: "Designed electrical cabinets in compliance with industry standards.",
      },
    ],
    tags: ["Siemens PLC", "VFDs", "Automation Panels", "Cabinet Design"],
  },
  {
    company: "E-Pro Industry",
    location: "Casablanca, Morocco",
    role: "Electrotechnician Intern",
    period: "June 2022 – July 2022",
    type: "Internship",
    highlights: [
      {
        text: "Designed and built electrical boxes and low-voltage main distribution boards (TGBT).",
      },
      { text: "Created electrical diagrams using Caneco and AutoCAD." },
      { text: "Carried out on-site electrical installation and wiring." },
    ],
    tags: ["TGBT", "Caneco", "AutoCAD", "On-Site Wiring"],
  },
  {
    company: "SERV-INDUSTRY",
    location: "Casablanca, Morocco",
    role: "Maintenance Technician Intern",
    period: "June 2022 – July 2022",
    type: "Internship",
    highlights: [
      {
        text: "Repaired and maintained welding stations; performed coil winding and transistor troubleshooting.",
      },
      {
        text: "Programmed PIC microcontrollers and designed electronic circuits.",
      },
      { text: "Designed a switching chopper for voltage regulation." },
    ],
    tags: ["PIC Microcontrollers", "Power Electronics", "Welding Systems", "Chopper"],
  },
];

export type ProjectCategory =
  | "All"
  | "Energy & Thermal"
  | "Automation & Electrical"
  | "Software & AI";

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  organization: string;
  period: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  metric?: string;
  tools: string[];
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Energy & Thermal",
  "Automation & Electrical",
  "Software & AI",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "solarflow",
    code: "PRJ-01",
    title: "Thermal Sizing and Regulation – Solarflow",
    organization: "ENSA Berrechid",
    period: "Nov 2025 – Jan 2026",
    category: "Energy & Thermal",
    description:
      "Heat-transfer fluid system with automatic regulation (temperature thresholds, pump control); achieved >40% thermal efficiency validated through mathematical modeling.",
    metric: ">40% thermal efficiency",
    tools: ["Thermal Modeling", "Pump Control", "Heat Transfer", "Regulation"],
  },
  {
    id: "cfd-laminar-flow",
    code: "PRJ-02",
    title: "CFD Simulation of Laminar Flow – Thermal Analysis",
    organization: "ENSA Berrechid",
    period: "Dec 2025 – Jan 2026",
    category: "Energy & Thermal",
    description:
      "Modeled laminar channel flow with a structured mesh and analytical validation (Poiseuille); applied to diagnosing thermal losses in fluid networks.",
    metric: "Poiseuille validated",
    tools: ["CFD", "Structured Mesh", "Thermal Losses", "Fluid Mechanics"],
  },
  {
    id: "edunotes",
    code: "PRJ-03",
    title: "EDUNOTES",
    organization: "ENSA Berrechid",
    period: "Jan 2026",
    category: "Software & AI",
    description:
      "Python console app for academic records management with full CRUD, automated average calculation, ranking, search, CSV import/export, and modular architecture.",
    metric: "Full CRUD + CSV",
    tools: ["Python", "Modular Architecture", "CSV I/O", "Automation"],
  },
  {
    id: "cooling-system-automation",
    code: "PRJ-04",
    title: "Cooling System Automation",
    organization: "Team Tec",
    period: "May 2025",
    category: "Automation & Electrical",
    description:
      "Designed electrical and automation systems for a plastic products manufacturing plant.",
    metric: "Industrial plant spec",
    tools: ["PLC Control", "Electrical Schematics", "Industrial Cooling"],
  },
  {
    id: "solar-pumping-hybrid",
    code: "PRJ-05",
    title: "Solar Pumping and Hybrid Installation",
    organization: "BTS Al Khawarizmi",
    period: "Oct 2023 – June 2024",
    category: "Energy & Thermal",
    description:
      "Studied solar pumping for agricultural irrigation and installed a hybrid solar-wind kit for a farm.",
    metric: "Solar-wind hybrid",
    tools: ["Photovoltaic", "Wind Hybrid", "Irrigation Sizing", "Installation"],
  },
  {
    id: "tgbt-sizing",
    code: "PRJ-06",
    title: "TGBT Sizing",
    organization: "E-Pro Industry",
    period: "May 2024",
    category: "Automation & Electrical",
    description:
      "Needs analysis, equipment selection, design, and supplier coordination for low-voltage main distribution boards.",
    metric: "LV distribution board",
    tools: ["TGBT", "Caneco", "AutoCAD", "Supplier Coordination"],
  },
  {
    id: "voltage-regulator",
    code: "PRJ-07",
    title: "Voltage Regulator",
    organization: "SERV-INDUSTRY",
    period: "July 2023",
    category: "Automation & Electrical",
    description:
      "Used choppers to regulate voltage in welding stations for precise current control across materials and thicknesses.",
    metric: "Switching chopper",
    tools: ["Power Electronics", "Chopper Control", "Welding Systems"],
  },
  {
    id: "light-automation",
    code: "PRJ-08",
    title: "Light Automation",
    organization: "BTS Al Khawarizmi",
    period: "May 2023",
    category: "Automation & Electrical",
    description:
      "Automatic home-lighting system implemented with Arduino UNO.",
    metric: "Arduino prototype",
    tools: ["Arduino UNO", "Embedded C", "Sensors", "Relay Control"],
  },
];

export type LeadershipGroup = "All" | "Leadership" | "Events & Engagement";

export interface LeadershipItem {
  organization: string;
  role: string;
  period: string;
  group: Exclude<LeadershipGroup, "All">;
  description: string;
  stat?: string;
}

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: "Therapy Bureau, ENSAB",
    role: "Head of the Public Speaking Cell",
    period: "Sept 2026",
    group: "Leadership",
    description:
      "Designed strategic roadmap, workshops, debates; produced and hosted the BDT+ Podcast; managed external speaker relations.",
    stat: "BDT+ Podcast Host",
  },
  {
    organization: "Club ENSAB",
    role: "Partnerships Director",
    period: "Oct 2025",
    group: "Leadership",
    description:
      "Secured industrial partnerships, software licenses, and hardware for IoT/smart-mobility prototypes; built sponsor-relations pipeline and ESG impact reports.",
    stat: "IoT & ESG Pipeline",
  },
  {
    organization: "Therapy Bureau, ENSAB",
    role: "Communication Director & Head of the Traditional Moroccan Cell",
    period: "Oct 2025 – Sept 2026",
    group: "Leadership",
    description:
      "Led communication strategy, social media, and heritage/cultural workshops.",
    stat: "Strategy & Heritage",
  },
  {
    organization: "BDT+ Club, ENSA Berrechid",
    role: 'Organizer, "From Heritage to Horizon"',
    period: "May 12, 2026",
    group: "Events & Engagement",
    description:
      "Led 20+ volunteers for 150+ attendees; coordinated 12-person team with zero incidents.",
    stat: "150+ attendees · 0 incidents",
  },
  {
    organization: "Enactus Club, ENSA Settat",
    role: "Guest Escort",
    period: "April 18, 2026",
    group: "Events & Engagement",
    description:
      "Sound, lighting, stands, and flow management for 50–70 participants.",
    stat: "50–70 participants",
  },
  {
    organization: "ENSA Berrechid & Community",
    role: "Active Member & Forum Participant",
    period: "April 2025 – Oct 2025",
    group: "Events & Engagement",
    description:
      "Student Forums and Fairs (April 2025), Club EcoRise ENSAB (Oct 2025), Enactus ENSA Berrechid (Oct 2025).",
    stat: "EcoRise · Enactus",
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  domain: "AI & Tech" | "ISO & Management" | "Energy & HVAC" | "Science" | "Soft Skills";
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "AI for Beginners",
    issuer: "HP Foundation",
    date: "Nov 2026",
    domain: "AI & Tech",
  },
  {
    title: "ISO 50001:2018 Energy Management System Awareness",
    issuer: "The Knights Academy",
    date: "Oct 2025",
    domain: "ISO & Management",
  },
  {
    title: "ISO 9001:2015 Quality Management System Foundations",
    issuer: "The Knights Academy",
    date: "Oct 2025",
    domain: "ISO & Management",
  },
  {
    title: "Project Management Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "Jan & May 2025",
    domain: "ISO & Management",
  },
  {
    title: "HVAC (Heating, Ventilation & Air Conditioning)",
    issuer: "Club EcoRise ENSAB",
    date: "March 2026",
    domain: "Energy & HVAC",
  },
  {
    title: "Solar Thermal Installation and T*SOL Software",
    issuer: "Club EcoRise ENSAB",
    date: "Dec 2025",
    domain: "Energy & HVAC",
  },
  {
    title: "Renewable Energy Overview and Solar Installation Sizing",
    issuer: "Club EcoRise ENSAB",
    date: "Nov 2025",
    domain: "Energy & HVAC",
  },
  {
    title: "CHEM101: General Chemistry I",
    issuer: "Saylor Academy",
    date: "May 2025",
    domain: "Science",
  },
  {
    title:
      "Business Communications; Effective Presentations; Social Media Marketing",
    issuer: "HP Foundation",
    date: "July 2024",
    domain: "Soft Skills",
  },
  {
    title:
      "LinkedIn Power Training; Procrastination Workshop; The Key of Teamwork",
    issuer: "Enactus ENSA Berrechid",
    date: "Nov 2025",
    domain: "Soft Skills",
  },
];

export interface SkillCategory {
  title: string;
  code: string;
  accent: "cyan" | "emerald";
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Industrial Automation",
    code: "AUT-01",
    accent: "cyan",
    skills: [
      "Siemens PLC programming",
      "Variable Frequency Drives (VFDs)",
      "Electrical cabinet & TGBT design",
    ],
  },
  {
    title: "Software & Tools",
    code: "SFT-02",
    accent: "emerald",
    skills: [
      "AutoCAD",
      "Caneco",
      "T*SOL",
      "Arduino",
      "PIC microcontrollers",
      "Python",
      "CFD modeling",
    ],
  },
  {
    title: "Energy & Environment",
    code: "ENG-03",
    accent: "emerald",
    skills: [
      "Solar thermal & photovoltaic systems",
      "HVAC",
      "Thermal regulation",
      "ISO 50001 energy management",
    ],
  },
  {
    title: "Soft Skills",
    code: "LDR-04",
    accent: "cyan",
    skills: [
      "Leadership",
      "Event coordination",
      "Project management",
      "Partnership development",
      "Communication",
    ],
  },
];
