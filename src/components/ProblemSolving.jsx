import React, { useState } from 'react'
import { problemSolvingPlatforms } from '../data/portfolioData'
import { Trophy, ExternalLink, Flame, CheckCircle, Code2, Award, Zap } from 'lucide-react'

export default function ProblemSolving() {
  const [activePlatform, setActivePlatform] = useState(problemSolvingPlatforms[0])

  return (
    <section id="problem-solving" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs font-semibold text-amber-400 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Competitive Programming & Problem Solving</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Daily Algorithmic Rigor & Contests
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Over 727+ problems solved on LeetCode with the 500-Day Streak Badge, alongside weekly contest ratings on CodeChef, Codeforces, AtCoder, and GeeksforGeeks.
          </p>
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {problemSolvingPlatforms.map((p) => (
            <button
              key={p.platform}
              onClick={() => setActivePlatform(p)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                activePlatform.platform === p.platform
                  ? 'bg-gradient-to-r from-amber-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
              type="button"
            >
              {p.platform}
            </button>
          ))}
        </div>

        {/* Active Platform Feature Showcase */}
        <div className="glass-card rounded-2xl bg-slate-900/70 border border-slate-800 p-6 sm:p-8 max-w-5xl mx-auto shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Metadata & Badges */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono font-medium text-amber-400 uppercase tracking-wider">
                    Official Competitive Profile
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-0.5">
                    {activePlatform.platform}
                  </h3>
                  <p className="text-xs font-mono text-slate-400">
                    Handle: @{activePlatform.handle}
                  </p>
                </div>
                <a
                  href={activePlatform.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500"
                >
                  <span>Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Stats highlights box */}
              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-3">
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                  <Award className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{activePlatform.rating}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                  <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                  <span>{activePlatform.solved}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                  <Flame className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{activePlatform.streak}</span>
                </div>
              </div>

              {/* Bullet highlights */}
              <ul className="space-y-2">
                {activePlatform.highlights.map((h, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                    <Zap className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              {/* Badge image if available (e.g. LeetCode 500 days badge) */}
              {activePlatform.badgeImage && (
                <div className="pt-2">
                  <span className="text-[11px] font-mono text-slate-400 block mb-1.5">
                    Milestone Badges (including 500-Day Streak):
                  </span>
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 p-1">
                    <img
                      src={activePlatform.badgeImage}
                      alt={`${activePlatform.platform} milestone badges`}
                      width={1024}
                      height={241}
                      loading="lazy"
                      className="w-full h-auto object-cover rounded-lg"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Platform Heatmap / Rating Graph Snapshot */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner p-1 sm:p-2">
                <img
                  src={activePlatform.image}
                  alt={`${activePlatform.platform} live rating and submission heatmap`}
                  width={1024}
                  height={564}
                  loading="lazy"
                  className="w-full h-auto object-contain rounded-lg max-h-[420px]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 px-1 font-mono">
                <span>Verified submission heatmap & rating progression</span>
                <span>Active 2025–2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
