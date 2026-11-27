import React, { useState, useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projectsData, skillsData } from '../data/portfolioData'
import ResearchPublication from './ResearchPublication'
import { ExternalLink, Github, Sparkles, BrainCircuit, Code2 } from 'lucide-react'

export default function Projects() {
  const prefersReducedMotion = useReducedMotion()
  const [isPaused, setIsPaused] = useState(false)
  const [hoveredDomain, setHoveredDomain] = useState(null)
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  const domainIcons = [Sparkles, BrainCircuit, Code2]

  // Pause marquee when off-screen to preserve CPU & buttery smoothness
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

  // Duplicate 3x for seamless infinite looping
  const row1Projects = [...row1Base, ...row1Base, ...row1Base]
  const row2Projects = [...row2Base, ...row2Base, ...row2Base]

  const renderProjectCard = (project, idx, keyPrefix) => (
    <article
      key={`${keyPrefix}-${project.id}-${idx}`}
      className="w-[330px] sm:w-[400px] lg:w-[430px] h-[545px] sm:h-[555px] shrink-0 warm-card rounded-2xl flex flex-col justify-between overflow-hidden group shadow-sm hover:shadow-md transition-all select-none"
    >
      <div className="flex flex-col flex-1 min-h-0">
        {/* Top Media Area: Ready for real project screenshots */}
        <div className="relative h-[160px] sm:h-[175px] w-full shrink-0 overflow-hidden bg-[#FBEED2] border-b border-[#AA817E]/50 flex items-center justify-center">
          {project.hasRealScreenshot && project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={`${project.title} screenshot`}
              width={860}
              height={350}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-[#FCCEAB]/25">
              <span className="text-[11px] font-mono text-[#504027]/60 tracking-wider">
                [Screenshot Slot — {project.title}]
              </span>
            </div>
          )}

          {/* Domain Badge */}
          <div className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-[#FBEED2] text-[#504027] border border-[#AA817E]/60 shadow-xs">
            {project.category}
          </div>
        </div>

        {/* Complete Self-Contained Card Content */}
        <div className="p-4 sm:px-5 sm:py-4 flex flex-col flex-1 justify-between min-h-0">
          <div>
            <h3 className="font-serif font-bold text-lg text-[#504027] leading-snug">
              {project.title}
            </h3>
            <p className="text-[11px] font-mono text-[#504027]/75 mt-0.5">
              {project.subtitle}
            </p>

            {/* Key Highlight / Metric */}
            {project.metric && (
              <p className="mt-2 px-2.5 py-1.5 rounded-lg bg-[#FBEED2]/80 border border-[#AA817E]/30 text-[11px] font-medium text-[#504027] leading-snug">
                {project.metric}
              </p>
            )}

            {/* Short Complete Summary */}
            <ul className="mt-2 space-y-1 text-xs text-[#504027]/90 leading-relaxed">
              {project.bullets.slice(0, 2).map((bullet, bIdx) => (
                <li key={bIdx} className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A19D70] mt-1.5 shrink-0" />
                  <span className="line-clamp-2">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Complete Tech Stack Chips */}
          <div className="mt-2.5 pt-2.5 pb-1 border-t border-[#AA817E]/25">
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-[#FBEED2] text-[#504027] border border-[#AA817E]/35"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer: Direct GitHub Repo & Live Demo buttons (whichever exist) */}
      {(project.githubUrl || project.liveUrl) ? (
        <div className="px-4 sm:px-5 py-3 border-t border-[#AA817E]/40 bg-[#FBEED2]/70 flex items-center gap-2.5 shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FCCEAB] hover:bg-[#504027] text-[#504027] hover:text-[#FBEED2] border border-[#AA817E]/60 transition-colors text-xs font-mono font-semibold"
              aria-label={`GitHub repo for ${project.title}`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Repo</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/85 transition-colors text-xs font-mono font-semibold"
              aria-label={`Live demo for ${project.title}`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      ) : (
        <div className="px-4 sm:px-5 py-3 border-t border-[#AA817E]/40 bg-[#FBEED2]/70 flex items-center justify-between text-[11px] font-mono text-[#504027]/70 shrink-0">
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
      className="py-16 sm:py-20 border-t border-[#AA817E]/30 bg-[#FCCEAB]/20 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        {/* Research & Paper Publication Feature */}
        <ResearchPublication />

        {/* Section Header for Standard Projects */}
        <div className="pt-8 border-t border-[#AA817E]/30">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70]">
            03 / Selected Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#504027] mt-1">
            Projects & Systems
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#504027]/90 max-w-2xl">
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
        {/* Row 1: 5 projects scrolling LEFT */}
        <div className="overflow-x-hidden py-3">
          <div
            className="animate-marquee-projects-left flex gap-5 px-4"
            style={{
              animationPlayState: isVisible && !isPaused ? 'running' : 'paused',
            }}
          >
            {row1Projects.map((project, idx) => renderProjectCard(project, idx, 'r1'))}
          </div>
        </div>

        {/* Row 2: 5 projects scrolling RIGHT */}
        <div className="overflow-x-hidden py-3">
          <div
            className="animate-marquee-projects-right flex gap-5 px-4"
            style={{
              animationPlayState: isVisible && !isPaused ? 'running' : 'paused',
            }}
          >
            {row2Projects.map((project, idx) => renderProjectCard(project, idx, 'r2'))}
          </div>
        </div>
      </div>

      {/* Interactive Animated Skills Matrix */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-[#AA817E]/30">
        <div className="mb-8">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70]">
            Full Stack of Tools & Technologies
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#504027] mt-1">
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
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: gIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                onMouseEnter={() => setHoveredDomain(group.category)}
                onMouseLeave={() => setHoveredDomain(null)}
                className="relative warm-card rounded-2xl p-6 overflow-hidden flex flex-col justify-between group"
              >
                {/* Animated Rotating Corner Ring */}
                <svg
                  aria-hidden="true"
                  className={`absolute -right-8 -top-8 w-28 h-28 text-[#AA817E]/25 pointer-events-none ${
                    prefersReducedMotion ? '' : 'animate-spin-slow'
                  }`}
                  viewBox="0 0 100 100"
                  fill="none"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="5 7"
                  />
                </svg>

                <div>
                  {/* Card Header */}
                  <div className="flex items-start gap-2.5 mb-4 relative z-10">
                    <motion.div
                      animate={
                        isHovered && !prefersReducedMotion
                          ? { rotate: [0, -8, 8, 0], scale: 1.08 }
                          : { rotate: 0, scale: 1 }
                      }
                      transition={{ duration: 0.45 }}
                      className="w-9 h-9 rounded-xl bg-[#FBEED2] border border-[#AA817E]/60 flex items-center justify-center text-[#504027] shrink-0 shadow-xs"
                    >
                      <Icon className="w-4 h-4 text-[#A19D70]" />
                    </motion.div>
                    <div>
                      <h4 className="font-serif font-bold text-base sm:text-lg text-[#504027] leading-tight">
                        {group.category}
                      </h4>
                      {group.tagline && (
                        <p className="text-[11px] font-mono text-[#504027]/70 mt-0.5">
                          {group.tagline}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Animated Accent Progress Bar */}
                  <div className="w-full h-0.5 bg-[#AA817E]/25 rounded-full mb-4 overflow-hidden">
                    <motion.div
                      initial={{ width: '35%' }}
                      animate={{ width: isHovered ? '100%' : '35%' }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-[#504027] rounded-full"
                    />
                  </div>

                  {/* Interactive Staggered Skill Pills */}
                  <div className="flex flex-wrap gap-1.5 relative z-10">
                    {group.skills.map((s, sIdx) => (
                      <motion.span
                        key={s}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.25, delay: Math.min(sIdx * 0.02, 0.35) }}
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : { scale: 1.06, y: -2 }
                        }
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#FBEED2] hover:bg-[#504027] text-[#504027] hover:text-[#FBEED2] border border-[#AA817E]/45 transition-colors cursor-default shadow-xs"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
