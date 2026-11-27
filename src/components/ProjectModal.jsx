import React, { useState, useEffect } from 'react'
import { X, ExternalLink, Github, ChevronLeft, ChevronRight, CheckCircle2, Trophy, Layers } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ProjectModal({ project, onClose }) {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') nextSlide()
      if (e.key === 'ArrowLeft') prevSlide()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [currentSlide, project])

  if (!project) return null

  const images = project.images && project.images.length > 0 ? project.images : [project.thumbnail]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
    >
      {/* Flat backdrop (no blur) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#504027]/70"
      />

      {/* Modal Dialog Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FBEED2] border-2 border-[#504027] rounded-2xl shadow-2xl overflow-hidden z-10 text-[#504027]"
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#AA817E]/40 bg-[#FCCEAB] shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-[#FBEED2] text-[#504027] border border-[#AA817E]/40">
                {project.category}
              </span>
              <h2 id="modal-title" className="text-xl font-serif font-black text-[#504027]">
                {project.title}
              </h2>
            </div>
            <p className="text-xs text-[#504027]/80 mt-0.5">{project.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-[#FBEED2] hover:bg-[#504027] text-[#504027] hover:text-[#FBEED2] border border-[#AA817E]/50 flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#504027]"
            aria-label="Close dialog"
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          {/* Carousel Showcase */}
          <div className="relative rounded-xl overflow-hidden border border-[#AA817E] bg-[#504027]/10 aspect-video flex items-center justify-center">
            <img
              src={images[currentSlide]}
              alt={`${project.title} preview slide ${currentSlide + 1}`}
              className="w-full h-full object-contain"
              width={1200}
              height={675}
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#504027] text-[#FBEED2] flex items-center justify-center transition-all focus-visible:ring-2 focus-visible:ring-[#504027]"
                  aria-label="Previous slide"
                  type="button"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#504027] text-[#FBEED2] flex items-center justify-center transition-all focus-visible:ring-2 focus-visible:ring-[#504027]"
                  aria-label="Next slide"
                  type="button"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#504027] px-3 py-1 rounded-full text-[#FBEED2]">
                  {images.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        idx === currentSlide ? 'bg-[#FCCEAB] w-4' : 'bg-[#FBEED2]/60'
                      }`}
                      aria-label={`Jump to slide ${idx + 1}`}
                      type="button"
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Metric Highlight */}
          {project.metric && (
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FCCEAB] border border-[#AA817E] text-[#504027]">
              <Trophy className="w-5 h-5 text-[#504027] shrink-0" />
              <div className="text-xs sm:text-sm font-medium">
                <span className="font-bold font-serif">Key Result:</span> {project.metric}
              </div>
            </div>
          )}

          {/* Narrative Overview */}
          <div>
            <h3 className="text-sm font-bold font-serif uppercase tracking-wider text-[#504027] mb-2">
              System Overview
            </h3>
            <p className="text-xs sm:text-sm text-[#504027] leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Engineering Highlights */}
          <div>
            <h3 className="text-sm font-bold font-serif uppercase tracking-wider text-[#504027] mb-2.5">
              Engineering Details
            </h3>
            <ul className="space-y-2">
              {project.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#504027]">
                  <CheckCircle2 className="w-4 h-4 text-[#A19D70] shrink-0 mt-0.5" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Chips */}
          <div>
            <h3 className="text-sm font-bold font-serif uppercase tracking-wider text-[#504027] mb-2.5 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#504027]" />
              <span>Technologies</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-mono font-medium bg-[#FCCEAB] text-[#504027] border border-[#AA817E]/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-3.5 border-t border-[#AA817E]/40 bg-[#FCCEAB] shrink-0">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border-2 border-[#504027] text-[#504027] hover:bg-[#504027] hover:text-[#FBEED2] transition-colors focus-visible:ring-2 focus-visible:ring-[#504027]"
            >
              <Github className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/90 transition-all focus-visible:ring-2 focus-visible:ring-[#504027]"
            >
              <span>Live Deployment</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </motion.div>
    </div>
  )
}
