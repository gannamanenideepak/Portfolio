import React, { useState, useEffect } from 'react'
import { personalInfo } from '../../data/portfolioData'
import { ExternalLink, Code2 } from 'lucide-react'
import McButton from '../mc/McButton'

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
    const duration = 1100
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(target * ease))
      if (progress < 1) requestAnimationFrame(step)
      else setCount(target)
    }
    const id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [inView, target])

  return <span>{count}</span>
}

export default function DsaLeetCodeStation({ isActive = false }) {
  const [hasActivated, setHasActivated] = useState(false)

  useEffect(() => {
    if (isActive && !hasActivated) setHasActivated(true)
  }, [isActive, hasActivated])

  const bigStats = [
    { label: 'Total DSA Solved', value: 727, suffix: '+' },
    { label: 'Daily Problem Streak', value: 662, suffix: ' Days' },
    { label: 'LeetCode Contest Rating', value: 1462, suffix: '' },
    { label: 'GitHub Contributions (1 Yr)', value: 164, suffix: '' },
  ]

  return (
    <section
      id="dsa-github"
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-5xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-visible no-scrollbar bg-[#7E7E7E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#B5B5B5,inset_-3px_-3px_0px_#4A4A4A,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#2D2D34] px-4 py-2 border-b-[3px] border-[#141414] flex items-center justify-between gap-2">
          <div>
            <span className="font-pixel text-[10px] text-[#4AEDD9] uppercase">
              02 / Algorithmic Foundations · LeetCode
            </span>
            <h2 className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
              DSA &amp; XP HUD
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-[#17DD62]">
            Mine Entrance (1/3)
          </span>
        </div>

        <div className="p-3 sm:p-4 bg-[#2D2D34] text-[#F5F5F5] m-2 border-2 border-[#141414] space-y-3">
          {/* 4 XP Orb Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
            {bigStats.map((stat) => (
              <div key={stat.label} className="bg-[#1E1E24] border-2 border-[#373737] p-2.5">
                <div className="font-pixel text-base sm:text-xl text-[#17DD62]">
                  <Counter target={stat.value} inView={hasActivated} />
                  <span className="text-xs sm:text-sm text-[#4AEDD9]">{stat.suffix}</span>
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono text-[#D8D8D8] mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Framed LeetCode Profile */}
          <div className="bg-[#C6C6C6] text-[#1E1E1E] border-2 border-[#1E1E1E] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                <div>
                  <h3 className="font-pixel text-xs sm:text-sm text-[#1E1E1E]">
                    LeetCode: 727 Solved &amp; 500+ Day Active Streak
                  </h3>
                  <span className="text-[10px] font-mono text-[#373737]">
                    @gannamanenideepak2005 · Contest Rating 1,462
                  </span>
                </div>
              </div>
              <McButton
                variant="emerald"
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] px-3 py-1.5 min-h-[36px]"
              >
                <span>View LeetCode Profile</span>
                <ExternalLink className="w-3 h-3" />
              </McButton>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
              <div className="lg:col-span-7 mc-tex-plank border-4 border-[#3F2D17] p-1">
                <img
                  src="/assets/problem-solving/leetcode-overview.webp"
                  alt="Deepak Desai Gannamaneni LeetCode Profile, Solved Count & Heatmap"
                  width={1024}
                  height={564}
                  loading="lazy"
                  className="w-full max-h-[210px] object-contain bg-[#141414]"
                />
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-2">
                <div className="p-2 bg-[#373737] text-[#FFFFFF] border border-[#141414]">
                  <span className="text-[10px] font-mono text-[#C6C6C6]">Total Solved</span>
                  <div className="font-pixel text-base sm:text-lg text-[#FCEE4B]">727</div>
                  <div className="text-[10px] font-mono text-[#D8D8D8]">397 Easy · 300 Med · 30 Hard</div>
                </div>
                <div className="p-2 bg-[#373737] text-[#FFFFFF] border border-[#141414]">
                  <span className="text-[10px] font-mono text-[#C6C6C6]">Contest Rating</span>
                  <div className="font-pixel text-base sm:text-lg text-[#4AEDD9]">1,462</div>
                  <div className="text-[10px] font-mono text-[#D8D8D8]">Top 57.46% · 16 Attended</div>
                </div>
                <div className="p-2 bg-[#373737] text-[#FFFFFF] border border-[#141414]">
                  <span className="text-[10px] font-mono text-[#C6C6C6]">Active Streak</span>
                  <div className="font-pixel text-base sm:text-lg text-[#17DD62]">500+</div>
                  <div className="text-[10px] font-mono text-[#D8D8D8]">500 Days &amp; 365 Days Badges</div>
                </div>
                <div className="p-2 bg-[#373737] text-[#FFFFFF] border border-[#141414]">
                  <span className="text-[10px] font-mono text-[#C6C6C6]">Annual Activity</span>
                  <div className="font-pixel text-base sm:text-lg text-[#FFFFFF]">993</div>
                  <div className="text-[10px] font-mono text-[#D8D8D8]">Submissions across 365 days</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
