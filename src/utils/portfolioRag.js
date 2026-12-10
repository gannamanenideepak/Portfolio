import {
  personalInfo,
  researchProject,
  projectsData,
  skillsData,
  linkedInStreaks,
  educationData,
  certificationsData
} from '../data/portfolioData.js'

// Stop words to ignore during BM25/TF-IDF scoring
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could',
  'should', 'may', 'might', 'can', 'of', 'in', 'on', 'at', 'to', 'for',
  'with', 'by', 'from', 'about', 'as', 'into', 'like', 'through', 'after',
  'over', 'between', 'out', 'against', 'during', 'without', 'before',
  'under', 'around', 'among', 'and', 'or', 'but', 'if', 'because', 'until',
  'while', 'what', 'which', 'who', 'whom', 'this', 'that', 'these', 'those',
  'am', 'i', 'me', 'my', 'you', 'your', 'he', 'him', 'his', 'she', 'her',
  'it', 'its', 'we', 'they', 'them', 'their', 'tell', 'show', 'give', 'know',
  'deepak', 'desai', 'gannamaneni'
])

// Domain synonym expansion for better semantic recall
const SYNONYMS = {
  fyp: ['research', 'final', 'year', 'satellite', 'road', 'bezier', 'sam', 'cvpr'],
  thesis: ['research', 'final', 'year', 'satellite', 'road', 'bezier'],
  paper: ['research', 'publication', 'cvpr', 'ieee', 'satellite', 'road'],
  publication: ['research', 'paper', 'cvpr', 'ieee', 'satellite', 'road'],
  dsa: ['leetcode', 'codeforces', 'codechef', 'atcoder', 'geeksforgeeks', 'gfg', 'competitive', 'programming', '727'],
  cp: ['competitive', 'programming', 'codeforces', 'codechef', 'atcoder', 'leetcode', 'dsa'],
  coding: ['dsa', 'leetcode', 'codeforces', 'codechef', 'github', 'programming'],
  college: ['iiitdm', 'kurnool', 'btech', 'education', 'cgpa', 'degree'],
  university: ['iiitdm', 'kurnool', 'btech', 'education', 'cgpa'],
  cgpa: ['education', 'iiitdm', '7.47', 'score', 'gpa', 'jee'],
  jee: ['education', '97.03', 'narayana', 'mpc'],
  hire: ['contact', 'email', 'internship', 'internships', 'freelance', 'fulltime', 'role', 'roles'],
  job: ['contact', 'email', 'internship', 'internships', 'fulltime', 'roles'],
  internship: ['contact', 'email', 'internships', 'roles', 'freelance'],
  contact: ['email', 'linkedin', 'github', 'gannamanenideepak@gmail.com'],
  voice: ['trivoice', 'tri', 'assemblyai', 'murf', 'langgraph', 'agents'],
  aws: ['cloudvote', 'lambda', 'dynamodb', 'cognito', 's3', 'cloudformation', 'cloud'],
  cloud: ['aws', 'cloudvote', 'lambda', 'dynamodb', 'docker'],
  bi: ['power', 'dax', 'tableau', 'analytics', 'dashboard', 'dashboards'],
  ml: ['machine', 'learning', 'pytorch', 'yolov8', 'opencv', 'random', 'forest', 'cricket', 'distancing'],
  genai: ['llm', 'langchain', 'langgraph', 'rag', 'agents', 'gemini', 'pathfinder', 'trivoice']
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#]+/g, ' ')
    .split(/\s+/)
    .map((t) => t.replace(/^[.#]+|[.#]+$/g, ''))
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t))
}

function expandQueryTokens(tokens) {
  const expanded = new Set(tokens)
  for (const t of tokens) {
    if (SYNONYMS[t]) {
      for (const syn of SYNONYMS[t]) {
        expanded.add(syn)
      }
    }
  }
  return Array.from(expanded)
}

// Build structured RAG knowledge base chunks from verified portfolio data
function buildKnowledgeBase() {
  const chunks = []

  // 1. Profile, Roles & Contact
  chunks.push({
    id: 'profile-contact',
    source: 'Profile & Contact',
    section: '#contact',
    title: `${personalInfo.name} — ${personalInfo.title}`,
    tags: ['profile', 'roles', 'contact', 'email', 'linkedin', 'github', 'internship', 'hire', 'location'],
    summary: `${personalInfo.name} is a B.Tech CSE student at IIITDM Kurnool (2023–2027), based in ${personalInfo.location}. He is open to ${personalInfo.roles.join(', ')} (Internships, Freelance projects, and Full-time roles).`,
    details: [
      `Email: ${personalInfo.email}`,
      `Target Roles: ${personalInfo.roles.join(' · ')}`,
      `Profiles: GitHub, LinkedIn, LeetCode, CodeChef, Codeforces, AtCoder, GeeksforGeeks.`
    ],
    links: [
      { label: 'Email Deepak', url: `mailto:${personalInfo.email}` },
      { label: 'LinkedIn', url: personalInfo.socials.linkedin },
      { label: 'GitHub', url: personalInfo.socials.github }
    ]
  })

  // 2. Final Year Research Project
  chunks.push({
    id: 'research-project',
    source: 'Final Year Research',
    section: '#projects',
    title: researchProject.title,
    tags: ['research', 'final', 'year', 'fyp', 'paper', 'cvpr', 'ieee', 'satellite', 'road', 'graph', 'bezier', 'sam', 'segearth', 'clip', 'pytorch'],
    summary: `${researchProject.type} (${researchProject.period}) under ${researchProject.guide} at ${researchProject.institution}, led by Deepak (${researchProject.role}). ${researchProject.description}`,
    details: [
      `Benchmarks (754 Global-Scale tiles): ${researchProject.metric}`,
      ...researchProject.bullets,
      `Tech Stack: ${researchProject.techStack.join(', ')}`
    ],
    links: [{ label: 'View Research Section', url: '#projects', isInternal: true }]
  })

  // 3. All 9 Projects
  for (const p of projectsData) {
    const links = []
    if (p.githubUrl) links.push({ label: 'GitHub Repo', url: p.githubUrl })
    if (p.liveUrl) links.push({ label: 'Live Demo', url: p.liveUrl })

    chunks.push({
      id: `project-${p.id}`,
      source: `Project · ${p.category}`,
      section: '#projects',
      title: `${p.title} (${p.subtitle})`,
      tags: [
        'project',
        p.category.toLowerCase(),
        ...tokenize(p.title),
        ...tokenize(p.subtitle),
        ...p.techStack.flatMap((t) => tokenize(t))
      ],
      summary: `${p.title} is a ${p.category} project: ${p.description}`,
      details: [
        `Key Metric: ${p.metric}`,
        ...p.bullets,
        `Tech Stack: ${p.techStack.join(', ')}`
      ],
      links
    })
  }

  // 4. Skills by Domain
  for (const group of skillsData) {
    chunks.push({
      id: `skills-${group.category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      source: `Skills · ${group.category}`,
      section: '#projects',
      title: `${group.category} Stack`,
      tags: ['skills', 'tech', 'stack', 'tools', ...tokenize(group.category), ...group.skills.flatMap((s) => tokenize(s))],
      summary: `In ${group.category} (${group.tagline}), Deepak works with: ${group.skills.join(', ')}.`,
      details: [`Tools & Frameworks: ${group.skills.join(' · ')}`],
      links: [{ label: 'View Skills Section', url: '#projects', isInternal: true }]
    })
  }

  // 5. Education & Certifications
  chunks.push({
    id: 'education-studies',
    source: 'Studies & Education',
    section: '#studies',
    title: 'Education & Certifications',
    tags: ['education', 'studies', 'iiitdm', 'kurnool', 'btech', 'cgpa', 'narayana', 'jee', 'nxtwave', 'ccbp', 'certifications'],
    summary: `Deepak is pursuing his ${educationData[0].degree} at ${educationData[0].institution} (${educationData[0].period}, ${educationData[0].score}). Previously: ${educationData[1].degree} at ${educationData[1].institution} (${educationData[1].score}, 97.03 Percentile in JEE Mains 2023) and ${educationData[2].score} in Class X.`,
    details: [
      `Certification: ${certificationsData[0].title} (${certificationsData[0].period}) — ${certificationsData[0].description}`,
      `Modules: ${certificationsData[0].modules.join(' | ')}`
    ],
    links: [{ label: 'View Studies', url: '#studies', isInternal: true }]
  })

  // 6. DSA, Competitive Programming & GitHub
  chunks.push({
    id: 'dsa-github',
    source: 'DSA & GitHub',
    section: '#dsa',
    title: 'Competitive Programming & Open Source',
    tags: ['dsa', 'leetcode', 'codechef', 'codeforces', 'atcoder', 'geeksforgeeks', 'gfg', 'github', 'streak', 'rating', 'problems', 'solved'],
    summary: `Deepak has solved 727+ DSA problems across platforms with a 662-day daily streak and 164 GitHub contributions in the past year.`,
    details: [
      'LeetCode: Contest Rating 1,462',
      'GeeksforGeeks: 166 Solved · Score 634',
      'CodeChef: Rating 1,298 · 26 Contests',
      'AtCoder: Rating 351 (9 Kyu)',
      'Codeforces: 77 Problems Solved'
    ],
    links: [
      { label: 'LeetCode', url: personalInfo.socials.leetcode },
      { label: 'GitHub', url: personalInfo.socials.github },
      { label: 'Codeforces', url: personalInfo.socials.codeforces }
    ]
  })

  // 7. LinkedIn Daily Games Streaks
  chunks.push({
    id: 'linkedin-games',
    source: 'Daily Discipline',
    section: '#games',
    title: 'LinkedIn Daily Games Streaks',
    tags: ['linkedin', 'games', 'queens', 'sudoku', 'patches', 'zip', 'wend', 'streak', 'daily'],
    summary: `Deepak maintains daily problem-solving streaks on LinkedIn Games: ${linkedInStreaks.map((g) => `${g.game} (${g.streak}, ${g.time})`).join(', ')}.`,
    details: linkedInStreaks.map((g) => `${g.game}: ${g.streak} · Best/Recent time ${g.time}`),
    links: [{ label: 'View Streaks', url: '#games', isInternal: true }]
  })

  return chunks
}

const KNOWLEDGE_BASE = buildKnowledgeBase().map((chunk) => {
  const fullText = `${chunk.title} ${chunk.tags.join(' ')} ${chunk.summary} ${chunk.details.join(' ')}`
  const tokens = tokenize(fullText)
  const titleTokens = new Set(tokenize(chunk.title))
  const tagTokens = new Set(chunk.tags.map((t) => t.toLowerCase()))
  const tf = new Map()
  for (const t of tokens) {
    tf.set(t, (tf.get(t) || 0) + 1)
  }
  return { ...chunk, tokens, titleTokens, tagTokens, tf }
})

// Compute IDF across the corpus
const DOC_COUNT = KNOWLEDGE_BASE.length
const IDF = new Map()
for (const chunk of KNOWLEDGE_BASE) {
  for (const term of new Set(chunk.tokens)) {
    IDF.set(term, (IDF.get(term) || 0) + 1)
  }
}
for (const [term, df] of IDF.entries()) {
  IDF.set(term, Math.log(1 + (DOC_COUNT - df + 0.5) / (df + 0.5)))
}

/**
 * Retrieve top-K relevant chunks using BM25-inspired scoring + exact title/tag boosts,
 * then synthesize a grounded response strictly from retrieved chunks.
 */
export function queryPortfolioRag(rawQuery) {
  const query = rawQuery.trim()
  const lower = query.toLowerCase()

  // Handle simple greetings cleanly
  if (/^(hi|hello|hey|yo|hola|namaste|good\s*(morning|afternoon|evening))\b[!.]*$/i.test(lower)) {
    return {
      answer:
        "Hey! I'm Deepak's portfolio assistant. Ask me anything about his final year CVPR/IEEE research, AI & Voice Agent projects, AWS cloud architecture, tech stack, DSA ratings, or education.",
      sources: [],
      links: [
        { label: 'View Projects', url: '#projects', isInternal: true },
        { label: 'Email Deepak', url: `mailto:${personalInfo.email}` }
      ]
    }
  }

  // Handle playful, character, or "why hire him" conversational questions naturally
  if (/\b(bad|good|evil|nice|cool|smart|legit|trust|recommend|why\s+hire|who\s+is\s+(he|deepak)|about\s+(him|deepak))\b/i.test(lower)) {
    return {
      answer:
        "Haha, definitely one of the good ones! Deepak is a B.Tech CSE builder at IIITDM Kurnool who lets his work speak for itself:\n• **Research**: Leading a CVPR/IEEE-targeted satellite road-graph extraction paper.\n• **Builder**: Shipped 9 real-world systems across GenAI voice agents, AWS serverless, and ML.\n• **Consistency**: 727+ DSA problems solved and a 662-day daily problem-solving streak.",
      sources: [
        { id: 'profile-contact', label: 'Profile & Contact', title: personalInfo.name, confidence: 95 }
      ],
      links: [
        { label: 'View Projects', url: '#projects', isInternal: true },
        { label: 'Email Deepak', url: `mailto:${personalInfo.email}` }
      ]
    }
  }

  const baseTokens = tokenize(query)
  const queryTokens = expandQueryTokens(baseTokens)

  if (queryTokens.length === 0) {
    return {
      answer:
        "Try asking about his **final year research**, **Tri-Voice Agents**, **CloudVote**, **tech stack**, **LeetCode stats**, or **how to contact him**.",
      sources: [],
      links: []
    }
  }

  // Score every chunk
  const scored = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0
    const matchedTerms = new Set()

    for (const term of queryTokens) {
      const idf = IDF.get(term) || 0.8
      const freq = chunk.tf.get(term) || 0
      const isOriginal = baseTokens.includes(term)
      const weight = isOriginal ? 1.0 : 0.45

      if (freq > 0) {
        // BM25 term frequency saturation
        const tfNorm = (freq * 2.2) / (freq + 1.2 * (0.25 + 0.75 * (chunk.tokens.length / 75)))
        score += tfNorm * idf * weight
        matchedTerms.add(term)
      }
      if (chunk.titleTokens.has(term)) {
        score += 2.4 * weight
        matchedTerms.add(term)
      }
      if (chunk.tagTokens.has(term)) {
        score += 1.5 * weight
        matchedTerms.add(term)
      }
    }

    return { chunk, score, matchedCount: matchedTerms.size }
  })
    .filter((item) => item.score > 0.6)
    .sort((a, b) => b.score - a.score)

  if (scored.length === 0) {
    return {
      answer:
        "I'm tuned specifically for Deepak's portfolio! Try asking about his **B.Tech research project**, **9 software & ML projects**, **GenAI & Full-Stack skills**, **DSA ratings (727+ solved)**, or **IIITDM Kurnool education**.",
      sources: [],
      links: [{ label: 'Email Deepak', url: `mailto:${personalInfo.email}` }]
    }
  }

  const topScore = scored[0].score
  const topK = scored
    .slice(0, 3)
    .filter((item, idx) => idx === 0 || item.score >= topScore * 0.48)

  const primary = topK[0].chunk
  const secondary = topK.slice(1).map((item) => item.chunk)

  // Synthesize grounded answer from retrieved chunks
  const parts = [primary.summary]
  if (primary.details && primary.details.length > 0) {
    parts.push(...primary.details.slice(0, 3).map((d) => `• ${d}`))
  }
  if (secondary.length > 0) {
    parts.push(`Related: ${secondary.map((c) => c.title).join(' · ')}`)
  }

  // Deduplicate links across top chunks
  const linkMap = new Map()
  for (const item of topK) {
    for (const l of item.chunk.links || []) {
      if (!linkMap.has(l.label)) linkMap.set(l.label, l)
    }
  }

  return {
    answer: parts.join('\n'),
    sources: topK.map((item) => ({
      id: item.chunk.id,
      label: item.chunk.source,
      title: item.chunk.title,
      confidence: Math.min(99, Math.max(55, Math.round((item.score / Math.max(topScore, 1)) * 96)))
    })),
    links: Array.from(linkMap.values()).slice(0, 3)
  }
}

export const SUGGESTED_QUESTIONS = [
  "What is his final year research?",
  "Tell me about Tri-Voice Agents",
  "What is his tech stack?",
  "DSA & LeetCode stats?",
  "Education & CGPA?",
  "How can I contact him?"
]
