import React, { useState, useRef, useEffect } from 'react'
import { projectsData } from '../../data/portfolioData'
import { ExternalLink, Github, Image as ImageIcon } from 'lucide-react'
import McButton from '../mc/McButton'
import McTag from '../mc/McTag'

const DOMAIN_RARITY = {
  'AI / GenAI': 'epic',
  Cloud: 'rare',
  'Full-Stack': 'uncommon',
  'ML & Vision': 'legendary',
  'Data & BI': 'redstone',
}

export default function ProjectsMarqueeStation({ isActive = false }) {
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredKey, setHoveredKey] = useState(null)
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

  const mid = Math.ceil(projectsData.length / 2)
  const row1Base = projectsData.slice(0, mid)
  const row2Base = projectsData.slice(mid)
  const row1Projects = [...row1Base, ...row1Base, ...row1Base]
  const row2Projects = [...row2Base, ...row2Base, ...row2Base]

  const renderCard = (project, idx, keyPrefix) => {
    const cardKey = `${keyPrefix}-${project.id}-${idx}`
    const hasPreview = Boolean(project.hasRealScreenshot && project.thumbnail)
    const showPreview = hasPreview && hoveredKey === cardKey

    return (
      <article
        key={cardKey}
        onMouseEnter={() => {
          setIsPaused(true)
          if (hasPreview) setHoveredKey(cardKey)
        }}
        onMouseLeave={() => {
          setHoveredKey(null)
        }}
        onClick={(e) => {
          if (e.target.closest('a, button') || !hasPreview) return
          setIsPaused(true)
          setHoveredKey((prev) => (prev === cardKey ? null : cardKey))
        }}
        className="relative w-[240px] sm:w-[300px] h-[168px] sm:h-[188px] shrink-0 bg-[#C6C6C6] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[inset_2px_2px_0px_#FFFFFF,inset_-2px_-2px_0px_#555555,3px_3px_0px_rgba(0,0,0,0.45)] flex flex-col justify-between overflow-hidden select-none transition-transform duration-150 hover:-translate-y-0.5"
      >
        {/* Main Box Content (Big Name + Category) OR Hover Image Preview */}
        <div className="relative flex-1 min-h-0 p-3 sm:p-3.5 flex flex-col justify-between bg-[#D8D0C0]">
          <div className="flex items-center justify-between gap-2">
            <McTag
              rarity={DOMAIN_RARITY[project.category] || 'common'}
              className="text-[8px] sm:text-[9px] px-1.5 py-0"
            >
              {project.category}
            </McTag>
            {hasPreview && (
              <span className="inline-flex items-center gap-1 text-[9px] font-mono text-[#555555]">
                <ImageIcon className="w-3 h-3" />
                <span className="hidden sm:inline">Hover preview</span>
              </span>
            )}
          </div>

          <div className="my-auto py-1">
            <h3 className="font-pixel text-xs sm:text-sm text-[#1E1E1E] leading-snug line-clamp-2">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="font-mono text-[10px] text-[#4A4A4A] line-clamp-1 mt-1">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* Hover Image Overlay (perfect aspect ratio via object-contain, zero distortion) */}
          {hasPreview && (
            <div
              className={`absolute inset-0 bg-[#141414] flex items-center justify-center p-1.5 transition-opacity duration-200 pointer-events-none ${
                showPreview ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                loading="lazy"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-1 left-1.5 px-1.5 py-0.5 bg-[#141414]/85 text-[#FCEE4B] font-pixel text-[8px] border border-[#373737]">
                {project.title}
              </span>
            </div>
          )}
        </div>

        {/* Bottom Actions: Code & Live Demo only */}
        {project.githubUrl || project.liveUrl ? (
          <div className="px-2.5 py-1.5 border-t-2 border-[#555555] bg-[#A8A8A8] flex items-center gap-1.5 shrink-0">
            {project.githubUrl && (
              <McButton
                variant="stone"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-0.5 min-h-[30px] text-[8px] sm:text-[9px] whitespace-nowrap"
              >
                <Github className="w-3 h-3 shrink-0" />
                <span>Code</span>
              </McButton>
            )}
            {project.liveUrl && (
              <McButton
                variant="emerald"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-0.5 min-h-[30px] text-[8px] sm:text-[9px] whitespace-nowrap"
              >
                <ExternalLink className="w-3 h-3 shrink-0" />
                <span>Live Demo</span>
              </McButton>
            )}
          </div>
        ) : (
          <div className="px-2.5 py-1.5 border-t-2 border-[#555555] bg-[#A8A8A8] text-[9px] font-mono text-[#1E1E1E] shrink-0 text-center">
            {project.category} · Architecture Case Study
          </div>
        )}
      </article>
    )
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="w-[100vw] h-svh shrink-0 pt-14 pb-48 sm:pb-20 px-2 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div
        className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-hidden no-scrollbar bg-[#B8945F] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#E2C596,inset_-3px_-3px_0px_#6E512B,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col"
        data-lenis-prevent
      >
        <div className="bg-[#4D361E] px-3 sm:px-4 py-2 border-b-[3px] border-[#3F2D17] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="font-pixel text-[9px] sm:text-[10px] text-[#17DD62] uppercase block truncate">
              03 / Selected Works · {projectsData.length} Systems
            </span>
            <h2 className="font-pixel text-xs sm:text-base text-[#FFFFFF] truncate">
              Projects &amp; Systems
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-[#FCEE4B] shrink-0">
            Hover card for preview · Crafting Hall
          </span>
        </div>

        <div
          className="marquee-container p-2 sm:p-3 bg-[#1E1E24] m-1.5 sm:m-2 border-2 border-[#141414] space-y-2.5 cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false)
            setHoveredKey(null)
          }}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div className="overflow-x-hidden">
            <div
              className="animate-marquee-projects-left flex gap-2.5 sm:gap-3 px-1.5 sm:px-2"
              style={{ animationPlayState: isVisible && isActive && !isPaused ? 'running' : 'paused' }}
            >
              {row1Projects.map((p, idx) => renderCard(p, idx, 'r1'))}
            </div>
          </div>

          <div className="overflow-x-hidden">
            <div
              className="animate-marquee-projects-right flex gap-2.5 sm:gap-3 px-1.5 sm:px-2"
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
