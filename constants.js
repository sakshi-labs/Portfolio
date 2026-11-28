/**
 * constants.js — Specialized Portfolio Configuration
 * Source of truth for Sakshi Malik — Senior Full Stack AI & Java Spring Boot Engineer (6 YOE).
 * Highlights: Distributed Systems, Spring Boot 3, LLM Agent Guardrails, Medium Articles, and Live Demos.
 */

const PORTFOLIO_CONSTANTS = {
  // 1. Personal & About Details
  about: {
    name: "Sakshi Malik",
    title: "Senior Full Stack AI & Java Engineer",
    typingRoles: [
      "Senior Full Stack AI & Java Engineer (6 YOE)",
      "LLM Systems & Autonomous Agents Architect",
      "Java 17, Spring Boot 3 & Microservices Specialist",
      "Next.js 14, React 19 & Python FastAPI",
      "Distributed Event Streams (Kafka / RabbitMQ)"
    ],
    resumeUrl: "img/cv.pdf",
    bio: "Full Stack Software Engineer with 6 years of experience architecting enterprise distributed microservices, Generative AI systems, and resilient event-driven cloud applications. Deep specialization in bridging enterprise Java (Spring Boot 3, Spring Cloud, Spring AI, WebFlux) and Python (FastAPI, LangChain, LlamaIndex) backends with modern frontend experiences (Next.js 14, React 19, TypeScript, Vercel AI SDK). Proven track record delivering low-latency AI workflows (sub-200ms p99, sub-2s generation), slashing LLM API unit economics by 35%, and scaling systems serving 1M+ daily transactions at 99.9% uptime.",
    photo: "img/img2.jpg"
  },

  // 2. Social & Profile Links
  socialLinks: {
    github: "https://github.com/sakshi-labs",
    linkedin: "https://linkedin.com/in/sakshiimalik",
    email: "mail.sakshimalik@gmail.com",
    portfolio: "https://sakshi-labs.github.io/Portfolio/",
    medium: "https://medium.com/@sakshiPost",
    huggingface: "https://huggingface.co/Sakshiii",
    huggingfaceGuardrail: "https://huggingface.co/spaces/Sakshiii/agent-guardrail-monitor",
    huggingfaceQuadrail: "https://huggingface.co/spaces/Sakshiii/agent-quadrail-monitor",
    phone: "+91-7017088496"
  },

  // 3. Technical Skills
  skills: [
    {
      title: "Java & Spring Boot Enterprise Architecture",
      stars: "⭐ ⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios/60/000000/java-coffee-cup-logo.png",
      description: "Java 17/21, Spring Boot 3, Spring Cloud, Spring Data JPA, Spring Security, Reactive WebFlux, Spring AI, Hibernate, RESTful APIs, gRPC. Architecting resilient microservices handling 1M+ daily transactions with Circuit Breakers (Resilience4j) and high concurrency."
    },
    {
      title: "Generative AI & LLM Systems",
      stars: "⭐ ⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios-filled/50/000000/artificial-intelligence.png",
      description: "Large Language Models (GPT-4o, Claude 3.5, LLaMA 3), Retrieval-Augmented Generation (RAG), LangChain, LangGraph, LlamaIndex, Function Calling / Tool Use, ReAct Agent Workflows, Prompt Optimization, NeMo Guardrails, Ragas Evaluation."
    },
    {
      title: "Distributed Messaging & Event Streaming",
      stars: "⭐ ⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios-filled/50/000000/cloud-computing.png",
      description: "Apache Kafka event streams, RabbitMQ pub/sub, idempotent consumers, dead-letter queues, event-driven microservices architecture, and asynchronous inter-service telemetry."
    },
    {
      title: "Vector Databases & Neural Search",
      stars: "⭐ ⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios-filled/50/000000/database.png",
      description: "Pinecone, ChromaDB, PostgreSQL (pgvector), Milvus, Redis (Vector Cache), Dense & Sparse Embeddings, Hybrid Search (BM25 + Dense), Cohere Reranking."
    },
    {
      title: "Frontend & Streaming UI Engineering",
      stars: "⭐ ⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios-filled/50/000000/source-code.png",
      description: "React 19, Next.js 14 (App Router, Server Actions), TypeScript, JavaScript (ES6+), Vercel AI SDK, Streaming UI (Server-Sent Events), Tailwind CSS, Radix UI, TanStack Query, Zustand."
    },
    {
      title: "Databases, Caching & Cloud DevOps",
      stars: "⭐ ⭐ ⭐ ⭐",
      icon: "https://img.icons8.com/ios-filled/50/000000/server.png",
      description: "PostgreSQL, MySQL, MongoDB, Redis Cluster, Connection Pooling, Query Optimization, AWS (EC2, S3, Bedrock, Lambda), Docker, Kubernetes, CI/CD (GitHub Actions), Prometheus, Grafana."
    }
  ],

  // 4. Projects / Latest Works (with Live Interactive Prototypes, Streamlit & Hugging Face)
  works: [
    {
      id: "guardrail",
      title: "Enterprise LLM Guardrail & Active Telemetry Platform",
      image: "img/img3.png",
      isInteractive: true,
      demoUrl: "projects/guardrail-demo.html",
      badge: "Hugging Face & Streamlit Demo",
      description: "Full-stack AI safety and monitoring platform based on ICLR 2026 agent research. Features an active circuit-breaker interceptor, defensive trace sanitization against prompt injection (ROC-AUC > 0.88), and real-time Chart.js telemetry console. Deployable to Hugging Face Spaces (CPU Basic) and Streamlit Community Cloud."
    },
    {
      id: "rag",
      title: "Production RAG & Financial Portfolio Intelligence Copilot",
      image: "img/img4.jfif",
      isInteractive: true,
      demoUrl: "projects/rag-copilot-demo.html",
      badge: "Live Interactive Sandbox",
      description: "End-to-end GenAI platform combining Next.js 14, Python FastAPI, and LangChain with quantitative risk analysis across SEC filings. Implements BM25 + pgvector hybrid search, Cohere reranking (94% precision), and sub-60ms Redis vector caching."
    },
    {
      id: "tts",
      title: "Multilingual Real-Time Voice & Web Accessibility Copilot",
      image: "img/img5.jfif",
      isInteractive: true,
      demoUrl: "projects/voice-accessibility-demo.html",
      badge: "Live Audio Prototype",
      description: "Browser-integrated accessibility copilot using TypeScript, Web Audio APIs, and OpenAI Whisper transcription endpoints for zero-lag speech synthesis across 12+ languages with in-memory audio buffer caching."
    },
    {
      id: "spring-kafka",
      title: "High-Throughput Distributed Microservices Engine",
      image: "img/shl.png",
      isInteractive: false,
      link: "https://github.com/sakshi-labs",
      badge: "Java Spring Boot & Kafka",
      description: "Resilient Java 17 Spring Boot microservice cluster handling 1M+ daily transactions at 99.9% uptime. Integrates Apache Kafka and RabbitMQ pub/sub with automatic retry semantics, dead-letter queues, and Redis cluster caching."
    },
    {
      id: "nlsql",
      title: "Natural Language to SQL Query Engine",
      image: "img/joi.png",
      isInteractive: true,
      demoUrl: "projects/nlsql-demo.html",
      badge: "Live SQL Sandbox",
      description: "Generative AI data retrieval system converting natural language questions into safe, optimized BigQuery & PostgreSQL queries with AST validation and semantic Redis caching."
    },
    {
      id: "recsys",
      title: "Real-Time Recommendation System",
      image: "img/shope.png",
      isInteractive: true,
      demoUrl: "projects/recsys-demo.html",
      badge: "Live Model Sandbox",
      description: "Low-latency hybrid recommendation engine combining collaborative filtering with real-time vector embeddings, delivering candidate item rankings in under 50ms."
    }
  ],

  // 5. Technical Articles & LLM Publications (Medium @sakshiPost)
  articles: [
    {
      title: "Taming LLM Hallucinations in Enterprise Java: The 5-Stage Defensive RAG Architecture",
      subtitle: "Why a bigger model won’t save your enterprise backend, and how to build a production-grade grounding pipeline in Java.",
      url: "https://medium.com/@sakshiPost/taming-llm-hallucinations-in-enterprise-java-the-5-stage-defensive-rag-architecture-1d9c03ccff79",
      date: "Oct 2026",
      tags: ["Enterprise Java", "Spring Boot", "LLM Hallucinations", "Defensive RAG"],
      icon: "fa-cubes"
    },
    {
      title: "How to Catch a Rogue AI: A Beginner’s Guide to LLM Guardrails",
      subtitle: "A practical guide to intercepting adversarial jailbreaks, indirect prompt injection (Monitor Hijacking), and circuit-breaker telemetry.",
      url: "https://medium.com/@sakshiPost/how-to-catch-a-rogue-ai-a-beginners-guide-to-llm-guardrails-6574d90b6e30",
      date: "Oct 2026",
      tags: ["AI Safety", "LLM Guardrails", "ICLR 2026", "Observability"],
      icon: "fa-shield-alt"
    },
    {
      title: "Distributed Cache System Design",
      subtitle: "What years of production outages taught me about caching, trade-offs, stampede prevention, and keeping your database alive.",
      url: "https://medium.com/@sakshiPost/distributed-cache-system-design-2beacf824c35",
      date: "Oct 2026",
      tags: ["Distributed Systems", "Redis", "High Throughput", "System Design"],
      icon: "fa-database"
    }
  ],

  // 6. Work Experience (Directly from Resume with Metrics & Tech Stack)
  experience: [
    {
      company: "SHL",
      role: "Software Engineer (Full Stack AI & Platform)",
      duration: "May 2024 – Present",
      location: "Hybrid, India",
      image: "img/shl.png",
      techStack: ["Java 17", "Spring Boot 3", "React", "TypeScript", "Kafka", "gRPC", "LLM Evaluation"],
      keyProject: {
        name: "AI Candidate Evaluation Engine & Smart Interview Platform",
        link: "#work-container"
      },
      metrics: [
        "Automated 60% of manual grading",
        ">95% scoring rubric alignment",
        "100K+ daily responses",
        "Sub-2s LLM generation",
        "p99 < 200ms model inference"
      ],
      description: "• Architected and launched an end-to-end AI-driven evaluation engine for open-ended candidate assessments, automating 60% of manual grading while achieving >95% scoring alignment with human rubrics.<br>• Engineered full-stack capabilities for Smart Interview platform, integrating real-time video streaming with dynamic LLM interview question generation (sub-2s latency under concurrent enterprise loads).<br>• Developed full-stack candidate analytics platform using React, TypeScript, and Spring Boot, processing 100K+ assessment responses daily to deliver competency heatmaps.<br>• Collaborated with ML scientists to deploy transformer scoring models into REST/gRPC microservices (p99 <200ms).<br>• Implemented Apache Kafka event streams to asynchronously decouple candidate submissions, scoring inference, and enterprise ATS webhooks."
    },
    {
      company: "Quantumics.ai",
      role: "Full Stack Developer (Generative AI)",
      duration: "September 2023 – January 2024",
      location: "Remote",
      image: "img/quantumics.jpeg",
      techStack: ["Next.js 14", "Python FastAPI", "LLaMA 2", "Redis Vector Cache", "SSE Streaming"],
      keyProject: {
        name: "No-Code Data Engineering Platform & LLaMA 2 Inference Pipeline",
        link: "#work-container"
      },
      metrics: [
        "40% reduction in customer onboarding",
        "35% median query latency reduction",
        "30% lower model inference costs",
        "Zero UI thread freezing"
      ],
      description: "• Built core full-stack workflows for no-code data engineering automation platform using Next.js 14 and Python FastAPI, reducing customer pipeline onboarding time by 40%.<br>• Optimized a LLaMA 2 inference pipeline using dynamic request batching, prompt caching, and Redis semantic vector search, reducing median query latency by 35% and lowering model inference costs by 30%.<br>• Architected resilient Server-Sent Events (SSE) token-streaming pipeline with React streaming UI components, delivering zero client-side UI freezing.<br>• Engineered drag-and-drop workflow canvases with real-time graph validation for complex multi-step data pipelines."
    },
    {
      company: "Algoworks",
      role: "Software Engineer",
      duration: "December 2021 – August 2023",
      location: "Remote",
      image: "img/algoworks.jpeg",
      techStack: ["Node.js", "React", "PostgreSQL", "Hyperledger Fabric", "REST APIs"],
      keyProject: {
        name: "Enterprise Distributed Inventory Tracking & Audit Platform",
        link: "#work-container"
      },
      metrics: [
        "30% tracking accuracy improvement",
        "25% cut in reconciliation time",
        "45% faster high-throughput DB reads",
        "500+ active enterprise operators"
      ],
      description: "• Engineered enterprise distributed inventory tracking platform utilizing Hyperledger Fabric chaincode, Node.js middleware, and responsive React interfaces, improving tracking accuracy by 30% and cutting reconciliation time by 25%.<br>• Built RESTful middleware connecting distributed ledger audit trails with legacy ERP systems, supporting over 500 active enterprise operators.<br>• Optimized PostgreSQL database queries, implementing composite indexing, partition pruning, and connection pooling that accelerated high-throughput inventory reads by 45%.<br>• Conducted application security audits adhering to OWASP standards, identifying and remediating 3 critical vulnerabilities prior to enterprise sign-off."
    },
    {
      company: "Knoldus Inc.",
      role: "Software Consultant",
      duration: "April 2021 – December 2021",
      location: "Remote",
      image: "img/knoldus.png",
      techStack: ["Java", "Spring Web MVC", "Apache Kafka", "RabbitMQ", "Microservices"],
      keyProject: {
        name: "Mission-Critical Pub/Sub Messaging Abstraction & Monitoring",
        link: "#work-container"
      },
      metrics: [
        "1M+ daily transactions",
        "99.9% uptime reliability",
        "8 integrated microservices",
        "40% reduction in MTTR"
      ],
      description: "• Developed mission-critical RESTful microservices and admin user interfaces in Java, Spring Web MVC, and Node.js, supporting 1,000,000+ daily transactions at 99.9% uptime reliability.<br>• Implemented event-driven pub/sub messaging abstraction layer integrating Apache Kafka and RabbitMQ with automatic retry semantics and dead-letter queues across 8 distinct microservices.<br>• Built automated service health monitoring daemon and alerting system, reducing operational Mean Time to Resolution (MTTR) by 40%."
    }
  ],

  // 7. Verified Certificates
  certificates: [
    { title: "JP morgan", sub: "Software Engineering", image: "img/c1.png" },
    { title: "Web Development", sub: "Full Stack Development", image: "img/c2.png" },
    { title: "Goldman Sachs", sub: "Engineering Track", image: "img/c4.png" },
    { title: "Sunrise Technologies", sub: "Java Developer", image: "img/c5.jpg" },
    { title: "MCN Professionals", sub: "Android & Web Systems", image: "img/c6.jpg" },
    { title: "Developer Works", sub: "Distributed Systems & Blockchain", image: "img/c8.PNG" },
    { title: "Lightbend", sub: "Reactive Microservices Architecture", image: "img/c9.png" }
  ],

  // 8. Education (Strictly B.Tech in Computer Science only)
  education: [
    {
      degree: "B.Tech in Computer Science",
      institute: "SCRIET, Chaudhary Charan Singh University, Meerut",
      duration: "2016 – 2020",
      score: "Graduated June 2020"
    }
  ],

  // 9. Contact Information
  contact: {
    address: "Meerut, Uttar Pradesh, India",
    email: "mail.sakshimalik@gmail.com",
    phone: "+91-7017088496"
  }
};

// Freeze constants object to ensure runtime integrity
Object.freeze(PORTFOLIO_CONSTANTS);
