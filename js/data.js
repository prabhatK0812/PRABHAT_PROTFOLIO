/**
 * Portfolio Data Configuration — Prabhat Kumar
 * Sensitive/personal URLs & keys are loaded from window.PORTFOLIO_ENV (generated from .env / hosting env vars).
 */
(() => {
  const env = window.PORTFOLIO_ENV || {};

  window.PORTFOLIO_DATA = {
    profile: {
      name: "Prabhat Kumar",
      initials: "PK",
      role: "Full-Stack Software Engineer · IIIT Ranchi",
      badge: "Open to Software Engineer / Full-Stack Roles",
      tag: "IIIT Ranchi · B.Tech '27 · LeetCode Knight",
      headline: "Engineering scalable full-stack systems, GenAI pipelines & clean interfaces.",
      subheadline:
        "Final-year B.Tech student at IIIT Ranchi with 11 months of full-stack internship experience at Sociolinq, LeetCode Knight (Top 4.9%), and production-grade builds across Next.js, TypeScript, FastAPI, PostgreSQL/pgvector, and MongoDB.",
      location: "Gaya, Bihar / Ranchi, India (IST)",
      email: env.EMAIL || "",
      phone: env.PHONE || "",
      github: env.GITHUB_URL || "",
      linkedin: env.LINKEDIN_URL || "",
      resumeUrl: "#contact", // Place your PDF at assets/resume.pdf for 1-click download
      contactForm: {
        web3formsAccessKey: env.WEB3FORMS_ACCESS_KEY || "",
        formspreeEndpoint: ""
      },
    metrics: [
      { value: "1888", label: "LeetCode Knight · Top 4.9%" },
      { value: "8.23", label: "CGPA · IIIT Ranchi" },
      { value: "11 mo", label: "Full-Stack Intern @ Sociolinq" }
    ],
    codeBio: {
      file: "prabhat.config.ts",
      lines: [
        { key: "name", val: '"Prabhat Kumar"' },
        { key: "github", val: '"github.com/prabhatK0812"' },
        { key: "college", val: '"IIIT Ranchi (B.Tech ECE, 2027)"' },
        { key: "intern", val: '"Full Stack @ Sociolinq"' },
        { key: "stack", val: '["Next.js", "TypeScript", "Node", "FastAPI"]' },
        { key: "leetcode", val: '"Knight (1888 · Top 4.9%)"' }
      ]
    }
  },

  projects: [
    {
      id: "civicfix-ai",
      title: "CivicFix AI — Municipal Triage & Geospatial Platform",
      tagline:
        "3-service monorepo turning unstructured citizen reports into verified municipal repairs with pgvector semantic deduplication, Google Gemini triage, Leaflet heatmaps & SHA-256/EXIF photo integrity guards.",
      categories: ["ai", "fullstack"],
      categoryLabel: "Flagship · Full-Stack + GenAI",
      year: "2026",
      featured: true,
      accent: "#6366f1",
      mockupType: "civicfix",
      stack: [
        "Next.js 15",
        "React 19",
        "TypeScript",
        "Node.js + Express",
        "FastAPI",
        "PostgreSQL + pgvector",
        "Google Gemini",
        "Leaflet",
        "Docker Compose"
      ],
      liveUrl: env.CIVICFIX_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/CivicFix",
      impact:
        "101 automated tests passing (51 API | 31 UI | 19 AI) · Strict zero-error TypeScript · Argon2id + JWT rotation.",
      caseStudy: {
        problem:
          "Municipal issue reporting breaks down due to vague locations, duplicate complaint floods for the same pothole/leak, reused fake photos, and unverified 'marked fixed' closures.",
        solution:
          "Architected a 3-workspace monorepo (Citizen, Municipal Admin, Field Worker) with Next.js 15, Express/TypeScript core API, and an isolated Python FastAPI + Gemini microservice backed by PostgreSQL 16 + pgvector HNSW (768-d) similarity search.",
        highlights: [
          "101 automated tests passing across backend (51), frontend (31), and AI service (19)",
          "pgvector HNSW semantic deduplication + Leaflet geospatial proximity heatmaps",
          "Upload anti-abuse guard: magic-byte checks, SHA-256 duplicate photo detection & JPEG EXIF date validation",
          "Enforced before/after photo evidence workflow before Admins can approve RESOLVED/CLOSED"
        ]
      }
    },
    {
      id: "pkai-saas",
      title: "Prabhat.ai (PK.ai) — Multi-Modal GenAI & RAG SaaS",
      tagline:
        "Production-oriented AI SaaS unifying content generation, generative image editing, community gallery, and a LangChain + Neon pgvector RAG Resume Intelligence engine.",
      categories: ["ai", "fullstack"],
      categoryLabel: "Full-Stack · GenAI + RAG",
      year: "2025",
      featured: false,
      accent: "#8b5cf6",
      mockupType: "ai-saas",
      stack: [
        "React 19 + Vite 7",
        "Tailwind CSS 4",
        "Express 5",
        "Neon pgvector",
        "Gemini + Embeddings",
        "Clerk Auth & Billing",
        "Cloudinary"
      ],
      liveUrl: env.PKAI_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/PKAI",
      impact:
        "Single batchEmbedContents RAG pipeline + top-3 cosine retrieval + multi-model retry fallback on 429/503 spikes.",
      caseStudy: {
        problem:
          "Stuffing raw PDFs into generic chat prompts causes hallucinations, context loss, and crashes when single LLM endpoints hit 429/503 rate limits.",
        solution:
          "Built a layered React 19 + Express 5 + Neon PostgreSQL (pgvector) SaaS featuring LangChain chunking, batched gemini-embedding-2 calls, fetchWithRetry multi-model fallback, and Clerk Free/Premium tier gating.",
        highlights: [
          "True RAG pipeline: LangChain chunking + batched embeddings + Neon pgvector cosine similarity",
          "Resilient fetchWithRetry + automatic multi-model Gemini fallback on 429/503 errors",
          "Generative image tools (text-to-image, object/BG removal via Cloudinary) & Clerk RBAC billing"
        ]
      }
    },
    {
      id: "lendwise",
      title: "Lendwise — Full-Stack Loan Management System",
      tagline:
        "End-to-end lending platform with a multi-step Borrower Portal and a 4-role RBAC Operations Dashboard (Sales, Sanction, Disbursement, Collection).",
      categories: ["fullstack"],
      categoryLabel: "Full-Stack · FinTech",
      year: "2026",
      featured: false,
      accent: "#06b6d4",
      mockupType: "lendwise",
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Express 5",
        "MongoDB",
        "JWT + bcrypt",
        "Cloudinary"
      ],
      liveUrl: env.LENDWISE_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/Lendwise",
      impact:
        "Complete APPLIED → SANCTIONED → DISBURSED → CLOSED lifecycle with live PDF underwriter review modal.",
      caseStudy: {
        problem:
          "Loan workflows require strict multi-role permissions, single active loan enforcement, document streaming, and atomic repayment validations.",
        solution:
          "Built dual surfaces in Next.js 16 + Express 5 + MongoDB: a Borrower Portal with live eligibility/BRE checks & visual status timeline, and an Operations Dashboard with role-guarded modules and embedded PDF viewing.",
        highlights: [
          "4 role-based internal modules (Sales, Sanction, Disbursement, Collection) enforced via JWT + RBAC",
          "Single active loan policy, Business Rule Engine validation & UTR payment uniqueness checks",
          "Dual document storage (Cloudinary primary + MongoDB binary fallback) with authenticated PDF streaming"
        ]
      }
    },
    {
      id: "spr-vision",
      title: "SPR-Vision — ML-Assisted Photonics & Sensor API",
      tagline:
        "Computational photonics Transfer Matrix Method (TMM) physics engine paired with ML surrogate refractive-index prediction and FastAPI backend.",
      categories: ["ai"],
      categoryLabel: "Python · ML & Scientific API",
      year: "2026",
      featured: false,
      accent: "#a855f7",
      mockupType: "spr",
      stack: [
        "Python 3.12",
        "FastAPI",
        "Pydantic v2",
        "scikit-learn",
        "NumPy / SciPy",
        "pytest"
      ],
      liveUrl: env.SPR_VISION_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/SPR-VISION",
      impact:
        "37 automated tests passing across TMM physics conservation, leak-free ML pipeline & FastAPI endpoints.",
      caseStudy: {
        problem:
          "Modeling multi-layer Surface Plasmon Resonance (SPR) optical biosensors requires strict physical conservation checks and out-of-distribution (OOD) safeguards.",
        solution:
          "Implemented a validated multilayer Fresnel TMM solver in Python alongside a leak-free ML pipeline (Ridge, KNN, Random Forest) and production FastAPI routes with TIR-limit & OOD diagnostics.",
        highlights: [
          "37 passing unit & integration tests across physics (10), ML pipeline (12), and FastAPI API (15)",
          "Enforces energy conservation (R+T+A=1) and Total Internal Reflection (TIR) violation detection",
          "Exposes Swagger/ReDoc API endpoints for real-time simulation and 251-point spectrum prediction"
        ]
      }
    },
    {
      id: "pingy-chat-app",
      title: "Pingy — Real-Time Chat Application",
      tagline:
        "Low-latency bidirectional messaging platform supporting text, images, files, voice notes, online presence & unseen message counters via Socket.IO.",
      categories: ["fullstack"],
      categoryLabel: "Full-Stack · Real-Time",
      year: "2025",
      featured: false,
      accent: "#10b981",
      mockupType: "chat",
      stack: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.IO",
        "JWT",
        "Cloudinary"
      ],
      liveUrl: env.PINGY_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/Chat-App",
      impact:
        "Real-time online presence, unseen badges & multi-media messaging (text, image, file, voice) over Socket.IO.",
      caseStudy: {
        problem:
          "Polling-based chat apps suffer from delayed message delivery, missing read/presence state, and slow media handling.",
        solution:
          "Built a MERN + Socket.IO architecture with JWT protectRoute middleware, userSocketMap live presence broadcasting, per-user unseen counters, and Cloudinary media storage.",
        highlights: [
          "Low-latency bidirectional messaging for text, images, files & voice notes via Socket.IO",
          "Live online user tracking (getOnlineUsers) and automatic mark-seen synchronization",
          "Secure JWT + bcrypt authentication and profile avatar uploads with Cloudinary"
        ]
      }
    },
    {
      id: "weather-app",
      title: "Weather App — Live Forecast & Conditions",
      tagline:
        "Responsive weather dashboard powered by the OpenWeather API using pure semantic HTML5, CSS3, and Vanilla JavaScript.",
      categories: ["frontend"],
      categoryLabel: "Frontend · JavaScript API",
      year: "2025",
      featured: false,
      accent: "#38bdf8",
      mockupType: "weather",
      stack: ["HTML5", "CSS3", "Vanilla JS", "OpenWeather API"],
      liveUrl: env.WEATHER_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/Weather-app",
      impact:
        "Instant city lookup with temperature, humidity, wind metrics & clean error handling without frameworks.",
      caseStudy: {
        problem:
          "Users need quick, distraction-free local weather telemetry without heavy web app overhead.",
        solution:
          "Built a lightweight asynchronous Vanilla JS client fetching live OpenWeather endpoints with clean responsive cards and invalid-city feedback.",
        highlights: [
          "Asynchronous Fetch API integration with OpenWeather live endpoints",
          "Zero-dependency HTML/CSS/JS architecture with responsive layout",
          "Displays temperature, humidity, wind speed, and dynamic weather state"
        ]
      }
    },
    {
      id: "currency-convertor-app",
      title: "Currency Converter — Real-Time FX Utility",
      tagline:
        "Clean multi-currency exchange rate converter built with HTML5, CSS3, and Vanilla JavaScript for fast cross-currency calculations.",
      categories: ["frontend"],
      categoryLabel: "Frontend · JavaScript Utility",
      year: "2025",
      featured: false,
      accent: "#f59e0b",
      mockupType: "currency",
      stack: ["HTML5", "CSS3", "Vanilla JS", "Exchange Rate API"],
      liveUrl: env.CURRENCY_LIVE_URL || "",
      githubUrl: "https://github.com/prabhatK0812/Currency_Convertor-app",
      impact:
        "Instant bidirectional currency swap & live FX conversion with zero framework dependencies.",
      caseStudy: {
        problem:
          "Quick FX lookups should work instantaneously on any device without bloated dashboards or page reloads.",
        solution:
          "Implemented a clean currency selector, 1-click swap interaction, and dynamic exchange-rate calculation in pure HTML, CSS, and JavaScript.",
        highlights: [
          "Live exchange rate fetching with dynamic flag/currency pair selection",
          "1-click currency swap and instant input recalculation",
          "Lightweight, mobile-friendly UI built purely with Vanilla JS"
        ]
      }
    }
  ],

  skills: [
    {
      group: "Languages & Frontend",
      icon: "layout",
      items: [
        "TypeScript",
        "JavaScript (ES6+)",
        "React.js (19)",
        "Next.js (15/16)",
        "Tailwind CSS",
        "HTML5 / CSS3",
        "C++",
        "Python",
        "SQL"
      ]
    },
    {
      group: "Backend & Databases",
      icon: "server",
      items: [
        "Node.js",
        "Express.js",
        "FastAPI",
        "REST APIs",
        "Socket.IO",
        "PostgreSQL + pgvector",
        "MongoDB",
        "Prisma / Mongoose",
        "JWT / Argon2id / Clerk"
      ]
    },
    {
      group: "AI, ML & DevOps Tools",
      icon: "cpu",
      items: [
        "Google Gemini API",
        "RAG & Embeddings",
        "Vector Search (HNSW)",
        "scikit-learn / NumPy",
        "Docker Compose",
        "Git & GitHub",
        "Playwright / Pytest",
        "Postman"
      ]
    }
  ],

  experience: [
    {
      role: "Full Stack Developer Intern",
      org: "Sociolinq Technologies",
      period: "Dec 2025 – Oct 2026",
      type: "Internship",
      bullets: [
        "Built responsive, reusable React.js components and FastAPI integrations for the Employee Conversion Management System.",
        "Implemented role-based access control (RBAC), workflow validation, approval state tracking, and audit logs.",
        "Contributed to multi-stage approval workflows spanning managers, HR, and finance teams with seamless REST API integration.",
        "Collaborated with cross-functional teams to iterate and refine frontend & backend workflow modules."
      ]
    },
    {
      role: "B.Tech in Electronics & Communication Engineering (ECE)",
      org: "Indian Institute of Information Technology (IIIT) Ranchi",
      period: "Aug 2023 – May 2027",
      type: "Education",
      bullets: [
        "CGPA: 8.23 / 10 — Relevant Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, Object Oriented Programming.",
        "Built production-style full-stack monorepos, GenAI RAG pipelines, and ML-backed scientific APIs alongside competitive programming."
      ]
    }
  ],

  achievements: [
    {
      badge: "Top 4.9%",
      platform: "LeetCode Knight",
      metric: "1888 Max Rating",
      detail: "Ranked in Top 4.9% globally by Contest Rating",
      url: env.LEETCODE_URL || ""
    },
    {
      badge: "Specialist",
      platform: "Codeforces",
      metric: "1485 Max Rating",
      detail: "Consistent algorithmic contest performance",
      url: env.CODEFORCES_URL || ""
    },
    {
      badge: "3 Star",
      platform: "CodeChef",
      metric: "1685 Max Rating",
      detail: "Competitive programming & speed optimization",
      url: env.CODECHEF_URL || ""
    },
    {
      badge: "450+ Solved",
      platform: "GeeksforGeeks",
      metric: "DSA Mastery",
      detail: "Strong foundation in Trees, Graphs, DP & System Design (Basics)",
      url: env.GFG_URL || ""
    },
    {
      badge: "2nd Place",
      platform: "Space Day Hackathon 2024",
      metric: "Agrobot",
      detail: "Built an autonomous rover and secured 2nd place",
      url: ""
    }
  ]
  };
})();
