import React from 'react'
import { skillsData } from '../data/portfolioData'
import {
  Brain,
  Mic,
  Eye,
  Cloud,
  Code,
  BarChart3,
  Database,
  Cpu,
  Sparkles
} from 'lucide-react'

export default function Skills() {
  const iconMap = {
    Brain: <Brain className="w-5 h-5 text-indigo-400" />,
    Mic: <Mic className="w-5 h-5 text-rose-400" />,
    Eye: <Eye className="w-5 h-5 text-teal-400" />,
    Cloud: <Cloud className="w-5 h-5 text-sky-400" />,
    Code: <Code className="w-5 h-5 text-emerald-400" />,
    BarChart3: <BarChart3 className="w-5 h-5 text-amber-400" />,
    Database: <Database className="w-5 h-5 text-purple-400" />
  }

  return (
    <section id="skills" className="py-20 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-xs font-semibold text-teal-400 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Comprehensive Technical Repertoire</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Engineering & Algorithmic Stack
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            End-to-end expertise across modern artificial intelligence paradigms, serverless cloud architecture, full-stack systems, and core computer science foundations.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {skillsData.map((group) => (
            <div
              key={group.category}
              className="glass-card rounded-2xl bg-slate-900/60 border border-slate-800/80 p-6 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <span className="p-2.5 rounded-xl bg-slate-800/90 border border-slate-700/70">
                    {iconMap[group.icon]}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {group.category}
                  </h3>
                </div>

                {/* Chips */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-800/70 text-slate-300 border border-slate-700/60 hover:border-indigo-500/50 hover:text-white transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
