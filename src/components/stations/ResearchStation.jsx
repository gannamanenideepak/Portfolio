import React from 'react'
import { researchProject } from '../../data/portfolioData'
import { FileText, CheckCircle2, Sparkles } from 'lucide-react'
import McPanel from '../mc/McPanel'
import McTag from '../mc/McTag'
import McBar from '../mc/McBar'
import McSlot from '../mc/McSlot'

export default function ResearchStation() {
  const barSegments = [10, 8, 9, 7]

  return (
    <section
      id="research"
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-visible no-scrollbar" data-lenis-prevent>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-pixel uppercase text-[#FCEE4B] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>03 / Research &amp; Paper Publication</span>
            </span>
            <h2 className="text-base sm:text-2xl font-pixel text-[#FFFFFF] drop-shadow-[2px_2px_0px_#141414]">
              Academic Research &amp; Publications
            </h2>
          </div>
          <McTag rarity="legendary" className="py-0.5 px-2.5 text-[10px]">
            <Sparkles className="w-3 h-3" />
            <span>Targeting CVPR / IEEE</span>
          </McTag>
        </div>

        <McPanel variant="legendary" className="p-3.5 sm:p-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <McTag rarity="epic">{researchProject.type}</McTag>
                <McTag rarity="rare">{researchProject.period}</McTag>
              </div>

              <h3 className="text-sm sm:text-lg font-pixel text-[#FCEE4B] leading-snug">
                {researchProject.title}
              </h3>

              <div className="text-[11px] font-mono text-[#E5E5E5]">
                <strong className="text-[#4AEDD9]">Role:</strong> {researchProject.role} ·{' '}
                <strong className="text-[#4AEDD9]">Faculty Guide:</strong> {researchProject.guide} ({researchProject.institution})
              </div>

              {/* 4 Segmented Benchmark Bars */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {researchProject.highlights.map((item, idx) => (
                  <div key={item.label} className="p-2 bg-[#2D2D34] border border-[#443266]">
                    <span className="text-[9px] font-mono text-[#C6C6C6] uppercase">{item.label}</span>
                    <div className="flex items-baseline gap-1 mt-0.5">
                      <span className="font-pixel text-xs text-[#FFFFFF]">{item.value}</span>
                      <span className="text-[9px] font-mono font-bold text-[#17DD62]">{item.delta}</span>
                    </div>
                    <McBar
                      segments={10}
                      filled={barSegments[idx % barSegments.length]}
                      color="#4AEDD9"
                      height="h-1.5"
                      className="mt-1"
                    />
                  </div>
                ))}
              </div>

              <p className="text-[11px] sm:text-xs text-[#E5E5E5] leading-snug">
                {researchProject.description}
              </p>

              <ul className="space-y-1 text-[11px] text-[#F5F5F5]">
                {researchProject.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#17DD62] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1 pt-1">
                {researchProject.techStack.map((tech) => (
                  <McSlot key={tech} className="px-2 py-0.5 text-[9px]">
                    {tech}
                  </McSlot>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2">
              <div className="border-2 border-[#FCEE4B] bg-[#141414] p-1">
                <img
                  src={researchProject.images[0]}
                  alt="Dual-branch architecture: SAM-Road++ Quadratic Bezier Curve Module and SegEarth-OV Semantic Fusion"
                  width={1024}
                  height={571}
                  loading="lazy"
                  className="w-full max-h-[150px] object-contain mx-auto"
                />
              </div>
              <div className="border-2 border-[#4AEDD9] bg-[#FFFFFF] p-1">
                <img
                  src={researchProject.images[1]}
                  alt="SAM-Road++ with Bezier complete road graph extraction output"
                  width={947}
                  height={1024}
                  loading="lazy"
                  className="w-full max-h-[180px] object-contain mx-auto"
                />
              </div>
            </div>
          </div>
        </McPanel>
      </div>
    </section>
  )
}
