import React from 'react'
import { skillsData } from '../../data/portfolioData'
import { Sparkles, BrainCircuit, Code2 } from 'lucide-react'
import McPanel from '../mc/McPanel'
import McSlot from '../mc/McSlot'

export default function SkillsStation() {
  const domainIcons = [Sparkles, BrainCircuit, Code2]

  return (
    <section
      id="skills"
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-visible no-scrollbar bg-[#B8945F] border-[3px] border-[#3F2D17] shadow-[inset_3px_3px_0px_#E2C596,inset_-3px_-3px_0px_#6E512B,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#4D361E] px-4 py-2 border-b-[3px] border-[#3F2D17] flex items-center justify-between gap-2">
          <div>
            <span className="font-pixel text-[10px] text-[#FCEE4B] uppercase">
              03 / Crafting Chests · Full Stack of Tools
            </span>
            <h2 className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
              Skills Grouped by Domain
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-[#D4B483]">
            Crafting Hall (3/3)
          </span>
        </div>

        <div className="p-3 sm:p-4 bg-[#1E1E24] m-2 border-2 border-[#141414]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
            {skillsData.map((group, gIdx) => {
              const Icon = domainIcons[gIdx % domainIcons.length]
              return (
                <McPanel key={group.category} variant="plank" hoverLift className="p-3.5 sm:p-4 flex flex-col justify-between">
                  <div className="flex items-center justify-between pb-2 mb-2.5 border-b-2 border-[#3F2D17]">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-[#3F2D17] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#FCEE4B]" />
                      </div>
                      <div>
                        <h3 className="font-pixel text-xs text-[#1E1E1E]">{group.category}</h3>
                        <p className="text-[10px] font-mono text-[#3F2D17]">{group.tagline}</p>
                      </div>
                    </div>
                    <div className="w-3 h-4 bg-[#C6C6C6] border border-[#1E1E1E]" aria-hidden="true" />
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {group.skills.map((s) => (
                      <McSlot key={s} className="px-2 py-0.5 text-[10px]">
                        {s}
                      </McSlot>
                    ))}
                  </div>
                </McPanel>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
