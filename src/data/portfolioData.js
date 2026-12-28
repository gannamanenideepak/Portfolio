export const personalInfo = {
  name: "Deepak Desai Gannamaneni",
  shortName: "Deepak Desai",
  title: "AI, Machine Learning & Cloud Engineer",
  email: "gannamanenideepak@gmail.com",
  location: "Andhra Pradesh, India",
  roles: [
    "Machine Learning Roles",
    "AI Engineer",
    "Data Analytics",
    "Full-Stack Developer"
  ],
  heroIntro: "I build voice & multi-agent AI, ML systems, and AWS cloud apps. CS student at IIITDM Kurnool, solving problems daily and shipping clean software.",
  socials: {
    github: "https://github.com/gannamanenideepak",
    linkedin: "https://www.linkedin.com/in/deepak-desai-gannamaneni/",
    leetcode: "https://leetcode.com/u/gannamanenideepak2005/",
    codechef: "https://www.codechef.com/users/deepak_desai_g",
    codeforces: "https://codeforces.com/profile/gannamanenideepak",
    atcoder: "https://atcoder.jp/users/G_DeepakDesai",
    geeksforgeeks: "https://www.geeksforgeeks.org/profile/gannamanenideepak"
  }
};

export const researchProject = {
  title: "Semantic and Curvature-Aware Road Graph Extraction from Satellite Imagery",
  status: "Completed B.Tech Final Year Report · Paper in Preparation (Targeting CVPR / IEEE)",
  type: "B.Tech Final Year Research Project",
  role: "Team Lead (Team of 3)",
  guide: "Dr. K. Nagaraju",
  institution: "IIITDM Kurnool",
  period: "2025 – Nov 2026",
  techStack: ["Python", "PyTorch 2.x", "NetworkX", "SAM-Road++", "SegEarth-OV (CLIP)", "SimFeatUp", "Quadratic Bézier", "OpenStreetMap", "CUDA"],
  metric: "94.25% TOPO-Precision (+2.10%) · 87.85% TOPO-F1 (+1.97%) · +0.0350 APLS across 754 test tiles",
  highlights: [
    { label: "TOPO-Precision", value: "94.25%", delta: "+2.10%" },
    { label: "TOPO-Recall", value: "82.25%", delta: "+1.85%" },
    { label: "TOPO F1-Score", value: "87.85%", delta: "+1.97%" },
    { label: "APLS Routability", value: "0.2365", delta: "+0.0350" }
  ],
  bullets: [
    "Replaced straight-line chord sampling in SAM-Road++ with a learned quadratic Bézier curvature module, restoring connectivity on curved highways, mountain passes, and roundabouts.",
    "Coupled a training-free SegEarth-OV branch via 512×512 overlap-tiled inference (64 px border overlap) to preserve narrow 2–4 px roads without retraining CLIP.",
    "Designed bridge-aware semantic graph pruning: removed >86% of false-positive water corridors (523 river edges, up to +4.95% precision on canal-rich regions) with zero false deletions on bridges."
  ],
  description: "A unified dual-branch framework resolving geometric disconnections along curves and hydrological false positives in satellite road network extraction (2048×2048 px at 1.0 m/px GSD), evaluated across 754 In-Domain and unseen Out-of-Domain Global-Scale tiles.",
  hasRealScreenshot: true,
  thumbnail: "/assets/research/architecture-pipeline.webp",
  images: [
    "/assets/research/architecture-pipeline.webp",
    "/assets/research/bezier-road-graph.webp"
  ]
};

export const projectCategories = [
  "All",
  "AI / GenAI",
  "ML & Vision",
  "Cloud",
  "Full-Stack",
  "Data & BI"
];

