import React from 'react'
import { researchProject } from '../data/portfolioData'
import { FileText, CheckCircle2, Sparkles } from 'lucide-react'
import McPanel from './mc/McPanel'
import McTag from './mc/McTag'
import McBar from './mc/McBar'
import McSlot from './mc/McSlot'

export default function ResearchPublication() {
  const barSegments = [10, 8, 9, 7]

  return (
    <div className="mb-14">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-pixel uppercase tracking-wider text-[#FCEE4B] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>Research &amp; Paper Publication</span>
          </span>
          <h3 className="text-xl sm:text-3xl font-pixel text-[#FFFFFF] mt-2 drop-shadow-[2px_2px_0px_#141414]">
            Academic Research &amp; Publications
          </h3>
        </div>
        <McTag rarity="legendary" className="py-1 px-3">
          <Sparkles className="w-3 h-3" />
          <span>Targeting CVPR / IEEE</span>
        </McTag>
      </div>

      {/* Rare Legendary Item Panel */}
      <McPanel variant="legendary" className="p-5 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <McTag rarity="epic">{researchProject.type}</McTag>
              <McTag rarity="rare">{researchProject.period}</McTag>
            </div>

            <h4 className="text-lg sm:text-2xl font-pixel text-[#FCEE4B] leading-snug">
              {researchProject.title}
            </h4>

            <div className="text-xs sm:text-sm text-[#E5E5E5] space-y-1 font-mono">
              <div>
                <strong className="text-[#4AEDD9]">Role:</strong> {researchProject.role} ·{' '}
                <strong className="text-[#4AEDD9]">Faculty Guide:</strong> {researchProject.guide} ({researchProject.institution})
              </div>
              <div className="text-xs text-[#C6C6C6]">
                <strong className="text-[#17DD62]">Status:</strong> {researchProject.status}
              </div>
            </div>

            {/* 4 Segmented Benchmark Bars */}
            {researchProject.highlights && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {researchProject.highlights.map((item, idx) => (
                  <div
                    key={item.label}
                    className="p-2.5 bg-[#2D2D34] border-2 border-[#443266] flex flex-col justify-between"
                  >
                    <span className="text-[10px] font-mono text-[#C6C6C6] uppercase">
                      {item.label}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
                        {item.value}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#17DD62]">
                        {item.delta}
                      </span>
                    </div>
                    <McBar
                      segments={10}
                      filled={barSegments[idx % barSegments.length]}
                      color="#4AEDD9"
                      height="h-1.5"
                      className="mt-2"
                    />
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs sm:text-sm text-[#E5E5E5] leading-relaxed">
              {researchProject.description}
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-[#F5F5F5]">
              {researchProject.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#17DD62] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Tech Stack Slots */}
            <div className="pt-2">
              <span className="text-[11px] font-pixel text-[#FCEE4B] block mb-2">
                Research Tech Stack:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {researchProject.techStack.map((tech) => (
                  <McSlot key={tech} className="px-2 py-1 text-[10px]">
                    {tech}
                  </McSlot>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 space-y-3">
            <div className="border-2 border-[#FCEE4B] bg-[#141414] p-1.5">
              <img
                src={researchProject.images[0]}
                alt="Dual-branch architecture: SAM-Road++ Quadratic Bezier Curve Module and SegEarth-OV Semantic Fusion"
                width={1024}
                height={571}
                loading="lazy"
                className="w-full h-auto"
              />
            </div>
            <div className="border-2 border-[#4AEDD9] bg-[#FFFFFF] p-1.5">
              <img
                src={researchProject.images[1]}
                alt="SAM-Road++ with Bezier complete road graph extraction output"
                width={947}
                height={1024}
                loading="lazy"
                className="w-full h-auto max-h-[360px] object-contain mx-auto"
              />
            </div>
            <p className="text-[11px] font-mono text-[#D8D8D8] text-center">
              Dual-branch architecture → Extracted curvature-aware topological road graph
            </p>
          </div>
        </div>
      </McPanel>
    </div>
  )
}
