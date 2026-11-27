import React from 'react'
import { educationData, certificationsData } from '../data/portfolioData'
import { GraduationCap, Award, BookOpen, CheckCircle2 } from 'lucide-react'

export default function Education() {
  return (
    <section id="education" className="py-20 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-400 mb-3">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background & Continuous Learning</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Education & Certifications
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Rigorous undergraduate foundation in Computer Science & Engineering coupled with industry-aligned continuous learning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Education Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
              <span>Formal Education</span>
            </h3>

            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                  <h4 className="text-base font-bold text-white">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-mono font-medium text-indigo-400 bg-indigo-950/50 border border-indigo-800/60 px-2.5 py-0.5 rounded-full">
                    {edu.period}
                  </span>
                </div>
                <div className="text-xs sm:text-sm text-teal-400 font-medium mb-1">
                  {edu.institution}
                </div>
                <div className="text-xs font-mono font-bold text-amber-400 mb-3">
                  {edu.score}
                </div>

                <ul className="space-y-1.5 text-xs text-slate-300">
                  {edu.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-indigo-400 font-bold">•</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Certifications & Additional Learning */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
              <BookOpen className="w-5 h-5 text-teal-400" />
              <span>Structured Training & Specializations</span>
            </h3>

            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 sm:p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-base font-bold text-white">
                    {cert.title}
                  </h4>
                  <span className="text-xs font-mono text-teal-400">
                    {cert.period}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  {cert.description}
                </p>

                <div className="text-xs font-mono font-semibold uppercase text-slate-400 mb-2">
                  Specialized Modules Completed:
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {cert.modules.map((m, mIdx) => (
                    <li key={mIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Hackathon spotlight card */}
            <div className="glass-card rounded-2xl bg-gradient-to-br from-indigo-950/40 via-slate-900/60 to-slate-900/60 border border-indigo-500/30 p-5">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs mb-2">
                <Award className="w-4 h-4" />
                <span>Hackathon Recognition</span>
              </div>
              <h4 className="text-sm font-bold text-white mb-1">
                AI For Good Hackathon 2.0
              </h4>
              <p className="text-xs text-slate-300">
                Blend, Hyderabad (June 2026). Participated in collaborative software and computer vision problem-solving solving humanitarian challenges with applied AI.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
