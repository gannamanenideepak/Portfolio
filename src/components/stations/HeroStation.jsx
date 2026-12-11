import React, { useState, useEffect } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Linkedin,
  Github,
  Code,
  Terminal,
  Trophy,
  Mail
} from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import McButton from '../mc/McButton'
import McSlot from '../mc/McSlot'
import McTag from '../mc/McTag'
import McTooltip from '../mc/McTooltip'

export default function HeroStation({
  detailsStep = 99,
  prefersReducedMotion = false,
  onGoToProjects,
}) {
  const [typedCount, setTypedCount] = useState(prefersReducedMotion ? 23 : 0)

  useEffect(() => {
    if (prefersReducedMotion || detailsStep >= 99) {
      setTypedCount(23)
      return
    }
    if (detailsStep < 1) return

    let count = 0
    const interval = setInterval(() => {
      count += 1
      setTypedCount(count)
      if (count >= 23) clearInterval(interval)
    }, 55)
    return () => clearInterval(interval)
  }, [detailsStep, prefersReducedMotion])

  const roles = [
    { name: 'Machine Learning Roles', tip: 'PyTorch, Scikit-learn, CV & Modeling', rarity: 'rare' },
    { name: 'AI Engineer', tip: 'LangGraph, Voice Agents, RAG & LLMs', rarity: 'epic' },
    { name: 'Data Analytics', tip: 'Power BI, DAX, SQL & Python EDA', rarity: 'legendary' },
    { name: 'Full-Stack Developer', tip: 'React, Next.js, Node.js, AWS & Docker', rarity: 'uncommon' },
  ]

  const socialLinks = [
    { name: 'LinkedIn', href: personalInfo.socials.linkedin, icon: <Linkedin className="w-3.5 h-3.5" /> },
    { name: 'GitHub', href: personalInfo.socials.github, icon: <Github className="w-3.5 h-3.5" /> },
    { name: 'LeetCode', href: personalInfo.socials.leetcode, icon: <Code className="w-3.5 h-3.5" /> },
    { name: 'CodeChef', href: personalInfo.socials.codechef, icon: <Trophy className="w-3.5 h-3.5" /> },
    { name: 'Codeforces', href: personalInfo.socials.codeforces, icon: <Terminal className="w-3.5 h-3.5" /> },
    { name: 'AtCoder', href: personalInfo.socials.atcoder, icon: <Code className="w-3.5 h-3.5" /> },
    { name: 'GeeksforGeeks', href: personalInfo.socials.geeksforgeeks, icon: <Trophy className="w-3.5 h-3.5" /> },
    { name: 'Email', href: `mailto:${personalInfo.email}`, icon: <Mail className="w-3.5 h-3.5" /> },
  ]

  const showDetails = detailsStep >= 2

  return (
    <section
      id="hero"
      className="w-[100vw] h-screen shrink-0 pt-14 sm:pt-16 pb-48 sm:pb-24 px-3 sm:px-6 lg:px-10 flex flex-col justify-start"
    >
      <div className="max-w-5xl mx-auto w-full flex flex-col items-start gap-1.5 sm:gap-3 mt-0.5 sm:mt-3 max-h-[calc(100vh-215px)] sm:max-h-none overflow-y-auto sm:overflow-visible no-scrollbar" data-lenis-prevent>
        {/* Hey, I'm */}
        <span className="px-2.5 py-1 bg-[#141414]/80 text-[#FFFFFF] font-mono text-xs border border-[#555555]">
          Hey, I’m
        </span>

        {/* Typewriter Pixel Name */}
        <div className="w-full">
          <div className="hidden sm:block">
            <h1 className="font-pixel-display text-[#FFFFFF] uppercase text-[clamp(1.4rem,3.6vw,3.2rem)] leading-[1.2] drop-shadow-[4px_4px_0px_#141414]">
              {'DEEPAK DESAI'.slice(0, Math.min(typedCount, 12))}
              {typedCount <= 12 && <span className="inline-block w-2 h-[0.8em] bg-[#FCEE4B] ml-1 animate-blink" />}
            </h1>
            <h1 className="font-pixel-display text-[#FFFFFF] uppercase text-[clamp(1.4rem,3.6vw,3.2rem)] leading-[1.2] mt-1 drop-shadow-[4px_4px_0px_#141414] min-h-[1.2em]">
              {typedCount > 12 ? 'GANNAMANENI'.slice(0, typedCount - 12) : ''}
              {typedCount > 12 && <span className="inline-block w-2 h-[0.8em] bg-[#FCEE4B] ml-1 animate-blink" />}
            </h1>
          </div>

          <div className="block sm:hidden">
            <h1 className="font-pixel-display text-[#FFFFFF] uppercase text-[clamp(1.05rem,5.5vw,1.65rem)] leading-[1.2] drop-shadow-[3px_3px_0px_#141414]">
              {'DEEPAK'.slice(0, Math.min(typedCount, 6))}
            </h1>
            <h1 className="font-pixel-display text-[#FFFFFF] uppercase text-[clamp(1.05rem,5.5vw,1.65rem)] leading-[1.2] drop-shadow-[3px_3px_0px_#141414]">
              {typedCount > 6 ? 'DESAI'.slice(0, Math.min(typedCount - 6, 5)) : ''}
            </h1>
            <h1 className="font-pixel-display text-[#FFFFFF] uppercase text-[clamp(0.95rem,5vw,1.5rem)] leading-[1.2] drop-shadow-[3px_3px_0px_#141414]">
              {typedCount > 11 ? 'GANNAMANENI'.slice(0, typedCount - 11) : ''}
            </h1>
          </div>
        </div>

        {/* Wooden Book Panel containing Roles, Socials, Sign, and CTAs */}
        <div
          className={`w-full max-w-2xl bg-[#B8945F] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#E2C596,inset_-3px_-3px_0px_#6E512B,4px_4px_0px_rgba(0,0,0,0.45)] transition-opacity duration-300 ${
            showDetails ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Dark Oak Header Bar */}
          <div className="bg-[#4D361E] px-2.5 sm:px-4 py-1.5 sm:py-2 border-b-[3px] border-[#3F2D17] flex items-center justify-between text-[9px] sm:text-xs font-pixel text-[#FCEE4B]">
            <span>ADVENTURER PROFILE · OVERWORLD</span>
            <span className="text-[#D4B483] font-mono hidden sm:inline">Scroll / Arrow Keys to Walk →</span>
          </div>

          {/* Cream Book Paper Body */}
          <div className="p-2.5 sm:p-4 bg-[#F5EAD4] m-1.5 sm:m-2 border-2 border-[#C9AE82] space-y-1.5 sm:space-y-2.5">
            {/* 4 Role Tags */}
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {roles.map((role) => (
                <McTooltip key={role.name} title={role.name} subtitle={role.tip}>
                  <McTag rarity={role.rarity} className="cursor-help py-0.5 px-1.5 sm:px-2 text-[9px] sm:text-[11px]">
                    {role.name}
                  </McTag>
                </McTooltip>
              ))}
            </div>

            {/* 8 Social Links as Item Slots */}
            <div className="flex flex-wrap gap-1">
              {socialLinks.map((item) => (
                <McSlot
                  key={item.name}
                  href={item.href}
                  target={item.name === 'Email' ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="px-1.5 sm:px-2 py-0.5 sm:py-1 min-h-[30px] sm:min-h-[36px] text-[9px] sm:text-[10px]"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </McSlot>
              ))}
            </div>

            {/* Looking for Wooden Sign */}
            <div className="bg-[#D4B483] border-2 border-[#3F2D17] shadow-[inset_2px_2px_0px_#ECD3A9,inset_-2px_-2px_0px_#8A673B] px-2.5 sm:px-3 py-1 sm:py-1.5 flex items-center gap-2 text-[#1E1E1E]">
              <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-[#17DD62] border border-[#141414] shrink-0" />
              <span className="font-mono text-[9px] sm:text-xs font-semibold">
                Looking for: Internships · Freelance projects · Full-time jobs
              </span>
            </div>

            {/* View Projects + Let's Talk */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 sm:pt-1">
              <McButton
                variant="emerald"
                onClick={onGoToProjects}
                className="px-3 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs min-h-[36px] sm:min-h-[40px]"
              >
                <span>View projects</span>
                <ArrowDown className="w-3.5 h-3.5 -rotate-90" />
              </McButton>

              <div className="bg-[#2D2D34] text-[#F5F5F5] px-2.5 sm:px-3 py-1 sm:py-1.5 border-2 border-[#141414] flex items-center gap-2 sm:gap-2.5">
                <div className="w-6 h-6 sm:w-7 sm:h-7 bg-[#5D9B3B] border border-[#141414] font-pixel text-[9px] sm:text-[10px] flex items-center justify-center">
                  DG
                </div>
                <div className="leading-tight">
                  <div className="font-pixel text-[9px] sm:text-[10px] text-[#FCEE4B]">Let’s talk</div>
                  <div className="font-mono text-[9px] sm:text-[10px] text-[#D8D8D8]">Deepak</div>
                </div>
                <McButton
                  variant="gold"
                  href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
                  aria-label="Send email to Deepak"
                  className="px-2 py-1 min-h-[32px]"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </McButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