// 10 Projects split across 2 auto-scrolling rows (5 per row)
// Only real screenshots are rendered. No fake/placeholder dark schematic mockups.
export const projectsData = [
  {
    id: "tradetick",
    title: "TradeTick",
    subtitle: "AI Trading Analyst & Paper Portfolio",
    category: "AI / GenAI",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/tradetick/thumbnail.webp",
    images: ["/assets/tradetick/thumbnail.webp"],
    liveUrl: "https://tradetick.onrender.com/",
    githubUrl: "https://github.com/gannamanenideepak/TradeTick",
    metric: "Live TwelveData + Finnhub + Alpaca paper trading with LangSmith eval",
    bullets: [
      "Built a single-user AI stock trading analyst & paper-trading platform with FastAPI, LangChain, Gemini 3.5 Flash Lite, LangSmith, React, TypeScript, WebGL2, and GSAP.",
      "Queries live market data (TwelveData), 7-day company news (Finnhub), and live paper accounts (Alpaca) at runtime with explicit RSI(14) & 50/200 SMA cutoffs, FIFO P&L analytics, and strategy backtesting."
    ],
    description: "TradeTick is a single-user AI stock trading analyst and paper-trading platform built with FastAPI, LangChain, Gemini 3.5 Flash Lite, LangSmith, and React / TypeScript / WebGL2 / GSAP. It queries live market data, 7-day company news, and your live Alpaca paper account at runtime, explains every BUY / SELL / HOLD decision with explicit RSI & SMA cutoffs, and includes a strategy backtester and LangSmith evaluation suite.",
    techStack: ["FastAPI", "LangChain", "Gemini 3.5 Flash Lite", "LangSmith", "React", "TypeScript", "WebGL2", "GSAP"]
  },
  {
    id: "craft-a-game",
    title: "Craft a Game",
    subtitle: "3-Agent AI Game Studio Compiled to WebAssembly",
    category: "AI / GenAI",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/craft-a-game/thumbnail.webp",
    images: ["/assets/craft-a-game/thumbnail.webp"],
    liveUrl: "https://aatagallu.onrender.com/",
    githubUrl: "https://github.com/gannamanenideepak/craft-a-game",
    metric: "3 CrewAI agents design, code, QA-test & compile Pygame to WebAssembly",
    bullets: [
      "Built a 3-agent CrewAI workshop (Designer -> Developer -> QA Tester) with live SSE progress, checkpoint resume, multi-key Gemini fallback, and 7 instant cached arcade/AI games.",
      "Compiles generated Pygame scripts via Pygbag into browser-playable WebAssembly links inside a Sandbox Pixel World UI with Day/Night cycle and 8-bit Web Audio."
    ],
    description: "Type a 2D game idea and three AI agents (Designer, Developer, QA Tester) design, code, QA-test, and compile it via Pygbag into a live playable WebAssembly browser link, backed by FastAPI, SSE streaming, Docker, and optional Upstash Redis.",
    techStack: ["CrewAI", "Gemini", "FastAPI", "Pygbag", "WebAssembly", "Docker", "Redis"]
  },
  {
    id: "almirah",
    title: "Almirah",
    subtitle: "Local-First Wardrobe & 7-Day Outfit Planner",
    category: "Full-Stack",
    featured: true,
    hasRealScreenshot: false,
    thumbnail: null,
    images: [],
    liveUrl: null,
    githubUrl: "https://github.com/gannamanenideepak/wardrobe",
    metric: "Zero-account browser IndexedDB cabinet with 7-day outfit planner",
    bullets: [
      "Designed a local-first wardrobe and 7-day outfit planner where clothes live in a warm walnut cabinet on screen.",
      "Stores everything in browser IndexedDB on-device with zero accounts, subscriptions, shopping links, or uploads."
    ],
    description: "Almirah is a local-first wardrobe and outfit planner. Your clothes live in a warm walnut cabinet on screen — knits folded on shelves, trousers on clip hangers, shoes on a rack — giving you a seven-day plan you can swap, shuffle, mark worn, and dress from in the morning.",
    techStack: ["IndexedDB", "Local-First", "JavaScript", "CSS3", "HTML5"]
  },
  // --- ROW 1 (6 Projects scrolling left) ---
  {
    id: "tri-voice-agents",
    title: "Tri-Voice Agents",
    subtitle: "Multi-Agent Real-Time Voice Platform",
    category: "AI / GenAI",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/tri-voice-agents/thumbnail.webp",
    images: [
      "/assets/tri-voice-agents/thumbnail.webp",
      "/assets/tri-voice-agents/session-screen.webp",
      "/assets/tri-voice-agents/Language Coach.webp"
    ],
    liveUrl: "https://tri-voice-agents.onrender.com/",
    githubUrl: "https://github.com/gannamanenideepak/tri-voice-agents",
    metric: "Sub-second voice response across 17 career tracks & 7 languages",
    bullets: [
      "Engineered 3 LangGraph ReAct voice agents into one system: Interview Assistant, Bedtime Storyteller, and Language Coach.",
      "Streamed AssemblyAI STT, Gemini reasoning, and Murf Falcon TTS into a real-time conversation loop containerized with Docker on Render."
    ],
    description: "Tri-Voice Agents is a multi-agent conversational AI platform featuring three specialized persona engines: an adaptive technical Interview Assistant evaluating 17 engineering tracks with automated scorecards, a Bedtime Storyteller generating narrative arcs, and a multi-lingual Language Coach supporting 7 languages. The architecture pipelines real-time speech-to-text, low-latency LLM streaming, and high-fidelity text-to-speech synthesis into a single sub-second latency loop.",
    techStack: ["Python", "Flask", "LangChain", "LangGraph", "Gemini", "AssemblyAI", "Murf Falcon", "Docker", "Render"]
  },
  {
    id: "cloudvote",
    title: "CloudVote",
    subtitle: "AWS Serverless High-Concurrency Voting Platform",
    category: "Cloud",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/cloudvote/thumbnail.webp",
    images: ["/assets/cloudvote/thumbnail.webp"],
    liveUrl: "http://cloudvote-frontend-dev-1787750073721.s3-website-us-east-1.amazonaws.com/",
    githubUrl: null,
    metric: "100% race-condition free under concurrent write stress testing",
    bullets: [
      "Resolved a critical vote race condition using atomic DynamoDB conditional writes (verified: 1 success, 4 handled conflicts on 5 simultaneous votes).",
      "Built Cognito auth with RBAC, least-privilege IAM roles per Lambda, CloudWatch logging, and full CloudFormation IaC deployment."
    ],
    description: "CloudVote is an enterprise-grade election and polling system designed for zero-trust cloud concurrency. By replacing traditional check-then-write anti-patterns with atomic DynamoDB conditional expressions, it guarantees that concurrent submissions cannot cause over-voting or ballot distortion. The entire infrastructure is defined as code (IaC) with decoupled Lambdas, Amazon Cognito role-based authentication, and static S3 web hosting.",
    techStack: ["AWS Lambda", "API Gateway", "DynamoDB", "Amazon Cognito", "Amazon S3", "AWS IAM", "CloudWatch", "CloudFormation"]
  },
  {
    id: "pathfinder",
    title: "Pathfinder – Tri-Agent AI Hub",
    subtitle: "Autonomous Tool-Calling Web Traversal Platform",
    category: "AI / GenAI",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/pathfinder/thumbnail.webp",
    images: ["/assets/pathfinder/thumbnail.webp"],
    liveUrl: "https://pathfinder-triagent.streamlit.app/",
    githubUrl: "https://github.com/gannamanenideepak/Pathfinder-Triagent",
    metric: "3 tool-calling autonomous agents with per-session stateful memory",
    bullets: [
      "Built 3 tool-calling autonomous agents with per-session memory: Job & Skill Search, Flight Planner, and YouTube Course Finder.",
      "Integrated live web search and real-time APIs (Tavily, SerpAPI, JSearch, YouTube Data) for fresh, verified answers."
    ],
    description: "Pathfinder is a multi-agent orchestration hub built with LangChain and LangGraph. It empowers users to trigger specialized autonomous agents that invoke external tools and APIs dynamically to gather real-time data, parse unstructured search outputs, and deliver verified summaries without hallucination.",
    techStack: ["Python", "LangChain", "LangGraph", "Gemini", "Streamlit", "Tavily", "SerpAPI", "JSearch", "YouTube Data API"]
  },
  {
    id: "power-bi-portfolio",
    title: "Data Analytics & BI Portfolio",
    subtitle: "8 Interactive Dashboards & Statistical Analytics",
    category: "Data & BI",
    featured: true,
    hasRealScreenshot: true,
    thumbnail: "/assets/power-bi/thumbnail.webp",
    images: ["/assets/power-bi/thumbnail.webp"],
    liveUrl: null,
    githubUrl: "https://github.com/gannamanenideepak/Powerbi-Reports",
    metric: "8 production dashboards with custom DAX measures & dynamic KPIs",
    bullets: [
      "Built 8 interactive Power BI dashboards across Blinkit sales, banking churn, HR analytics, movies, road accidents, and COVID-19.",
      "Engineered data modeling, star schemas, Power Query ETL pipelines, and Python statistical sports visualizations (2013–2026)."
    ],
    description: "A comprehensive business intelligence repository containing 8 end-to-end interactive reporting suites. Each dashboard features clean data modeling, star schemas, advanced DAX calculated columns and measures, dynamic slicers, drill-through interactions, and actionable KPI cards for decision-making.",
    techStack: ["Power BI", "Power Query", "DAX", "Data Modeling", "Python", "Pandas", "Matplotlib", "Microsoft Excel", "Tableau"]
  },
  {
    id: "hospital-management",
    title: "Hospital Management System",
    subtitle: "Full-Stack Role-Based Healthcare Portal",
    category: "Full-Stack",
    featured: false,
    hasRealScreenshot: true,
    thumbnail: "/assets/hospital-management/thumbnail.webp",
    images: ["/assets/hospital-management/thumbnail.webp"],
    liveUrl: "https://hospital-management-mtjf.vercel.app/",
    githubUrl: null,
    metric: "Multi-role RBAC covering patient records, scheduling & pharmacy billing",
    bullets: [
      "Built a secure multi-role healthcare portal supporting patient records, doctor scheduling, and pharmacy billing.",
      "Implemented JWT authentication, role-based access control, and payment workflows on a normalized PostgreSQL database."
    ],
    description: "A comprehensive full-stack healthcare web application with customized views and permissions for Patients, Doctors, and Hospital Administrators. Includes medical record management, calendar scheduling for consultations, prescription tracking, and payment processing.",
    techStack: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Supabase", "REST APIs", "Tailwind CSS"]
  },

  // --- ROW 2 (5 Projects scrolling right) ---
  {
    id: "social-distancing-detector",
    title: "Social Distancing Detector",
    subtitle: "Real-Time Computer Vision & Spatial Analytics",
    category: "ML & Vision",
    featured: false,
    hasRealScreenshot: true,
    thumbnail: "/assets/social-distancing/thumbnail.webp",
    images: ["/assets/social-distancing/thumbnail.webp"],
    liveUrl: null,
    githubUrl: "https://github.com/gannamanenideepak/Social_Distancing_Detector",
    metric: "Real-time video inference with bird's-eye perspective transformation",
    bullets: [
      "Detected persons in video streams with YOLOv8 and mapped coordinates to 2D bird's-eye ground plane.",
      "Computed pairwise Euclidean distance thresholds to flag proximity violations and log metrics for spatial density analysis."
    ],
    description: "Computer vision application employing YOLOv8 object detection in conjunction with perspective transformation to monitor interpersonal distance in public video footage. Automatically flags violations in real time with bounding box visual indicators and logs analytics.",
    techStack: ["Python", "YOLOv8", "OpenCV", "NumPy", "Perspective Transform"]
  },
  {
    id: "cricket-score-predictor",
    title: "Crease Master",
    subtitle: "Ball-by-Ball T20 & IPL Score Predictor (LSTM + RF)",
    category: "ML & Vision",
    featured: false,
    hasRealScreenshot: true,
    thumbnail: "/assets/cricket-predictor/thumbnail.webp",
    images: ["/assets/cricket-predictor/thumbnail.webp"],
    liveUrl: "https://srh-uppal.vercel.app/",
    githubUrl: "https://github.com/gannamanenideepak/Cricket_score_predictor",
    metric: "67.18% R² (Sequence LSTM) · 12.29 MAE across 157 unseen test matches",
    bullets: [
      "Trained on 781 IPL + T20I matches (95,981 ball-by-ball deliveries) with strict match-level GroupShuffleSplit (624 train / 157 unseen test matches, overs >= 5.0) and zero-leakage stadium over-by-over run rates.",
      "Benchmarked Sequence LSTM (67.18% R², 16.04 RMSE, 12.29 MAE), Random Forest (66.12% R², 15.63 RMSE, 11.64 MAE), and Linear Regression (65.70% R²)."
    ],
    description: "Crease Master predicts first-innings T20 & IPL cricket scores from ball-by-ball match dynamics across 781 matches (95,981 deliveries), comparing a 20-ball Sequence LSTM with Stadium Run Rates (67.18% R²) against Random Forest and Linear Regression on 14,445 unseen test rows.",
    techStack: ["Python", "Sequence LSTM", "Random Forest", "Scikit-learn", "Pandas", "Vercel"]
  },
  {
    id: "gym-management-dbms",
    title: "Gym Management Database System",
    subtitle: "Relational Schema Design & Analytics Backend",
    category: "Full-Stack",
    featured: false,
    hasRealScreenshot: true,
    thumbnail: "/assets/gym-management/thumbnail.webp",
    images: ["/assets/gym-management/thumbnail.webp"],
    liveUrl: null,
    githubUrl: null,
    metric: "3NF normalized schema with analytical reporting queries",
    bullets: [
      "Designed a normalized relational schema managing memberships, trainer assignments, and subscription plans.",
      "Constructed health-log tracking queries and integrated them into a Node.js REST API backend."
    ],
    description: "Comprehensive relational database management project adhering to Third Normal Form (3NF). Implements constraints, foreign key cascades, complex analytical joins for member attendance trends, trainer utilization, and subscription billing cycles.",
    techStack: ["PostgreSQL", "ER Modeling", "Node.js", "Express.js", "SQL"]
  },
  {
    id: "srh-ipl-analytics",
    title: "SRH Sports Analytics Suite",
    subtitle: "Historical IPL Performance & Match Data Analysis",
    category: "Data & BI",
    featured: false,
    hasRealScreenshot: true,
    thumbnail: "/assets/srh-analytics/thumbnail.webp",
    images: ["/assets/srh-analytics/thumbnail.webp"],
    liveUrl: null,
    githubUrl: "https://github.com/gannamanenideepak",
    metric: "Statistical analysis across 14 seasons (2013–2026) with predictive run-rate models",
    bullets: [
      "Analyzed 14 seasons of historical IPL match datasets evaluating phase-wise strike rates, wicket economy, and player impacts.",
      "Built interactive Python visualizations and statistical dashboards modeling venue-specific pitch behaviors."
    ],
    description: "Comprehensive sports analytics suite breaking down match dynamics for Sunrisers Hyderabad (SRH) from 2013 through 2026. Utilizes granular ball-by-ball datasets to evaluate powerplay conversion, death-overs acceleration, bowler economy, and match-winning probabilities.",
    techStack: ["Python", "Pandas", "Matplotlib", "Seaborn", "NumPy", "Statistical Modeling"]
  }
];

