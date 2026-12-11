import React, { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projectsData, skillsData } from '../data/portfolioData'
import ResearchPublication from './ResearchPublication'
import { ExternalLink, Github, Sparkles, BrainCircuit, Code2 } from 'lucide-react'
import McPanel from './mc/McPanel'
import McButton from './mc/McButton'
import McSlot from './mc/McSlot'
import McTag from './mc/McTag'
import McTooltip from './mc/McTooltip'

const DOMAIN_RARITY = {
  'AI / GenAI': 'epic',
  Cloud: 'rare',
  'Full-Stack': 'uncommon',
  'ML & Vision': 'legendary',
  'Data & BI': 'redstone',
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredDomain, setHoveredDomain] = useState(null)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  const domainIcons = [Sparkles, BrainCircuit, Code2]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.05 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  // Split into 2 rows (5 in Row 1, 4 in Row 2)
  const row1Base = projectsData.slice(0, 5)
  const row2Base = projectsData.slice(5)

  const row1Projects = [...row1Base, ...row1Base, ...row1Base]
  const row2Projects = [...row2Base, ...row2Base, ...row2Base]

  const renderProjectCard = (project, idx, keyPrefix) => (
    <article
      key={`${keyPrefix}-${project.id}-${idx}`}
      className="w-[330px] sm:w-[400px] lg:w-[430px] h-[555px] shrink-0 bg-[#C6C6C6] text-[#1E1E1E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#FFFFFF,inset_-3px_-3px_0px_#555555,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col justify-between overflow-hidden group transition-transform duration-150 hover:-translate-y-1 select-none"
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Top Media Slot */}
        <div className="relative h-[165px] sm:h-[175px] w-full shrink-0 overflow-hidden bg-[#141414] border-b-[3px] border-[#1E1E1E] flex items-center justify-center">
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
            <div className="w-full h-full flex items-center justify-center p-4 text-center bg-[#2D2D34]">
              <span className="text-[11px] font-mono text-[#C6C6C6]">
                [Screenshot Slot — {project.title}]
              </span>
            </div>
          )}

          <div className="absolute top-2.5 right-2.5">
            <McTag rarity={DOMAIN_RARITY[project.category] || 'common'}>
              {project.category}
            </McTag>
          </div>
        </div>

        {/* Complete Card Content */}
        <div className="p-4 sm:px-5 sm:py-4 flex flex-col flex-1 justify-between min-h-0">
          <div>
            <McTooltip title={project.title} subtitle={`${project.category} · ${project.subtitle}`}>
              <h3 className="font-pixel text-sm sm:text-base text-[#1E1E1E] leading-snug cursor-help">
                {project.title}
              </h3>
            </McTooltip>
            <p className="text-[11px] font-mono text-[#373737] mt-0.5">
              {project.subtitle}
            </p>

            {project.metric && (
              <p className="mt-2 px-2.5 py-1.5 bg-[#D8D8D8] border-2 border-[#555555] text-[11px] font-mono font-semibold text-[#1E1E1E] leading-snug">
                {project.metric}
              </p>
            )}

            <ul className="mt-2 space-y-1 text-xs text-[#1E1E1E] leading-relaxed">
              {project.bullets.slice(0, 2).map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-1.5">
                  <span className="text-[#3F7024] font-bold mt-0.5 shrink-0">▪</span>
                  <span className="line-clamp-2">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack as Inventory Slots */}
          <div className="mt-2.5 pt-2.5 pb-1 border-t-2 border-[#8B8B8B]">
            <div className="flex flex-wrap gap-1">
              {project.techStack.map((tech) => (
                <McSlot key={tech} className="px-2 py-0.5 text-[10px]">
                  {tech}
                </McSlot>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      {project.githubUrl || project.liveUrl ? (
        <div className="px-4 sm:px-5 py-2.5 border-t-[3px] border-[#555555] bg-[#A8A8A8] flex items-center gap-2.5 shrink-0">
          {project.githubUrl && (
            <McButton
              variant="stone"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1.5 min-h-[40px] text-[11px]"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repo</span>
            </McButton>
          )}
          {project.liveUrl && (
            <McButton
              variant="emerald"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-1.5 min-h-[40px] text-[11px]"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </McButton>
          )}
        </div>
      ) : (
        <div className="px-4 sm:px-5 py-2.5 border-t-[3px] border-[#555555] bg-[#A8A8A8] flex items-center justify-between text-[11px] font-mono text-[#1E1E1E] shrink-0">
          <span>Domain: {project.category}</span>
          <span>Architecture Case Study</span>
        </div>
      )}
    </article>
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-16 sm:py-20 bg-[#1E1E24] border-t-4 border-[#141414] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* Research & Paper Publication Feature */}
        <ResearchPublication />

        {/* Section Header */}
        <div className="pt-8 border-t-2 border-[#373737]">
          <span className="text-xs font-pixel uppercase tracking-wider text-[#17DD62]">
            03 / Selected Works
          </span>
          <h2 className="text-2xl sm:text-4xl font-pixel text-[#FFFFFF] mt-2 drop-shadow-[3px_3px_0px_#141414]">
            Projects &amp; Systems
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#D8D8D8] max-w-2xl">
            9 real-world systems spanning multi-agent AI voice loops, AWS serverless cloud backends, computer vision, and sports/business data intelligence.
          </p>
        </div>
      </div>

      {/* Dual Auto-Scrolling Project Rows */}
      <div
        className="marquee-container relative w-full space-y-2 py-2 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div className="overflow-x-hidden py-3">
          <div
            className="animate-marquee-projects-left flex gap-5 px-4"
            style={{ animationPlayState: isVisible && !isPaused ? 'running' : 'paused' }}
          >
            {row1Projects.map((project, idx) => renderProjectCard(project, idx, 'r1'))}
          </div>
        </div>

        <div className="overflow-x-hidden py-3">
          <div
            className="animate-marquee-projects-right flex gap-5 px-4"
            style={{ animationPlayState: isVisible && !isPaused ? 'running' : 'paused' }}
          >
            {row2Projects.map((project, idx) => renderProjectCard(project, idx, 'r2'))}
          </div>
        </div>
      </div>

      {/* 3 Chest Panels: Skills Grouped by Domain */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t-2 border-[#373737]">
        <div className="mb-8">
          <span className="text-xs font-pixel uppercase tracking-wider text-[#FCEE4B]">
            Full Stack of Tools &amp; Technologies
          </span>
          <h3 className="text-xl sm:text-3xl font-pixel text-[#FFFFFF] mt-2">
            Skills Grouped by Domain
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {skillsData.map((group, gIdx) => {
            const Icon = domainIcons[gIdx % domainIcons.length]
            const isHovered = hoveredDomain === group.category
            return (
              <motion.div
                key={group.category}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: gIdx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                onMouseEnter={() => setHoveredDomain(group.category)}
                onMouseLeave={() => setHoveredDomain(null)}
              >
                <McPanel variant="plank" className="p-5 sm:p-6 h-full flex flex-col justify-between relative overflow-hidden">
                  {/* Chest Lid & Latch Accent */}
                  <div className="flex items-center justify-between pb-3 mb-4 border-b-[3px] border-[#3F2D17]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-[#3F2D17] border-2 border-[#1E1E1E] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#FCEE4B]" />
                      </div>
                      <div>
                        <h4 className="font-pixel text-sm sm:text-base text-[#1E1E1E] leading-tight">
                          {group.category}
                        </h4>
                        {group.tagline && (
                          <p className="text-[11px] font-mono text-[#3F2D17] mt-0.5">
                            {group.tagline}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Pixel Chest Latch */}
                    <div
                      className={`w-4 h-5 bg-[#C6C6C6] border-2 border-[#1E1E1E] transition-transform duration-200 ${
                        isHovered && !prefersReducedMotion ? '-translate-y-1' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Skill Slots */}
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((s) => (
                      <McSlot key={s} className="px-2.5 py-1 text-xs">
                        {s}
                      </McSlot>
                    ))}
                  </div>
                </McPanel>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
