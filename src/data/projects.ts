export interface Project {
  id: string;
  title: string;
  categoryTag: string;
  category: 'AI / GenAI' | 'Web App';
  oneLiner: string;
  role: string;
  stack: string[];
  problemSolved: string;
  features: string[];
  image: string;
  liveUrl: string;
  repoUrl: string;
  featured: boolean;
  accentColor: string;
  details: {
    overview: string;
    architecture: string;
    impact: string;
  };
}

export const projectsData: Project[] = [
  {
    id: "echoverse-ai",
    title: "EchoVerse AI – Alternate Reality Engine",
    categoryTag: "AI / GENAI",
    category: "AI / GenAI",
    oneLiner: "Every choice creates an echo. An interactive generative platform for reflective dialogue with an alternate version of yourself.",
    role: "Lead Full-Stack & Generative AI Architect",
    stack: ["Next.js 14", "React 18", "TypeScript", "Python", "FastAPI", "PostgreSQL", "Tailwind CSS", "Framer Motion"],
    problemSolved: "Traditional storytelling and speculative worldbuilding are static, while generic chatbots lack introspective depth. EchoVerse AI provides an interactive reflective platform where users simulate branching alternate life paths, conversing in real-time with an alternate self conditioned on counterfactual life choices.",
    features: [
      "Parallel Self Simulation: Adaptive cognitive persona modeling enabling deep, introspective 'what if' dialogue",
      "Streaming Response Architecture: Ultra-low latency token streaming powered by FastAPI and modern async event conduits",
      "Anonymous Session Lifecycle: Instant UUID-based ephemeral sessions with one-tap instant data erasure",
      "Reflective Echo Synthesis: Dynamic extraction and generation of personalized takeaway 'Echoes' from the conversation",
      "Immersive Cyber-Minimalist UI: Fluid transitions built with Next.js 14 App Router, Tailwind CSS, and Framer Motion"
    ],
    image: "/images/echoverse-ai.jpg",
    liveUrl: "https://echoverse-ai.vercel.app",
    repoUrl: "https://github.com/Aztrix-MBM/echoverse-ai",
    featured: true,
    accentColor: "var(--color-purple)",
    details: {
      overview: "EchoVerse AI pushes the boundaries of human-AI reflective interaction. Rather than acting as a standard assistant, it models a counterfactual alternate self based on a user's pivotal life choice, fostering meaningful self-reflection and decision exploration.",
      architecture: "Decoupled full-stack system featuring a Next.js 14 / TypeScript / Framer Motion client on Vercel streaming real-time tokens from a high-performance Python FastAPI backend, backed by PostgreSQL persistence with strict ephemeral privacy guarantees.",
      impact: "Live production deployment at echoverse-ai.vercel.app with multi-turn streaming alternate persona simulations."
    }
  },
  {
    id: "ai-student-os",
    title: "Student OS – AI Academic Cockpit",
    categoryTag: "FULL-STACK AI",
    category: "Web App",
    oneLiner: "AI-powered academic cockpit featuring intelligent daily study planning, Ebbinghaus exam readiness modeling, and syllabus tracking.",
    role: "Lead Full-Stack Architect & Core Engine Developer",
    stack: ["React 18", "TypeScript", "Python 3.12", "FastAPI", "PostgreSQL", "Supabase", "SQLAlchemy", "Vercel", "Render"],
    problemSolved: "College students struggle with fragmented academic workflows across separate syllabus PDFs, exam schedules, and notes without an intelligent strategy. Student OS acts as an academic cockpit that dynamically calculates exam readiness and auto-schedules daily revision using algorithmic cognitive models.",
    features: [
      "AI Daily Study Planner: Algorithmic scheduling adapting to study budget, exam proximity, and syllabus difficulty using greedy priority heuristics",
      "Exam Readiness Engine: Mathematical readiness forecasting (Readiness %) utilizing the Ebbinghaus Spaced Repetition Forgetting Curve",
      "Syllabus AI & Topic Breakdown: Unit-level tracking with intuitive 1-tap mastery ratings (Strong / Okay / Weak)",
      "Dual-Layer Progress Synchronization: Sub-second state updates synchronized across Supabase PostgreSQL and client cache",
      "Soft Streak Habit Tracker: Continuous habit retention system equipped with a 1-day grace buffer to prevent momentum collapse",
      "Production-Grade Security & Performance: JWT session management, strict CORS protocols, and automated free-tier cold-start warmup resilience"
    ],
    image: "/images/student-os.jpg",
    liveUrl: "https://student-os-delta-plum.vercel.app",
    repoUrl: "https://github.com/Aztrix-MBM/student-os",
    featured: true,
    accentColor: "var(--color-yellow)",
    details: {
      overview: "Student OS is a production-deployed academic cockpit engineered for undergraduate engineering students. It bridges cognitive psychology (Ebbinghaus Spaced Repetition) and algorithmic optimization (Greedy Priority Scheduler) to maximize retention and eliminate exam cramming.",
      architecture: "Decoupled full-stack architecture featuring a React 18 / Vite / TypeScript Claymorphism frontend hosted on Vercel CI/CD, communicating via JWT-authenticated REST APIs with a high-performance Python 3.12 / FastAPI backend deployed on Render, backed by Supabase PostgreSQL with connection pooling.",
      impact: "Live production deployment serving active student users with real-time study scheduling and exam readiness analytics."
    }
  },
  {
    id: "local-rag-assistant",
    title: "Local-First Document RAG Assistant",
    categoryTag: "LOCAL RAG / AI",
    category: "AI / GenAI",
    oneLiner: "100% offline, privacy-first document Q&A assistant in .NET 8 & Ollama supporting PDF, DOCX, PPTX, MD, and TXT with exact citations.",
    role: "Creator & AI Systems Engineer",
    stack: ["C#", ".NET 8", "ASP.NET Core", "Ollama", "Llama 3.1", "SQLite", "PdfPig", "OpenXML"],
    problemSolved: "Cloud AI document tools expose sensitive academic notes, contracts, and reports to external servers, while Ctrl+F only finds literal keywords instead of meaning. LocalRagAssistant runs parsing, embeddings, cosine vector search, and LLM generation 100% locally on Windows with zero external network calls.",
    features: [
      "Zero-Cloud Privacy Architecture: All PDF/Office parsing, nomic-embed-text embeddings, SQLite storage, and Llama 3.1 inference run offline on localhost",
      "Multi-Format Document Ingestion: Parses .pdf (page-by-page via PdfPig), .pptx (slide-by-slide), .docx (heading sections via OpenXML), .md, and .txt with SHA-256 deduplication",
      "Grounded Citations & Anti-Hallucination: Replies with exact file name and page/slide numbers, refusing to guess when facts are absent from uploaded docs",
      "Bilingual English & Tamil Q&A: Supports querying documents in both English and Tamil with persistent SQLite chat history",
      "Packaged Windows Executable: Distributed as a self-contained v1.0.0 Windows x64 release with minimal vanilla HTML/JS Web UI"
    ],
    image: "/images/local-rag-assistant.png",
    liveUrl: "https://github.com/Aztrix-MBM/LocalRagAssistant/releases/tag/v1.0.0",
    repoUrl: "https://github.com/Aztrix-MBM/LocalRagAssistant",
    featured: true,
    accentColor: "var(--color-green)",
    details: {
      overview: "A completely offline Retrieval-Augmented Generation (RAG) desktop web application engineered with C# and ASP.NET Core (.NET 8). Designed for students, researchers, and professionals who want semantic Q&A over private files without cloud leakage.",
      architecture: "ASP.NET Core Minimal APIs orchestrating a sentence-aware chunker, local Ollama embedding & chat HTTP services, SQLite vector/history persistence via Microsoft.Data.Sqlite, and brute-force cosine similarity + keyword scoring.",
      impact: "Packaged and released as v1.0.0 Windows x64 standalone build with automated unit test suite (LocalRagAssistant.Tests)."
    }
  },
  {
    id: "hackathon-time-sync",
    title: "Hackathon Time-Sync",
    categoryTag: "REAL-TIME WEB",
    category: "Web App",
    oneLiner: "Real-time team coordination workspace featuring sub-second WebSocket Kanban sync, sweep-line availability overlap, and live IST countdown.",
    role: "Full-Stack & Real-Time Systems Developer",
    stack: ["React 19", "Vite", "FastAPI", "WebSockets", "PostgreSQL", "SQLAlchemy", "JWT Auth", "Render"],
    problemSolved: "Hackathon and college project teams waste 20–30 minutes across chaotic WhatsApp threads figuring out overlapping free times, task ownership, and remaining deadline hours. Hackathon Time-Sync unifies team availability, overlap computation, and live Kanban state in one workspace.",
    features: [
      "Sub-Second WebSocket Sync: Instant (<1s) team state updates across browsers via /ws/team/{team_id} with exponential backoff auto-reconnect",
      "Sweep-Line Overlap Engine: Backend interval-sweep algorithm highlighting exact IST windows when all teammates are free simultaneously",
      "Live Kanban Task Board: Real-time Todo / Doing / Done board with member assignment and one-click status transitions",
      "Team Invite & Live IST Timer: Short invite-code onboarding paired with a 1-second synchronized countdown to hackathon submission",
      "Full-Stack Production Auth: bcrypt password hashing, JWT authentication, SQLite dev / PostgreSQL prod via SQLAlchemy"
    ],
    image: "/images/hackathon-time-sync.png",
    liveUrl: "https://hackathon-time-sync-web.onrender.com",
    repoUrl: "https://github.com/Aztrix-MBM/hackathon-time-sync",
    featured: true,
    accentColor: "var(--color-pink)",
    details: {
      overview: "A real-time coordination hub purpose-built for 2–5 member hackathon and university project teams to compress coordination overhead from 30 minutes down to under 5 minutes.",
      architecture: "React 19 + Vite SPA communicating over HTTPS REST APIs and authenticated WebSockets with a FastAPI Uvicorn backend and SQLAlchemy ORM backed by PostgreSQL on Render.",
      impact: "Deployed live on Render (frontend static site + FastAPI WebSocket service + managed PostgreSQL) for active hackathon sprint coordination."
    }
  }
];
