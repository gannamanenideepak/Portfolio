import React from 'react'
import { researchProject } from '../data/portfolioData'
import { FileText, CheckCircle2, Trophy, Layers, Sparkles } from 'lucide-react'

export default function ResearchPublication() {
  return (
    <div className="mb-16">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70] flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>Research & Paper Publication</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-serif font-black text-[#504027] mt-1">
            Academic Research & Publications
          </h3>
        </div>
        <span className="hidden sm:inline-block px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#FCCEAB] text-[#504027] border border-[#AA817E]/50">
          Targeting CVPR / IEEE
        </span>
      </div>

      <div className="warm-card rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Narrative & Metrics */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-bold bg-[#FBEED2] text-[#504027] border border-[#AA817E]/50">
                {researchProject.type}
              </span>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold bg-[#FBEED2] text-[#504027] border border-[#AA817E]/30">
                {researchProject.period}
              </span>
            </div>

            <h4 className="text-xl sm:text-2xl font-serif font-bold text-[#504027] leading-tight">
              {researchProject.title}
            </h4>

            <div className="text-xs sm:text-sm font-medium text-[#504027]/90 space-y-1">
              <div>
                <span className="font-bold">Role:</span> {researchProject.role} · <span className="font-bold">Faculty Guide:</span> {researchProject.guide} ({researchProject.institution})
              </div>
              <div className="text-xs font-mono text-[#504027]/80">
                <span className="font-bold">Status:</span> {researchProject.status}
              </div>
            </div>

            {/* Compact 4-Metric Benchmark Strip (instead of raw table) */}
            {researchProject.highlights && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {researchProject.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-2.5 rounded-xl bg-[#FBEED2] border border-[#AA817E]/50 flex flex-col justify-between"
                  >
                    <span className="text-[10px] font-mono text-[#504027]/75 uppercase tracking-wide">
                      {item.label}
                    </span>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="font-serif font-black text-base sm:text-lg text-[#504027]">
                        {item.value}
                      </span>
                      <span className="text-[10px] font-mono font-bold text-[#A19D70]">
                        {item.delta}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs sm:text-sm text-[#504027]/90 leading-relaxed">
              {researchProject.description}
            </p>

            <ul className="space-y-2 text-xs sm:text-sm text-[#504027]/90">
              {researchProject.bullets.map((b, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#A19D70] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            {/* Tech chips */}
            <div className="pt-2">
              <span className="text-[11px] font-mono font-bold text-[#504027]/80 block mb-2">
                Research Tech Stack:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {researchProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#FBEED2] text-[#504027] border border-[#AA817E]/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5 space-y-3">
            <div className="rounded-xl overflow-hidden border border-[#AA817E] bg-[#FBEED2] p-1.5 shadow-sm">
              <img
                src={researchProject.images[0]}
                alt="Dual-branch architecture: SAM-Road++ Quadratic Bezier Curve Module and SegEarth-OV Semantic Fusion"
                width={1024}
                height={571}
                loading="lazy"
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#AA817E] bg-[#FBEED2] p-1.5 shadow-sm">
              <img
                src={researchProject.images[1]}
                alt="SAM-Road++ with Bezier complete road graph extraction output"
                width={947}
                height={1024}
                loading="lazy"
                className="w-full h-auto max-h-[360px] object-contain mx-auto rounded-lg bg-white"
              />
            </div>
            <p className="text-[11px] font-mono text-[#504027]/75 text-center">
              Dual-branch architecture → Extracted curvature-aware topological road graph
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
