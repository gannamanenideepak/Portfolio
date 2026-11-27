import React from 'react'
import { educationData, certificationsData } from '../data/portfolioData'
import { GraduationCap, BookOpen, Check } from 'lucide-react'

export default function Studies() {
  return (
    <section id="studies" className="py-16 sm:py-20 border-t border-[#AA817E]/30 bg-[#FCCEAB]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70]">
            01 / Academic & Technical Formation
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#504027] mt-1">
            Studies & Structured Learning
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Formal Studies Cards */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-base font-bold font-serif text-[#504027] flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-[#504027]" />
              <span>Degree & Schooling</span>
            </h3>

            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="warm-card rounded-2xl p-6 relative overflow-hidden"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h4 className="text-lg font-bold font-serif text-[#504027]">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-[#FBEED2] text-[#504027] border border-[#AA817E]/40">
                    {edu.period}
                  </span>
                </div>

                <div className="text-sm font-medium text-[#504027]/90 mb-1">
                  {edu.institution}
                </div>

                <div className="text-xs font-mono font-bold text-[#504027] bg-[#FBEED2]/70 inline-block px-2 py-0.5 rounded border border-[#AA817E]/30 mb-2">
                  {edu.score}
                </div>

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#504027]/90 mt-2">
                    {edu.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="text-[#A19D70] font-bold text-base leading-none">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {/* Certifications & Additional Learning */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-base font-bold font-serif text-[#504027] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#504027]" />
              <span>Continuous Specialization</span>
            </h3>

            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="warm-card rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-bold font-serif text-[#504027]">
                    {cert.title}
                  </h4>
                  <span className="text-xs font-mono text-[#504027]/80">
                    {cert.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#504027]/90 mb-4 leading-relaxed">
                  {cert.description}
                </p>

                <div className="text-xs font-mono font-bold uppercase text-[#504027]/80 mb-2">
                  Completed Focus Areas:
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-[#504027]/90">
                  {cert.modules.map((m, mIdx) => (
                    <li key={mIdx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#A19D70] shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
