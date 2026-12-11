import React from 'react'
import { educationData, certificationsData } from '../../data/portfolioData'
import { GraduationCap, BookOpen, Check, Award } from 'lucide-react'
import McTag from '../mc/McTag'

export default function StudiesStation({ timeMode = 'day' }) {
  const isNight = timeMode === 'night'

  return (
    <section
      id="studies"
      className="w-[100vw] h-screen shrink-0 pt-14 sm:pt-16 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      {/* Village Wooden House Panel */}
      <div className="max-w-5xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-148px)] bg-[#B8945F] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#E2C596,inset_-3px_-3px_0px_#6E512B,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col overflow-hidden" data-lenis-prevent>
        {/* Dark Oak Header */}
        <div className="bg-[#4D361E] px-4 py-2.5 border-b-[3px] border-[#3F2D17] flex items-center justify-between gap-2 shrink-0">
          <div>
            <span className="font-pixel text-[10px] text-[#FCEE4B] uppercase">
              01 / Academic &amp; Technical Formation
            </span>
            <h2 className="font-pixel text-sm sm:text-lg text-[#FFFFFF]">
              Studies &amp; Structured Learning
            </h2>
          </div>
          {isNight && (
            <span className="w-3 h-4 bg-[#FCEE4B] border border-[#E53935] animate-torch shrink-0" title="Torch lit" />
          )}
        </div>

        {/* Cream Book-Paper Scrollable Interior */}
        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
          className="flex-1 overflow-y-auto no-scrollbar p-3 sm:p-5 bg-[#F5EAD4] m-2 border-2 border-[#C9AE82]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Formal Studies */}
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-xs sm:text-sm font-pixel text-[#3F2D17] flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>Degree &amp; Schooling</span>
              </h3>

              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-[#E8D5B5] border-2 border-[#8A673B] p-3.5 shadow-[2px_2px_0px_rgba(0,0,0,0.2)]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-xs sm:text-sm font-pixel text-[#1E1E1E]">
                      {edu.degree}
                    </h4>
                    <McTag rarity="dark">{edu.period}</McTag>
                  </div>
                  <div className="text-xs font-semibold text-[#3F2D17] mb-1.5">
                    {edu.institution}
                  </div>
                  <McTag rarity="legendary">{edu.score}</McTag>
                  {edu.highlights && edu.highlights.length > 0 && (
                    <ul className="space-y-1 text-xs text-[#1E1E1E] mt-2">
                      {edu.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-1.5">
                          <span className="text-[#3F7024] font-bold">▪</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Certification Achievement Card */}
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-xs sm:text-sm font-pixel text-[#3F2D17] flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>Continuous Specialization</span>
              </h3>

              {certificationsData.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#FCEE4B] p-4 shadow-[3px_3px_0px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-[#555555]">
                    <Award className="w-4 h-4 text-[#FCEE4B]" />
                    <span className="font-pixel text-[10px] text-[#FCEE4B]">
                      ACHIEVEMENT UNLOCKED
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="font-pixel text-sm text-[#FFFFFF]">{cert.title}</h4>
                    <McTag rarity="rare">{cert.period}</McTag>
                  </div>
                  <p className="text-xs text-[#D8D8D8] mb-3 leading-relaxed">
                    {cert.description}
                  </p>
                  <div className="text-[10px] font-pixel text-[#17DD62] mb-2 uppercase">
                    Completed Focus Areas:
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#F5F5F5]">
                    {cert.modules.map((m, mIdx) => (
                      <li key={mIdx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#17DD62] shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