export const skillsData = [
  {
    category: "GenAI & Voice Agents",
    tagline: "LLMs, Agentic Workflows & Real-Time Speech",
    skills: [
      "LLMs (GPT-4, Gemini)",
      "LangChain",
      "LangGraph",
      "RAG (Retrieval-Augmented Generation)",
      "AI Agents",
      "Voice Agents",
      "Fine-Tuning",
      "Tool Use & Function Calling",
      "Prompt Engineering",
      "Model Context Protocol (MCP)",
      "AssemblyAI (STT)",
      "Murf Falcon (TTS)",
      "Real-time Voice Streaming"
    ]
  },
  {
    category: "ML, DL, Data Science & Analytics",
    tagline: "Computer Vision, Modeling & Business Intelligence",
    skills: [
      "PyTorch",
      "Deep Learning",
      "Scikit-learn",
      "YOLOv8",
      "OpenCV",
      "SAM ViT-H",
      "SegEarth-OV",
      "CLIP",
      "Random Forest & Regression",
      "Model Evaluation (APLS, TOPO F1, R²)",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis (EDA)",
      "Power BI",
      "Power Query (ETL)",
      "DAX",
      "Data Modeling (Star Schema)",
      "Tableau",
      "Microsoft Excel (Pivot & Analytics)"
    ]
  },
  {
    category: "Development",
    tagline: "Full-Stack Engineering, Databases & Containers",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "C / C++",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Flask",
      "HTML5 & CSS",
      "Tailwind CSS",
      "RESTful APIs",
      "PostgreSQL",
      "Supabase",
      "SQL",
      "AWS",
      "Docker",
      "Git & GitHub"
    ]
  }
];

