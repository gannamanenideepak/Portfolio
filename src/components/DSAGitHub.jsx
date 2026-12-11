import React, { useState, useEffect, useRef } from 'react'
import { personalInfo } from '../data/portfolioData'
import { GitBranch, GitCommit, ExternalLink, Code2 } from 'lucide-react'
import McPanel from './mc/McPanel'
import McButton from './mc/McButton'
import McTag from './mc/McTag'
import { soundManager } from '../utils/soundEffects'

function XpOrbIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 12 12" fill="none" className="pixelated shrink-0" aria-hidden="true">
      <rect x="3" y="1" width="6" height="10" fill="#17DD62" />
      <rect x="1" y="3" width="10" height="6" fill="#17DD62" />
      <rect x="4" y="3" width="4" height="4" fill="#FCEE4B" />
      <rect x="3" y="2" width="2" height="2" fill="#FFFFFF" />
    </svg>
  )
}

export default function DSAGitHub() {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)
  const marqueeRef = useRef(null)
  const [isMarqueeVisible, setIsMarqueeVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          soundManager.playXpPickup()
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Pause marquee when off-screen to conserve CPU
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMarqueeVisible(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )
    if (marqueeRef.current) observer.observe(marqueeRef.current)
    return () => observer.disconnect()
  }, [])

  const bigStats = [
    { label: 'Total DSA Solved', value: 727, suffix: '+' },
    { label: 'Daily Problem Streak', value: 662, suffix: ' Days' },
    { label: 'LeetCode Contest Rating', value: 1462, suffix: '' },
    { label: 'GitHub Contributions (1 Yr)', value: 164, suffix: '' },
  ]

  // Row 1: GeeksforGeeks and CodeChef scrolling left
  const row1Base = [
    {
      name: 'GeeksforGeeks',
      metric: '166 Solved · Score 634',
      image: '/assets/problem-solving/geeksforgeeks-summary.webp',
    },
    {
      name: 'CodeChef',
      metric: 'Rating: 1,298 · 26 Contests',
      image: '/assets/problem-solving/codechef-rating.webp',
    },
  ]

  // Row 2: AtCoder and Codeforces scrolling right
  const row2Base = [
    {
      name: 'AtCoder',
      metric: 'Rating: 351 (9 Kyu)',
      image: '/assets/problem-solving/atcoder-rating.webp',
    },
    {
      name: 'Codeforces',
      metric: '77 Problems Solved',
      image: '/assets/problem-solving/codeforces-activity.webp',
    },
  ]

  const row1Items = [...row1Base, ...row1Base, ...row1Base, ...row1Base]
  const row2Items = [...row2Base, ...row2Base, ...row2Base, ...row2Base]

  const pinnedRepos = [
    {
      name: 'tri-voice-agents',
      description: 'Real-time multimodal voice AI platform running LangGraph ReAct agents with AssemblyAI, Gemini, and Murf Falcon.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/tri-voice-agents',
    },
    {
      name: 'Pathfinder-Triagent',
      description: 'Autonomous tri-agent web traversal hub with live tool-calling across Tavily, SerpAPI, JSearch, and YouTube Data.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/Pathfinder-Triagent',
    },
    {
      name: 'Powerbi-Reports',
      description: '8 interactive business intelligence suites covering Blinkit, Banking churn, HR analytics, movies, and sports data.',
      language: 'DAX / Power BI',
      url: 'https://github.com/gannamanenideepak/Powerbi-Reports',
    },
    {
      name: 'Social_Distancing_Detector',
      description: 'Real-time YOLOv8 computer vision system calculating interpersonal physical distance via ground-plane perspective transform.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/Social_Distancing_Detector',
    },
  ]

  return (
    <section
      id="dsa-github"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-[#2D2D34] border-t-4 border-[#1E1E24] relative overflow-hidden"
    >
      {/* Mine Biome Stone Transition + Ore Vein Pixels */}
      <div aria-hidden="true" className="h-3 w-full mc-tex-stone border-y-2 border-[#141414] mb-12" />
      <div aria-hidden="true" className="hidden lg:block absolute top-28 left-8 w-4 h-4 bg-[#4AEDD9] border-2 border-[#141414] opacity-70" />
      <div aria-hidden="true" className="hidden lg:block absolute top-44 right-10 w-4 h-4 bg-[#FCEE4B] border-2 border-[#141414] opacity-70" />
      <div aria-hidden="true" className="hidden lg:block absolute bottom-32 left-12 w-4 h-4 bg-[#E53935] border-2 border-[#141414] opacity-70" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-pixel uppercase tracking-wider text-[#4AEDD9]">
            02 / Algorithmic Foundations
          </span>
          <h2 className="text-2xl sm:text-4xl font-pixel text-[#FFFFFF] mt-2 drop-shadow-[3px_3px_0px_#141414]">
            DSA &amp; GitHub Activity
          </h2>
          <p className="font-mono text-xs text-[#C6C6C6] mt-1">
            Biome: Deep Stone &amp; Diamond Mine
          </p>
        </div>

        {/* Big Count-Up Numbers Strip (XP Orb & Score HUD) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {bigStats.map((stat) => (
            <McPanel key={stat.label} variant="deepslate" hoverLift className="p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <XpOrbIcon />
                <span className="font-mono text-[10px] text-[#17DD62] uppercase">XP HUD</span>
              </div>
              <div className="font-pixel text-xl sm:text-2xl text-[#FFFFFF]">
                <Counter target={stat.value} inView={inView} />
                <span className="text-sm sm:text-base text-[#4AEDD9]">{stat.suffix}</span>
              </div>
              <div className="text-xs font-mono text-[#D8D8D8] mt-1.5">
                {stat.label}
              </div>
            </McPanel>
          ))}
        </div>

        {/* 1. FEATURED LEETCODE PROFILE BLOCK (Framed Wall Picture) */}
        <McPanel variant="inventory" className="p-5 sm:p-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-6 h-6 text-[#1E1E1E]" />
              <div>
                <h3 className="font-pixel text-base sm:text-xl text-[#1E1E1E]">
                  LeetCode: 727 Solved &amp; 500+ Day Active Streak
                </h3>
                <span className="text-xs font-mono text-[#373737]">
                  @gannamanenideepak2005 · Contest Rating 1,462
                </span>
              </div>
            </div>
            <McButton
              variant="emerald"
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3.5 py-2"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </McButton>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Framed Painting on the Mine Wall */}
            <div className="lg:col-span-7 mc-tex-plank border-4 border-[#3F2D17] p-2.5 shadow-[inset_2px_2px_0px_#E2C596,4px_4px_0px_rgba(0,0,0,0.45)] flex items-center justify-center">
              <div className="w-full bg-[#141414] border-2 border-[#1E1E1E] p-1">
                <img
                  src="/assets/problem-solving/leetcode-overview.webp"
                  alt="Deepak Desai Gannamaneni LeetCode Profile, Solved Count & Heatmap"
                  width={1024}
                  height={564}
                  loading="lazy"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            {/* Key numbers side */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="p-4 bg-[#8B8B8B] text-[#FFFFFF] border-2 border-[#373737] shadow-[inset_2px_2px_0px_#373737,inset_-2px_-2px_0px_#D8D8D8] flex flex-col justify-between">
                <span className="text-xs font-mono text-[#F5F5F5]">Total Solved</span>
                <div>
                  <div className="font-pixel text-2xl text-[#FCEE4B]">727</div>
                  <div className="text-[11px] font-mono text-[#F5F5F5] mt-1">
                    397 Easy · 300 Med · 30 Hard
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#8B8B8B] text-[#FFFFFF] border-2 border-[#373737] shadow-[inset_2px_2px_0px_#373737,inset_-2px_-2px_0px_#D8D8D8] flex flex-col justify-between">
                <span className="text-xs font-mono text-[#F5F5F5]">Contest Rating</span>
                <div>
                  <div className="font-pixel text-2xl text-[#4AEDD9]">1,462</div>
                  <div className="text-[11px] font-mono text-[#F5F5F5] mt-1">
                    Top 57.46% · 16 Attended
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#8B8B8B] text-[#FFFFFF] border-2 border-[#373737] shadow-[inset_2px_2px_0px_#373737,inset_-2px_-2px_0px_#D8D8D8] flex flex-col justify-between">
                <span className="text-xs font-mono text-[#F5F5F5]">Active Streak</span>
                <div>
                  <div className="font-pixel text-2xl text-[#17DD62]">500+</div>
                  <div className="text-[11px] font-mono text-[#F5F5F5] mt-1">
                    500 Days &amp; 365 Days Badges
                  </div>
                </div>
              </div>

              <div className="p-4 bg-[#8B8B8B] text-[#FFFFFF] border-2 border-[#373737] shadow-[inset_2px_2px_0px_#373737,inset_-2px_-2px_0px_#D8D8D8] flex flex-col justify-between">
                <span className="text-xs font-mono text-[#F5F5F5]">Annual Activity</span>
                <div>
                  <div className="font-pixel text-2xl text-[#FFFFFF]">993</div>
                  <div className="text-[11px] font-mono text-[#F5F5F5] mt-1">
                    Submissions across 365 days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </McPanel>

        {/* 2. DUAL AUTO-SCROLLING MARQUEE ROWS FOR 4 DSA PLATFORMS (Chests / Slots) */}
        <div ref={marqueeRef} className="mb-14 space-y-6">
          <div className="mb-2">
            <h3 className="font-pixel text-base sm:text-xl text-[#FFFFFF]">
              Other Competitive Programming Platforms
            </h3>
            <p className="text-xs text-[#C6C6C6] font-mono mt-1">
              Continuous contest participation and platform scorecards across GeeksforGeeks, CodeChef, AtCoder, and Codeforces.
            </p>
          </div>

          {/* Row 1: Scrolling Left */}
          <div className="marquee-container overflow-hidden bg-[#1E1E24] border-[3px] border-[#141414] py-4 select-none">
            <div
              className="animate-marquee-left gap-5 px-3"
              style={{ animationPlayState: isMarqueeVisible ? 'running' : 'paused' }}
            >
              {row1Items.map((item, idx) => (
                <McPanel
                  key={`${item.name}-${idx}`}
                  variant="plank"
                  className="w-[320px] sm:w-[380px] flex-shrink-0 p-3"
                >
                  <div className="w-full h-44 bg-[#141414] border-2 border-[#3F2D17] mb-2.5 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.name} profile screenshot`}
                      width={1024}
                      height={564}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-pixel text-[#1E1E1E] text-xs sm:text-sm">
                      {item.name}
                    </span>
                    <McTag rarity="dark">{item.metric}</McTag>
                  </div>
                </McPanel>
              ))}
            </div>
          </div>

          {/* Row 2: Scrolling Right */}
          <div className="marquee-container overflow-hidden bg-[#1E1E24] border-[3px] border-[#141414] py-4 select-none">
            <div
              className="animate-marquee-right gap-5 px-3"
              style={{ animationPlayState: isMarqueeVisible ? 'running' : 'paused' }}
            >
              {row2Items.map((item, idx) => (
                <McPanel
                  key={`${item.name}-${idx}`}
                  variant="plank"
                  className="w-[300px] sm:w-[350px] flex-shrink-0 p-3"
                >
                  <div className="w-full h-44 bg-[#141414] border-2 border-[#3F2D17] mb-2.5 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={`${item.name} profile screenshot`}
                      width={1024}
                      height={564}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-pixel text-[#1E1E1E] text-xs sm:text-sm">
                      {item.name}
                    </span>
                    <McTag rarity="dark">{item.metric}</McTag>
                  </div>
                </McPanel>
              ))}
            </div>
          </div>
        </div>

        {/* 3. GITHUB SECTION (Block Grid Heatmap + Item Card Pinned Repos) */}
        <McPanel variant="inventory" className="p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-[#1E1E1E]" />
              <h3 className="font-pixel text-base sm:text-xl text-[#1E1E1E]">
                GitHub: 164 Contributions in the Last Year
              </h3>
            </div>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#1E1E1E] hover:underline"
            >
              <span>{personalInfo.socials.github.replace('https://', '')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* GitHub Heatmap Framed as a Grid of Blocks */}
          <div className="bg-[#1E1E24] border-[3px] border-[#141414] p-2.5 sm:p-3 mb-6 shadow-[inset_2px_2px_0px_#0D0D10]">
            <img
              src="/assets/problem-solving/github-contributions.webp"
              alt="Deepak Desai Gannamaneni GitHub Contribution Graph"
              width={1024}
              height={251}
              loading="lazy"
              className="w-full h-auto object-contain"
            />
          </div>

          {/* Pinned Repositories as Item Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pinnedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="p-4 bg-[#2D2D34] text-[#F5F5F5] border-2 border-[#141414] shadow-[inset_2px_2px_0px_#4C4C58,inset_-2px_-2px_0px_#141414] hover:border-[#4AEDD9] transition-colors group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono font-bold text-xs sm:text-sm text-[#4AEDD9] group-hover:underline flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-[#17DD62]" />
                      <span>{repo.name}</span>
                    </span>
                    <McTag rarity="legendary">{repo.language}</McTag>
                  </div>
                  <p className="text-xs text-[#D8D8D8] leading-relaxed">
                    {repo.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </McPanel>
      </div>
    </section>
  )
}

function Counter({ target, inView }) {
  const [count, setCount] = useState(inView ? target : 0)

  useEffect(() => {
    if (!inView) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCount(target)
      return
    }

    let start = null
    const duration = 1200

    const step = (timestamp) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(target * easeProgress))

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    const animId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animId)
  }, [inView, target])

  return <span>{count}</span>
}
