import React from 'react'
import { linkedInStreaks } from '../data/portfolioData'
import { Flame, Clock, Sparkles } from 'lucide-react'

export default function Streaks() {
  return (
    <section id="streaks" className="py-20 relative z-10 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-semibold text-rose-400 mb-3">
            <Flame className="w-3.5 h-3.5" />
            <span>Unbroken Daily Consistency</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Daily Logic & Problem-Solving Streaks
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            A reflection of relentless daily discipline, pattern recognition, and speed across LinkedIn's algorithmic puzzles — sustained across hundreds of consecutive days.
          </p>
        </div>

        {/* Streaks Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {linkedInStreaks.map((item) => (
            <div
              key={item.game}
              className="glass-card rounded-2xl bg-slate-900/60 border border-slate-800/80 p-4 flex flex-col justify-between overflow-hidden group hover:border-slate-700"
            >
              <div>
                {/* Image card preview */}
                <div className="aspect-square rounded-xl overflow-hidden bg-black/40 border border-slate-800/80 mb-3.5 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={`${item.game} win streak preview`}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    {item.game}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-amber-400 font-mono">
                    <Clock className="w-3 h-3" />
                    <span>{item.time}</span>
                  </span>
                </div>

                <div className="mt-2 text-2xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                  {item.streak}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {item.subtitle}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>Verified Streak</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Active
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
