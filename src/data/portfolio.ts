export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SkillCategoryGroup {
  category: string;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface Project {
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  link?: string;
  github?: string;
  thumbnail: string;
}

export interface PortfolioData {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  headline: string;
  stackLine: string;
  location: string;
  email: string;
  phone: string;
  siteUrl: string;
  about: string;
  stats: { label: string; value: string }[];
  profileImage: string;
  blogUrl?: string;
  social: SocialLink[];
  skills: SkillCategoryGroup[];
  experience: Experience[];
  education: Education[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  name: "Shubham Pandey",
  firstName: "Shubham",
  lastName: "Pandey",
  role: "Full Stack & Backend Developer",
  headline: "Full Stack & Backend Developer",
  stackLine: "Node.js · Fastify · Express · React · Next.js · Laravel",
  location: "Noida, Uttar Pradesh, India",
  email: "shubhamxpandey2003@gmail.com",
  phone: "+91 7011250059",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://shubhamxpandey.vercel.app"
  ).replace(/\/+$/, ""),
  about:
    "Full Stack and Backend Developer with 3+ years of experience architecting scalable web applications, REST/gRPC APIs, and distributed microservices using Node.js, Fastify, Express.js, React.js, Next.js, and Laravel. Experienced in HLD/LLD system design, PostgreSQL/MySQL/Redis optimization, RBAC & payload security, and delivering government-scale portals serving 10M+ users with 99.9% uptime.",
  stats: [
    { value: "3+ yrs", label: "Experience" },
    { value: "10M+", label: "Users Served" },
    { value: "99.9%", label: "Portal Uptime" },
    { value: "19+", label: "Microservices" },
  ],
  profileImage: "/images/profile.jpg",
  social: [
    {
      platform: "GitHub",
      url: "https://github.com/shubhamxpandey",
      icon: "Github",
    },
    {
      platform: "LinkedIn",
      url: "https://linkedin.com/in/shubhamxpandey",
      icon: "Linkedin",
    },
    {
      platform: "Instagram",
      url: "https://instagram.com/shubhampandeyx",
      icon: "Instagram",
    },
    {
      platform: "Email",
      url: "mailto:shubhamxpandey2003@gmail.com",
      icon: "Mail",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: ["JavaScript", "TypeScript", "PHP", "Python", "SQL"],
    },
    {
      category: "Backend & APIs",
      items: [
        "Node.js",
        "Express.js",
        "Fastify",
        "Laravel",
        "REST APIs",
        "GraphQL",
        "WebSockets",
        "Socket.IO",
        "Microservices",
        "gRPC",
        "Swagger/OpenAPI",
      ],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "Redux", "Ant Design", "HTML5", "CSS3"],
    },
    {
      category: "Databases & Caching",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Sequelize",
        "Redis",
        "Query Optimization",
        "Indexing",
        "Transactions",
      ],
    },
    {
      category: "Messaging & Security",
      items: [
        "Kafka",
        "RabbitMQ",
        "BullMQ",
        "JWT",
        "RBAC",
        "Zod",
        "RSA/AES Encryption",
        "2FA",
      ],
    },
    {
      category: "Architecture & DevOps",
      items: [
        "HLD & LLD",
        "Scalable Architecture",
        "AWS (EC2, S3, Lambda)",
        "Docker",
        "CI/CD",
        "Nginx",
        "PM2",
        "MinIO (S3)",
        "Linux",
      ],
    },
    {
      category: "AI & LLM",
      items: [
        "LangChain",
        "RAG",
        "FAISS",
        "Ollama",
        "FastAPI",
        "LLM Integration",
      ],
    },
    {
      category: "Testing & Tools",
      items: [
        "Burp Suite",
        "Jest",
        "Mocha",
        "Chai",
        "Playwright",
        "Postman",
        "Git",
        "GitHub",
        "Agile/Scrum",
      ],
    },
  ],
  experience: [
    {
      company: "ECHT TECH Consultancy Pvt. Ltd.",
      role: "Full Stack Developer",
      period: "June 2025 – Present",
      location: "Noida, India",
      description: [
        "Delivered end-to-end backend solutions for government-scale portals (Ministry of Culture, Ministry of Petroleum & Natural Gas, Ministry of Defence) using Node.js, Fastify, and Laravel, supporting 10M+ users with 99.9% uptime.",
        "Architected and optimized REST APIs with Swagger/OpenAPI documentation, reducing response latency by 30%.",
        "Improved database performance through indexing, query optimization, and Redis caching, significantly reducing query execution time for high-traffic APIs.",
        "Resolved security vulnerabilities and audit findings across government portals, strengthening authentication, input validation, and access control.",
        "Contributed to system design decisions including API boundaries, schema design, caching strategies, security (JWT, RBAC, Redis sessions), and scalability planning.",
      ],
    },
    {
      company: "techPAR Solutions",
      role: "Backend Developer",
      period: "Sep 2023 – Feb 2025",
      location: "Delhi, India",
      description: [
        "Delivered 10+ web applications to production, managing the full development lifecycle.",
        "Engineered scalable Event Management Systems serving 1M+ users, automating registration, verification, and payment-triggered workflows.",
        "Architected high-traffic B2B and QR-based platforms, optimizing meeting scheduling and on-site entry verification for large-scale expos.",
        "Developed RESTful APIs and internal dashboards with seamless frontend integration and granular admin control.",
      ],
    },
    {
      company: "Techinate Services",
      role: "Backend Developer",
      period: "Apr 2023 – Sep 2023",
      location: "Noida, India",
      description: [
        "Built core server-side logic and RESTful APIs for 5+ client projects, supporting 10K+ daily API requests.",
        "Integrated 6+ third-party services and APIs, reducing manual processing effort by approximately 25%.",
      ],
    },
  ],
  education: [
    {
      institution: "Indira Gandhi National Open University",
      degree: "Master of Computer Applications (MCA)",
      period: "Pursuing",
      location: "Noida, India",
    },
    {
      institution: "Indira Gandhi National Open University",
      degree: "Bachelor of Computer Applications (BCA)",
      period: "2024",
      location: "Noida, India",
    },
  ],
  projects: [
    {
      title: "The India Biennale’26",
      subtitle: "Ministry of Culture",
      description:
        "Monorepo ticketing, CMS, payment orchestration, and offline-capable QR gate-entry platform for national cultural event operations.",
      highlights: [
        "19+ backend microservices in a pnpm monorepo with 16+ Protobuf/gRPC contracts & 7 Kafka event domains",
        "34+ CMS modules (Fastify, Sequelize, PostgreSQL, Zod, MinIO) with 10 domain-scoped RBAC roles in React 18 + Ant Design",
        "Multi-gateway payment orchestration (PayU, Razorpay, PayPhi, NDML) with scoring routing, failover, split payouts & idempotent pass issuance",
        "Signed rotating QR gate-entry validation with 2 offline-capable SQLite edge modules",
      ],
      techStack: [
        "Node.js",
        "Fastify",
        "PostgreSQL",
        "Redis",
        "Kafka",
        "gRPC",
        "Next.js",
        "React",
      ],
      thumbnail: "/images/projects/biennale.jpg",
    },
    {
      title: "NDRF National Portal",
      subtitle: "National Disaster Response Force",
      description:
        "Decoupled 3-tier national portal featuring a Fastify 5 API, React admin panel, and Next.js 16 (App Router, TypeScript) public website.",
      highlights: [
        "45+ CMS backend modules including NDRF Martyrs, Honour & Awards, Directors General, and dynamic galleries",
        "JWT + Redis session security, granular RBAC, Zod validation, HTML sanitization & Swagger/OpenAPI docs",
        "MinIO (S3) object storage with BullMQ async workers & 21+ public routes verified via Playwright E2E and Axe-core",
      ],
      techStack: [
        "Fastify",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "MinIO",
        "React",
        "Next.js",
      ],
      thumbnail: "/images/projects/ndrf.jpg",
    },
    {
      title: "MoPNG Citizen Portal",
      subtitle: "Ministry of Petroleum & Natural Gas",
      description:
        "Decoupled 3-tier government CMS and SEO-optimized citizen portal built with Fastify 5, React 18 + Ant Design, and Next.js 16.",
      highlights: [
        "46 CMS backend modules powering announcements, RTI, vacancies, publications, and dynamic page assembly",
        "21+ SEO-friendly Next.js routes with Bhashini multilingual translation integration",
        "JWT + CAPTCHA login, Redis sessions, audit logging & 239 granular RBAC permissions with BullMQ MinIO purge workers",
      ],
      techStack: [
        "Fastify",
        "Node.js",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "Kafka",
        "MinIO",
        "Next.js",
      ],
      thumbnail: "/images/projects/mopng.jpg",
    },
    {
      title: "Enterprise CRM Platform",
      subtitle: "3-Service AI-Powered CRM",
      description:
        "Full-stack CRM combining an Express 5 + PostgreSQL API, React 19 + Ant Design UI, and a FastAPI + Google Gemini AI chatbot microservice.",
      highlights: [
        "21+ Sequelize models and 12 REST API modules for leads, deals, meetings, to-dos & hierarchical RBAC",
        "JWT auth, CAPTCHA, and end-to-end RSA/AES payload encryption",
        "Automated emails via BullMQ + Redis and Recharts analytics dashboards with Excel & PDF export",
      ],
      techStack: [
        "Node.js",
        "Express",
        "PostgreSQL",
        "Redis",
        "BullMQ",
        "FastAPI",
        "React",
      ],
      thumbnail: "/images/projects/crm.jpg",
    },
    {
      title: "ECHT-HRMS & E-Office",
      subtitle: "Multi-Tenant Enterprise Platform",
      description:
        "Large-scale multi-tenant HRMS and E-Office system handling payroll, attendance, leave approvals, transfers, and notesheet workflows.",
      highlights: [
        "73+ API modules and 122+ database models backed by MySQL, Redis, and Bull Board monitoring",
        "7+ BullMQ queues & 8+ workers for payroll, bulk imports, PDF generation & notifications",
        "Claude AI, AWS Rekognition face auth, FastAPI OCR, Socket.IO real-time updates, gRPC, RabbitMQ & RSA + JWT + 2FA",
      ],
      techStack: [
        "Node.js",
        "Express",
        "MySQL",
        "Redis",
        "BullMQ",
        "Socket.IO",
        "gRPC",
        "RabbitMQ",
        "FastAPI",
        "React",
      ],
      thumbnail: "/images/projects/hrms.jpg",
    },
  ],
};