export const linkedInStreaks = [
  {
    game: "Queens",
    image: "/assets/streaks/queens-streak.webp",
    streak: "662 Days",
    time: "0:18",
    subtitle: "Queens #933 · Top Performance"
  },
  {
    game: "Mini Sudoku",
    image: "/assets/streaks/sudoku-streak.webp",
    streak: "465 Days",
    time: "0:24",
    subtitle: "Mini Sudoku #465 · Speed Clear"
  },
  {
    game: "Patches",
    image: "/assets/streaks/patches-streak.webp",
    streak: "244 Days",
    time: "0:09",
    subtitle: "Patches #247 · Sub-10s Solve"
  },
  {
    game: "Zip",
    image: "/assets/streaks/zip-streak.webp",
    streak: "611 Days",
    time: "0:20",
    subtitle: "Zip #612 · Route Optimization"
  },
  {
    game: "Wend",
    image: "/assets/streaks/wend-streak.webp",
    streak: "164 Days",
    time: "1:09",
    subtitle: "Wend #164 · Daily Word Chain"
  }
];

// Clean education entries without research bullet points
export const educationData = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "Indian Institute of Information Technology Design and Manufacturing, Kurnool",
    period: "2023 – 2027",
    score: "CGPA: 7.52 / 10"
  },
  {
    degree: "Senior Secondary (Class XII) – MPC",
    institution: "Narayana Junior College (Shivani Bhavan), Vijayawada",
    period: "2021 – 2023",
    score: "95.7% (APBIE Board)",
    highlights: [
      "Secured 97.03 Percentile in JEE Mains 2023 (All India Rank 33,799)."
    ]
  },
  {
    degree: "Secondary Education (Class X)",
    institution: "Viswabharathi High School, Gudivada",
    period: "Graduated 2020",
    score: "10.0 GPA (SSC Board)"
  }
];

export const certificationsData = [
  {
    title: "NxtWave CCBP 4.0 Academy",
    period: "2023 – 2026 (Ongoing)",
    description: "Industry-focused specialization program covering Full-Stack Development (MERN), Machine Learning, Cloud architectures, and GenAI application engineering.",
    modules: [
      "Building LLM Applications, RAG & AI Agents (LangChain, LangGraph, MCP, Multi-Agent Systems)",
      "Full-Stack Web Development (MERN: React, Node.js, Express, PostgreSQL/MongoDB)",
      "Data Analytics (Power BI, Power Query, DAX, Excel)",
      "Machine Learning Foundations (Scikit-learn, NumPy, Pandas, Matplotlib)",
      "Data Structures & Algorithms"
    ]
  }
];
