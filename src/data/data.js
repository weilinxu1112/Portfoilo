import { v4 as uuidv4 } from "uuid";

export const heroData = {
  greeting: "Hello, I'm",
  name: "Wang Wang Zhang",
  role: "Senior AI Engineer | Generative AI | LLM Systems",
  tagline:
    "Designing production-grade generative AI systems and full-stack platforms",
  location: "Seattle, Washington, USA",
  affiliation: "Founding Engineer at Adept AI",
  cvUrl: "/Wang_Wang_Zhang_Resume.pdf",
};

export const heroStats = [
  { label: "Years Experience", value: "7+" },
  { label: "AI Systems Shipped", value: "20+" },
  { label: "RAG Pipelines Built", value: "10+" },
  { label: "Companies", value: "4" },
];

export const aboutData = {
  badge: "About Me",
  heading: "Generative AI at Scale",
  subheading:
    "Senior AI Engineer specializing in LLM systems, agentic workflows, and full-stack AI products",
  intro: {
    bold: "Senior AI Engineer and Full-Stack Product Builder",
    rest:
      " with 7+ years of experience designing and deploying production-grade generative AI systems, LLM applications, and scalable cloud-native platforms.",
  },
  paragraphs: [
    "Specialized in building end-to-end AI products including agentic systems, retrieval-augmented generation (RAG) pipelines, and intelligent automation workflows that connect advanced machine learning capabilities with real-world user impact. Proven track record of delivering high-impact AI solutions—improving system performance, enabling intelligent decision-making, and accelerating product innovation through scalable architectures, optimized inference systems, and user-focused design.",
  ],
  expertiseHeading: "Technical Expertise",
  expertiseSubheading: "Technologies and tools I work with to build solutions.",
  achievementsHeading: "Key Achievements",
};

export const achievements = [
  {
    id: uuidv4(),
    title: "LLM systems with up to 40% workload reduction",
    year: "Production",
  },
  {
    id: uuidv4(),
    title: "RAG-based knowledge systems for semantic search",
    year: "Scale",
  },
  {
    id: uuidv4(),
    title: "Event-driven architectures cutting latency by 40%",
    year: "Real-time",
  },
];

export const education = [
  {
    id: uuidv4(),
    degree: "Master of Science — Computer Science",
    school: "",
    location: "",
    dates: "",
  },
  {
    id: uuidv4(),
    degree: "Bachelor of Science — Computer Science",
    school: "",
    location: "",
    dates: "",
  },
];

