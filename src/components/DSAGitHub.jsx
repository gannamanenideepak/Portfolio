import React, { useState, useEffect, useRef } from 'react'
import { personalInfo } from '../data/portfolioData'
import { GitBranch, GitCommit, ExternalLink, Code2 } from 'lucide-react'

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
    { label: "Total DSA Solved", value: 727, suffix: "+" },
    { label: "Daily Problem Streak", value: 662, suffix: " Days" },
    { label: "LeetCode Contest Rating", value: 1462, suffix: "" },
    { label: "GitHub Contributions (1 Yr)", value: 164, suffix: "" }
  ]

  // Row 1: GeeksforGeeks and CodeChef scrolling left
  const row1Base = [
    {
      name: "GeeksforGeeks",
      metric: "166 Solved · Score 634",
      image: "/assets/problem-solving/geeksforgeeks-summary.webp"
    },
    {
      name: "CodeChef",
      metric: "Rating: 1,298 · 26 Contests",
      image: "/assets/problem-solving/codechef-rating.webp"
    }
  ]

  // Row 2: AtCoder and Codeforces scrolling right
  const row2Base = [
    {
      name: "AtCoder",
      metric: "Rating: 351 (9 Kyu)",
      image: "/assets/problem-solving/atcoder-rating.webp"
    },
    {
      name: "Codeforces",
      metric: "77 Problems Solved",
      image: "/assets/problem-solving/codeforces-activity.webp"
    }
  ]

  // Seamless duplication (4x ensures no gaps on any ultra-wide screen)
  const row1Items = [...row1Base, ...row1Base, ...row1Base, ...row1Base]
  const row2Items = [...row2Base, ...row2Base, ...row2Base, ...row2Base]

  const pinnedRepos = [
    {
      name: "tri-voice-agents",
      description: "Real-time multimodal voice AI platform running LangGraph ReAct agents with AssemblyAI, Gemini, and Murf Falcon.",
      language: "Python",
      url: "https://github.com/gannamanenideepak/tri-voice-agents"
    },
    {
      name: "Pathfinder-Triagent",
      description: "Autonomous tri-agent web traversal hub with live tool-calling across Tavily, SerpAPI, JSearch, and YouTube Data.",
      language: "Python",
      url: "https://github.com/gannamanenideepak/Pathfinder-Triagent"
    },
    {
      name: "Powerbi-Reports",
      description: "8 interactive business intelligence suites covering Blinkit, Banking churn, HR analytics, movies, and sports data.",
      language: "DAX / Power BI",
      url: "https://github.com/gannamanenideepak/Powerbi-Reports"
    },
    {
      name: "Social_Distancing_Detector",
      description: "Real-time YOLOv8 computer vision system calculating interpersonal physical distance via ground-plane perspective transform.",
      language: "Python",
      url: "https://github.com/gannamanenideepak/Social_Distancing_Detector"
    }
  ]

  return (
    <section id="dsa-github" ref={sectionRef} className="py-16 sm:py-20 border-t border-[#AA817E]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70]">
            02 / Algorithmic Foundations
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#504027] mt-1">
            DSA & GitHub Activity
          </h2>
        </div>

        {/* Big Count-Up Numbers Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {bigStats.map((stat) => (
            <div
              key={stat.label}
              className="warm-card rounded-2xl p-5 sm:p-6"
            >
              <div className="font-serif font-black text-3xl sm:text-4xl text-[#504027]">
                <Counter target={stat.value} inView={inView} />
                <span className="text-xl sm:text-2xl text-[#AA817E]">{stat.suffix}</span>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#504027] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* 1. FEATURED LEETCODE PROFILE BLOCK (Built in identical style, size, and layout as GitHub block) */}
        <div className="warm-card rounded-2xl p-6 sm:p-8 mb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-6 h-6 text-[#504027]" />
              <div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#504027]">
                  LeetCode: 727 Solved & 500+ Day Active Streak
                </h3>
                <span className="text-xs font-mono text-[#504027]/75">
                  @gannamanenideepak2005 · Contest Rating 1,462
                </span>
              </div>
            </div>
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/85 text-xs font-semibold transition-colors shadow-sm"
            >
              <span>View LeetCode Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Screenshot side (with full heatmap and contest curve) */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-[#AA817E] bg-[#FBEED2] p-2 flex items-center justify-center">
              <img
                src="/assets/problem-solving/leetcode-overview.webp"
                alt="Deepak Desai Gannamaneni LeetCode Profile, Solved Count & Heatmap"
                width={1024}
                height={564}
                loading="lazy"
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>

            {/* Key numbers side */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-3">
              <div className="grid grid-cols-2 gap-3 h-full">
                <div className="p-4 rounded-xl bg-[#FBEED2] border border-[#AA817E]/40 flex flex-col justify-between">
                  <span className="text-xs font-mono font-medium text-[#504027]/75">Total Solved</span>
                  <div>
                    <div className="font-serif font-black text-2xl sm:text-3xl text-[#504027]">727</div>
                    <div className="text-[11px] font-mono text-[#504027]/70 mt-0.5">
                      397 Easy · 300 Med · 30 Hard
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FBEED2] border border-[#AA817E]/40 flex flex-col justify-between">
                  <span className="text-xs font-mono font-medium text-[#504027]/75">Contest Rating</span>
                  <div>
                    <div className="font-serif font-black text-2xl sm:text-3xl text-[#504027]">1,462</div>
                    <div className="text-[11px] font-mono text-[#504027]/70 mt-0.5">
                      Top 57.46% · 16 Attended
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FBEED2] border border-[#AA817E]/40 flex flex-col justify-between">
                  <span className="text-xs font-mono font-medium text-[#504027]/75">Active Streak</span>
                  <div>
                    <div className="font-serif font-black text-2xl sm:text-3xl text-[#504027]">500+</div>
                    <div className="text-[11px] font-mono text-[#504027]/70 mt-0.5">
                      500 Days & 365 Days Badges
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#FBEED2] border border-[#AA817E]/40 flex flex-col justify-between">
                  <span className="text-xs font-mono font-medium text-[#504027]/75">Annual Activity</span>
                  <div>
                    <div className="font-serif font-black text-2xl sm:text-3xl text-[#504027]">993</div>
                    <div className="text-[11px] font-mono text-[#504027]/70 mt-0.5">
                      Submissions across 365 days
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. DUAL AUTO-SCROLLING MARQUEE ROWS FOR 4 DSA PLATFORMS (LeetCode excluded) */}
        <div ref={marqueeRef} className="mb-16 space-y-6">
          <div className="mb-2">
            <h3 className="font-serif font-bold text-lg sm:text-xl text-[#504027]">
              Other Competitive Programming Platforms
            </h3>
            <p className="text-xs text-[#504027]/70 font-mono mt-0.5">
              Continuous contest participation and platform scorecards across GeeksforGeeks, CodeChef, AtCoder, and Codeforces.
            </p>
          </div>

          {/* Row 1: Scrolling Left (GeeksforGeeks, CodeChef) */}
          <div className="marquee-container overflow-hidden rounded-2xl bg-[#FCCEAB]/25 border border-[#AA817E]/40 py-4 select-none">
            <div
              className="animate-marquee-left gap-5 px-3"
              style={{ animationPlayState: isMarqueeVisible ? 'running' : 'paused' }}
            >
              {row1Items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[320px] sm:w-[380px] flex-shrink-0 bg-[#FBEED2] border border-[#AA817E] rounded-xl p-3 shadow-sm"
                >
                  <div className="w-full h-44 rounded-lg overflow-hidden bg-[#504027]/5 border border-[#AA817E]/40 mb-2 flex items-center justify-center">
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
                    <span className="font-serif font-bold text-[#504027] text-sm">
                      {item.name}
                    </span>
                    <span className="font-mono font-bold text-[#504027] text-xs bg-[#FCCEAB] px-2 py-0.5 rounded border border-[#AA817E]/40">
                      {item.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Scrolling Right (AtCoder, Codeforces) */}
          <div className="marquee-container overflow-hidden rounded-2xl bg-[#FCCEAB]/25 border border-[#AA817E]/40 py-4 select-none">
            <div
              className="animate-marquee-right gap-5 px-3"
              style={{ animationPlayState: isMarqueeVisible ? 'running' : 'paused' }}
            >
              {row2Items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[300px] sm:w-[350px] flex-shrink-0 bg-[#FBEED2] border border-[#AA817E] rounded-xl p-3 shadow-sm"
                >
                  <div className="w-full h-44 rounded-lg overflow-hidden bg-[#504027]/5 border border-[#AA817E]/40 mb-2 flex items-center justify-center">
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
                    <span className="font-serif font-bold text-[#504027] text-sm">
                      {item.name}
                    </span>
                    <span className="font-mono font-bold text-[#504027] text-xs bg-[#FCCEAB] px-2 py-0.5 rounded border border-[#AA817E]/40">
                      {item.metric}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. GITHUB SECTION (Completely untouched & preserved) */}
        <div className="warm-card rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-[#504027]" />
              <h3 className="font-serif font-bold text-xl text-[#504027]">
                GitHub: 164 Contributions in the Last Year
              </h3>
            </div>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#504027] hover:underline"
            >
              <span>{personalInfo.socials.github.replace('https://', '')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* GitHub Heatmap Image */}
          <div className="rounded-xl overflow-hidden border border-[#AA817E] bg-[#FBEED2] p-2 sm:p-3 mb-6">
            <img
              src="/assets/problem-solving/github-contributions.webp"
              alt="Deepak Desai Gannamaneni GitHub Contribution Graph"
              width={1024}
              height={251}
              loading="lazy"
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>

          {/* Pinned Repositories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pinnedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-[#FBEED2] border border-[#AA817E]/40 hover:border-[#AA817E] transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono font-bold text-xs sm:text-sm text-[#504027] group-hover:underline flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-[#AA817E]" />
                      <span>{repo.name}</span>
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FCCEAB] text-[#504027]">
                      {repo.language}
                    </span>
                  </div>
                  <p className="text-xs text-[#504027]/90 leading-relaxed">
                    {repo.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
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
