import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { educationData, certificationsData } from '../data/portfolioData'
import { GraduationCap, BookOpen, Check, Award } from 'lucide-react'
import McPanel from './mc/McPanel'
import McTag from './mc/McTag'

export default function Studies() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="studies"
      className="py-16 sm:py-20 bg-[#593D29] border-t-4 border-[#3F7024] relative overflow-hidden"
    >
      {/* Village Cobblestone Accent Band */}
      <div aria-hidden="true" className="h-3 w-full mc-tex-stone border-y-2 border-[#1E1E1E] mb-12" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <span className="text-xs font-pixel uppercase tracking-wider text-[#FCEE4B]">
            01 / Academic &amp; Technical Formation
          </span>
          <h2 className="text-2xl sm:text-4xl font-pixel text-[#FFFFFF] mt-2 drop-shadow-[3px_3px_0px_#1E1E1E]">
            Studies &amp; Structured Learning
          </h2>
          <p className="font-mono text-xs text-[#D4B483] mt-1">
            Biome: Village Outpost
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Formal Studies Cards (Oak Plank Village Panels) */}
          <div className="lg:col-span-7 space-y-5">
            <h3 className="text-sm sm:text-base font-pixel text-[#F5F5F5] flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#FCEE4B]" />
              <span>Degree &amp; Schooling</span>
            </h3>

            {educationData.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
              >
                <McPanel variant="plank" hoverLift className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h4 className="text-base sm:text-lg font-pixel text-[#1E1E1E] leading-snug">
                      {edu.degree}
                    </h4>
                    <McTag rarity="dark">{edu.period}</McTag>
                  </div>

                  <div className="text-sm font-semibold text-[#1E1E1E] mb-2">
                    {edu.institution}
                  </div>

                  <McTag rarity="legendary" className="mb-2">
                    {edu.score}
                  </McTag>

                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#1E1E1E] mt-2">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="text-[#3F7024] font-bold text-base leading-none">▪</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </McPanel>
              </motion.div>
            ))}
          </div>

          {/* Certifications & Additional Learning (Achievement-Style Card) */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="text-sm sm:text-base font-pixel text-[#F5F5F5] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#4AEDD9]" />
              <span>Continuous Specialization</span>
            </h3>

            {certificationsData.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <McPanel variant="deepslate" hoverLift className="p-5 sm:p-6 border-[#FCEE4B]">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b-2 border-[#373737]">
                    <Award className="w-5 h-5 text-[#FCEE4B] shrink-0" />
                    <span className="font-pixel text-[11px] text-[#FCEE4B] uppercase">
                      Achievement Unlocked
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="text-base sm:text-lg font-pixel text-[#FFFFFF]">
                      {cert.title}
                    </h4>
                    <McTag rarity="rare">{cert.period}</McTag>
                  </div>

                  <p className="text-xs sm:text-sm text-[#D8D8D8] mb-4 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="text-xs font-pixel uppercase text-[#17DD62] mb-2.5">
                    Completed Focus Areas:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#F5F5F5]">
                    {cert.modules.map((m, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#17DD62] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </McPanel>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