export const techStacks = [
  {
    id: uuidv4(),
    category: "Generative AI / LLM",
    icon: "globe",
    skills: [
      { name: "Large Language Models", years: 5, primary: true },
      { name: "RAG Pipelines", years: 4, primary: true },
      { name: "Embeddings", years: 4, primary: true },
      { name: "Vector Databases", years: 3, primary: true },
      { name: "Prompt Engineering", years: 4, primary: true },
      { name: "AI Agents", years: 3, primary: true },
      { name: "Multi-Agent Systems", years: 2, primary: false },
      { name: "Inference Optimization", years: 3, primary: false },
      { name: "Model Evaluation", years: 4, primary: false },
      { name: "AI Observability", years: 3, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Languages",
    icon: "code",
    skills: [
      { name: "Python", years: 7, primary: true },
      { name: "TypeScript", years: 5, primary: true },
      { name: "JavaScript", years: 7, primary: true },
      { name: "Go", years: 3, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Frontend",
    icon: "code",
    skills: [
      { name: "React", years: 6, primary: true },
      { name: "Next.js", years: 4, primary: true },
      { name: "Angular", years: 2, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Backend",
    icon: "chip",
    skills: [
      { name: "FastAPI", years: 4, primary: true },
      { name: "Django", years: 4, primary: true },
      { name: "Flask", years: 3, primary: true },
      { name: "Node.js", years: 5, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Distributed Systems",
    icon: "globe",
    skills: [
      { name: "Kafka", years: 4, primary: true },
      { name: "RabbitMQ", years: 3, primary: true },
      { name: "Event-driven", years: 4, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Database",
    icon: "database",
    skills: [
      { name: "PostgreSQL", years: 6, primary: true },
      { name: "MongoDB", years: 4, primary: true },
      { name: "Vector Databases", years: 3, primary: false },
    ],
  },
  {
    id: uuidv4(),
    category: "Cloud / DevOps",
    icon: "cloud",
    skills: [
      { name: "AWS", years: 5, primary: true },
      { name: "GCP", years: 3, primary: true },
      { name: "Docker", years: 6, primary: true },
      { name: "Kubernetes", years: 4, primary: true },
      { name: "CI/CD Pipelines", years: 5, primary: false },
      { name: "Model Serving", years: 4, primary: false },
      { name: "Monitoring", years: 4, primary: false },
    ],
  },
];

export const experiences = [
  {
    id: uuidv4(),
    title: "Founding Engineer",
    company: "Adept AI",
    location: "Seattle, USA",
    dates: "2024 – Present",
    status: "Current",
    tag: "founding engineer",
    description:
      "Architecting and deploying a production-scale generative AI platform supporting LLM applications, autonomous agents, and tool-calling workflows for real-world automation.",
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "LLMs",
      "RAG",
      "Vector Databases",
      "AWS",
    ],
    achievements: [
      "Architected and deployed a production-scale generative AI platform supporting LLM applications, autonomous agents, and tool-calling workflows for real-world automation",
      "Built end-to-end RAG pipelines, embedding systems, and vector database integrations powering semantic search and contextual retrieval",
      "Developed scalable LLM infrastructure including prompt orchestration, inference APIs, evaluation pipelines, and hallucination mitigation systems",
      "Designed agent-based AI systems with memory and multi-step reasoning, enabling intelligent workflow automation",
      "Led full-stack development of AI copilots and automation tools using Python (FastAPI), React, and cloud-native services",
    ],
  },
  {
    id: uuidv4(),
    title: "Senior Software Engineer",
    company: "Google",
    location: "Remote, USA",
    dates: "2022 – 2024",
    tag: "full time",
    description:
      "Built and optimized AI infrastructure and model-serving systems supporting large-scale ML workloads and low-latency inference APIs.",
    technologies: [
      "Python",
      "Go",
      "ML Infrastructure",
      "MLOps",
      "Event-driven",
      "GCP",
    ],
    achievements: [
      "Built and optimized AI infrastructure and model-serving systems supporting large-scale machine learning workloads and low-latency inference APIs",
      "Developed NLP pipelines and intelligent data processing systems, enabling scalable semantic understanding and real-time AI features",
      "Contributed to MLOps workflows, improving deployment automation, observability, and performance of production AI services",
      "Designed event-driven architectures for inference telemetry and distributed processing at scale",
    ],
  },
  {
    id: uuidv4(),
    title: "Senior Software Engineer",
    company: "Weights & Biases",
    location: "Remote, USA",
    dates: "2020 – 2022",
    tag: "full time",
    description:
      "Engineered ML observability platforms including experiment tracking, model monitoring, and evaluation systems for AI developer tooling.",
    technologies: [
      "Python",
      "TypeScript",
      "ML Observability",
      "Telemetry",
      "PostgreSQL",
      "Kafka",
    ],
    achievements: [
      "Engineered machine learning observability platforms including experiment tracking, model monitoring, and evaluation systems",
      "Built backend systems for AI developer tooling, enabling performance tracking, drift detection, and ML lifecycle management",
      "Designed scalable data ingestion and telemetry systems supporting high-volume model analytics",
      "Improved developer productivity by streamlining model experimentation and debugging workflows",
    ],
  },
  {
    id: uuidv4(),
    title: "Software Engineer",
    company: "EY",
    location: "USA",
    dates: "2018 – 2020",
    tag: "full time",
    description:
      "Delivered enterprise AI solutions including NLP systems, recommendation engines, predictive models, and automation platforms.",
    technologies: [
      "Python",
      "NLP",
      "Recommender Systems",
      "Microservices",
      "Data Pipelines",
    ],
    achievements: [
      "Delivered enterprise AI solutions including NLP systems, recommendation engines, predictive models, and automation platforms",
      "Built scalable data pipelines and microservices, integrating machine learning into business applications",
      "Developed AI-driven systems that improved decision-making, operational efficiency, and process automation",
    ],
  },
];

export const projectCategories = [
  "All",
  "AI/ML Application",
  "LLM Infrastructure",
  "Full-Stack Development",
];

export const showCases = [
  {
    id: uuidv4(),
    title: "Generative AI Platform",
    category: "LLM Infrastructure",
    desc:
      "Production-scale platform supporting LLM applications, autonomous agents, and tool-calling workflows. Includes prompt orchestration, inference APIs, and hallucination mitigation.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "Vector DB",
      "AWS",
      "Kubernetes",
      "OpenAI API",
    ],
    date: "2024",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "End-to-End RAG Pipeline",
    category: "AI/ML Application",
    desc:
      "RAG system with embedding pipelines and vector database integrations powering semantic search and contextual retrieval over enterprise knowledge.",
    tech: [
      "Python",
      "LangChain",
      "Pinecone",
      "OpenAI Embeddings",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    date: "2024",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "Agentic AI Copilot Suite",
    category: "Full-Stack Development",
    desc:
      "Full-stack AI copilots with multi-step reasoning, tool calling, and memory. Built end-to-end with FastAPI backend and React frontend.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "LLM Agents",
      "Redis",
      "AWS",
    ],
    date: "2024",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "Model Serving & MLOps Platform",
    category: "LLM Infrastructure",
    desc:
      "Low-latency inference platform supporting large-scale ML workloads. Deployment automation, observability, and event-driven telemetry built in.",
    tech: ["Python", "Go", "Kubernetes", "Kafka", "GCP", "Prometheus"],
    date: "2023",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "NLP Pipeline at Scale",
    category: "AI/ML Application",
    desc:
      "Streaming NLP pipelines for real-time semantic understanding, powering AI features used by millions of requests per day.",
    tech: [
      "Python",
      "Transformers",
      "Kafka",
      "Distributed Systems",
      "GCP",
    ],
    date: "2023",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "ML Observability Suite",
    category: "Full-Stack Development",
    desc:
      "Experiment tracking, model monitoring, and drift detection for ML developer tooling. High-volume telemetry and analytics dashboards.",
    tech: [
      "Python",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Kafka",
      "Docker",
    ],
    date: "2022",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "Multi-Agent Workflow Engine",
    category: "AI/ML Application",
    desc:
      "Agent-based system with memory and multi-step reasoning, orchestrating intelligent workflows across heterogeneous tools and APIs.",
    tech: [
      "Python",
      "LLM Agents",
      "Redis",
      "FastAPI",
      "OpenAI API",
      "PostgreSQL",
    ],
    date: "2024",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    title: "Enterprise NLP & Recommender",
    category: "AI/ML Application",
    desc:
      "NLP and recommendation systems integrated into business applications, improving decision-making and process automation for enterprise clients.",
    tech: [
      "Python",
      "NLP",
      "Recommender Systems",
      "Microservices",
      "AWS",
    ],
    date: "2019",
    url: "https://github.com/",
  },
];

export const contactInfo = {
  email: "zwangwang@gmail.com",
  phone: "1 (800) 937-8997",
  location: "Seattle, Washington, USA",
};

export const socialIcons = [
  {
    id: uuidv4(),
    image: "/contact/github.svg",
    alt: "Github Icon",
    text: "GitHub",
    handle: "zwangwang",
    url: "https://github.com/",
  },
  {
    id: uuidv4(),
    image: "/contact/linkedin_icon.svg",
    alt: "linkedin Icon",
    text: "LinkedIn",
    handle: "wang-wang-zhang",
    url: "https://linkedin.com/",
  },
];
