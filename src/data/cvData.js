// Master CV Data Configuration File for Syed Fawad Ul Hassan Shah
// Official portfolio photo, used consistently anywhere the site displays an image.
import passportPic from '../assets/fawad-passport.jpg.png';
export const cvData = {
  personal: {
    name: "Syed Fawad Ul Hassan Shah",
    tagline: "Software Engineer | Backend & AI Developer",
    titles: [
      "Software Engineer",
      "Backend & AI Engineer",
      "LangGraph & RAG Developer",
      "FastAPI & Python Developer"
    ],
    bio: "BS Software Engineering graduate from Foundation University Rawalpindi specializing in AI-powered SaaS backends, LangGraph agents, RAG pipelines, FastAPI microservices, and Java systems. Proven track record building production AI platforms, hybrid lead intelligence engines, automated reporting systems, and responsive web dashboards.",
    objective: "To contribute as a Software Engineer & AI Developer in a forward-thinking organization where I can leverage my experience in LangGraph, RAG architectures, FastAPI, Python, and system engineering to build impactful production software.",
    email: "shahfadi419@gmail.com",
    phone: "0312-5383353",
    location: "Rawalpindi, Pakistan",
    // Bundled official straight passport photo with solid white background
    avatarUrl: passportPic,
    localAvatarUrl: passportPic,
    webAvatarUrl: passportPic,
    fallbackAvatarUrl: passportPic,
    resumeUrl: "#",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      devto: "https://dev.to"
    },
    languages: ["Urdu (Native)", "English (Professional)"]
  },
  
  skills: {
    aiBackend: [
      { name: "Python & FastAPI" },
      { name: "LangGraph & RAG" },
      { name: "Celery & Redis" },
      { name: "Docker" }
    ],
    frontend: [
      { name: "HTML" },
      { name: "CSS" }
    ],
    coreEngineering: [
      { name: "Java & Java Swing" },
      { name: "PostgreSQL" },
      { name: "System Refactoring" }
    ]
  },

  softSkills: [
    "Analytical Thinking",
    "Team Collaboration",
    "Time Management",
    "Attention to Detail",
    "Adaptability",
    "Problem Solving"
  ],

  experience: [
    {
      role: "Backend Python Developer & AI Engineer",
      company: "M3 Hive Technologies",
      location: "Remote",
      period: "Currently Working",
      type: "Full-time",
      description: "Developing Python backend systems and AI-powered solutions at M3 Hive Technologies.",
      highlights: [
        "Build and maintain backend services using Python and FastAPI.",
        "Develop AI features, intelligent agents, and RAG-based solutions.",
        "Collaborate with the engineering team to deliver reliable production software."
      ],
      technologies: ["Python", "FastAPI", "AI Engineering", "LangGraph", "RAG"]
    },
    {
      role: "Branch Accountant",
      company: "Afzal Electronics",
      location: "Rawalpindi, Pakistan",
      period: "May 2025 – Sep 2025",
      type: "Full-time",
      description: "Managed financial records, stock registers, and monthly reporting with high precision using advanced financial data handling.",
      highlights: [
        "Managed financial records and monthly reporting using advanced MS Excel.",
        "Prepared accurate daily and monthly financial statements with full audit trail.",
        "Maintained invoices, billing, and stock registers with zero data discrepancy."
      ],
      technologies: ["MS Excel", "Financial Statements", "Audit Trail", "Billing Registers"]
    }
  ],

  projects: [
    {
      id: 1,
      title: "AI Visa Assistant — AI-Powered Immigration SaaS Backend",
      category: "AI & Backend SaaS",
      role: "Backend Developer & AI Engineer",
      tagline: "Production LangGraph ReAct Agent, RAG Pipeline & Meta Webhooks Platform",
      description: "Designed and built the backend for an AI-powered Immigration Assistant SaaS platform that automates client conversations across Facebook Messenger and WhatsApp, intelligently qualifies leads, and delivers automated reporting to sales teams.",
      tags: [
        "Python", "FastAPI", "LangGraph", "OpenAI API", "ChromaDB",
        "PostgreSQL", "Celery", "Redis", "Docker", "Streamlit", "Meta Graph API"
      ],
      featured: true,
      metrics: "Automated End-to-End Lead Qualification",
      contributions: [
        "Built a LangGraph ReAct AI agent integrated with a RAG pipeline using ChromaDB and OpenAI embeddings for immigration queries across Canada, USA, Europe, and Finland.",
        "Designed a hybrid lead extraction system combining regex-based parsing with LLM fallback (GPT-4o-mini) to extract structured lead data from unstructured chats.",
        "Implemented a lead qualification engine with rule-based status tracking (new → warm → qualified → ready for call) and idle-timeout logic.",
        "Architected an automated reporting system using Celery + Redis for scheduled tasks, generating specialist digests routed by country and visa interest via SMTP.",
        "Integrated Meta Messenger and WhatsApp Cloud API webhooks with signature verification and background task processing for real-time handling.",
        "Containerized full stack with Docker & Docker Compose and built a local Streamlit dashboard to validate conversation flows."
      ]
    },
    {
      id: 2,
      title: "CodeLens – AI-Based Code Analysis Tool",
      category: "AI & Web Apps",
      role: "AI Lead & Full Stack Developer",
      tagline: "Supervised ML Engine, Hugging Face Models & Refactoring Suggestions",
      description: "Final Year Project. Designed and developed an AI-powered static code analysis engine. Built with Python and Machine Learning for automated OOP concept extraction, code smell detection, web dashboard (HTML/CSS/JS), and Cypress automated tests.",
      tags: ["Python", "Machine Learning", "FastAPI", "Hugging Face", "Cypress", "HTML/CSS/JS"],
      featured: true,
      metrics: "Outperformed Rule-Based Static Analyzers",
      contributions: [
        "Designed AI code analysis engine from scratch.",
        "Automated OOP concept extraction and code smell detection using supervised ML.",
        "Built web visualization dashboard and automated Cypress tests."
      ]
    },
    {
      id: 3,
      title: "Mobile Store Management System",
      category: "Desktop Apps",
      role: "Java Systems Developer",
      tagline: "Complete Inventory, IMEI-Level Tracking & Billing Desktop App",
      description: "Built a complete inventory, IMEI-level tracking, and sales management desktop application using Java Swing. Automated billing and record management, significantly reducing manual entry errors.",
      tags: ["Java", "Java Swing", "Desktop App", "IMEI Tracking", "OOP Design"],
      featured: true,
      metrics: "Zero Manual Entry Errors",
      contributions: [
        "Built inventory & IMEI-level tracking desktop system.",
        "Automated sales billing and data flow for store operations."
      ]
    },
    {
      id: 4,
      title: "Legacy System Re-Engineering",
      category: "System Engineering",
      role: "Software Refactoring Engineer",
      tagline: "Code Restructuring, Refactoring & Performance Boost",
      description: "Analyzed and restructured an outdated Java application to conform with modern coding standards. Refactored poorly structured code to boost performance, readability, and maintainability.",
      tags: ["Java", "Code Refactoring", "OOP Principles", "Clean Architecture"],
      featured: false,
      metrics: "Significant Performance & Readability Gain",
      contributions: [
        "Restructured legacy codebase to clean architecture standards.",
        "Optimized data persistence and system maintainability."
      ]
    }
  ],

  education: [
    {
      degree: "BS Software Engineering",
      institution: "Foundation University Rawalpindi",
      period: "2022 – 2026",
      status: "Graduated",
      details: "Specialized in Software Engineering, AI & LangGraph Architectures, FastAPI, RAG Pipelines, Java Systems, and Automated Cypress Testing."
    }
  ],

  certifications: [
    { name: "BS Software Engineering Degree", issuer: "Foundation University Rawalpindi", year: "2026" },
    { name: "AI Visa Assistant SaaS Backend", issuer: "Production SaaS Project", year: "2026" },
    { name: "AI-Based Code Analysis (CodeLens FYP)", issuer: "Foundation University Rawalpindi", year: "2026" }
  ]
};
