import React, { useState, useRef, useEffect } from 'react'
import { projectsData } from '../../data/portfolioData'
import { ExternalLink, Github } from 'lucide-react'
import McButton from '../mc/McButton'
import McSlot from '../mc/McSlot'
import McTag from '../mc/McTag'
import McTooltip from '../mc/McTooltip'

const DOMAIN_RARITY = {
  'AI / GenAI': 'epic',
  Cloud: 'rare',
  'Full-Stack': 'uncommon',
  'ML & Vision': 'legendary',
  'Data & BI': 'redstone',
}

export default function ProjectsMarqueeStation({ isActive = false }) {
  const [isPaused, setIsPaused] = useState(false)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const row1Base = projectsData.slice(0, 5)
  const row2Base = projectsData.slice(5)
  const row1Projects = [...row1Base, ...row1Base, ...row1Base]
  const row2Projects = [...row2Base, ...row2Base, ...row2Base]

  const renderCard = (project, idx, keyPrefix) => (
    <article
      key={`${keyPrefix}-${project.id}-${idx}`}
      className="w-[270px] sm:w-[330px] h-[230px] sm:h-[245px] shrink-0 bg-[#C6C6C6] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[inset_2px_2px_0px_#FFFFFF,inset_-2px_-2px_0px_#555555,3px_3px_0px_rgba(0,0,0,0.45)] flex flex-col justify-between overflow-hidden select-none"
    >
      <div className="flex flex-col flex-1 min-h-0">
        <div className="relative h-[88px] sm:h-[96px] w-full shrink-0 overflow-hidden bg-[#141414] border-b-2 border-[#1E1E1E]">
          {project.hasRealScreenshot && project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={`${project.title} screenshot`}
              width={860}
              height={350}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-2 bg-[#2D2D34]">
              <span className="text-[10px] font-mono text-[#C6C6C6]">{project.title}</span>
            </div>
          )}
          <div className="absolute top-1.5 right-1.5">
            <McTag rarity={DOMAIN_RARITY[project.category] || 'common'} className="text-[9px] px-1.5 py-0">
              {project.category}
            </McTag>
          </div>
        </div>

        <div className="p-2.5 flex flex-col justify-between flex-1 min-h-0">
          <div>
            <McTooltip title={project.title} subtitle={project.metric || project.subtitle}>
              <h3 className="font-pixel text-[11px] sm:text-xs text-[#1E1E1E] leading-tight line-clamp-1 cursor-help">
                {project.title}
              </h3>
            </McTooltip>
            <p className="text-[10px] font-mono text-[#373737] line-clamp-1 mt-0.5">
              {project.metric || project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 mt-1 overflow-hidden max-h-[38px]">
            {project.techStack.slice(0, 5).map((tech) => (
              <McSlot key={tech} className="px-1.5 py-0 text-[8px]">
                {tech}
              </McSlot>
            ))}
          </div>
        </div>
      </div>

      {project.githubUrl || project.liveUrl ? (
        <div className="px-2.5 py-1.5 border-t-2 border-[#555555] bg-[#A8A8A8] flex items-center gap-1.5 shrink-0">
          {project.githubUrl && (
            <McButton
              variant="stone"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-0.5 min-h-[28px] text-[9px]"
            >
              <Github className="w-3 h-3" />
              <span>Code</span>
            </McButton>
          )}
          {project.liveUrl && (
            <McButton
              variant="emerald"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-0.5 min-h-[28px] text-[9px]"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Live</span>
            </McButton>
          )}
        </div>
      ) : (
        <div className="px-2.5 py-1.5 border-t-2 border-[#555555] bg-[#A8A8A8] text-[9px] font-mono text-[#1E1E1E] shrink-0">
          {project.category} · Architecture Case Study
        </div>
      )}
    </article>
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-2 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-hidden no-scrollbar bg-[#B8945F] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#E2C596,inset_-3px_-3px_0px_#6E512B,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#4D361E] px-4 py-2 border-b-[3px] border-[#3F2D17] flex items-center justify-between gap-2">
          <div>
            <span className="font-pixel text-[10px] text-[#17DD62] uppercase">
              03 / Selected Works · 9 Systems
            </span>
            <h2 className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
              Projects &amp; Systems
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-[#FCEE4B]">
            Crafting Hall (2/3)
          </span>
        </div>

        <div
          className="marquee-container p-2.5 sm:p-3 bg-[#1E1E24] m-2 border-2 border-[#141414] space-y-2.5 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-x-hidden">
            <div
              className="animate-marquee-projects-left flex gap-3 px-2"
              style={{ animationPlayState: isVisible && isActive && !isPaused ? 'running' : 'paused' }}
            >
              {row1Projects.map((p, idx) => renderCard(p, idx, 'r1'))}
            </div>
          </div>

          <div className="overflow-x-hidden">
            <div
              className="animate-marquee-projects-right flex gap-3 px-2"
              style={{ animationPlayState: isVisible && isActive && !isPaused ? 'running' : 'paused' }}
            >
              {row2Projects.map((p, idx) => renderCard(p, idx, 'r2'))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
