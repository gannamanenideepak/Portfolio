import React from 'react'
import { personalInfo } from '../data/portfolioData'
import { Github, ExternalLink, GitBranch, Star, GitFork, GitCommit } from 'lucide-react'

export default function GitHubSection() {
  const pinnedRepos = [
    {
      name: "tri-voice-agents",
      description: "Real-time multimodal voice AI platform running LangGraph ReAct agents with AssemblyAI, Gemini, and Murf Falcon.",
      language: "Python",
      langColor: "bg-blue-400",
      url: "https://github.com/gannamanenideepak/tri-voice-agents"
    },
    {
      name: "Pathfinder-Triagent",
      description: "Autonomous tri-agent web traversal hub with live tool-calling across Tavily, SerpAPI, JSearch, and YouTube Data.",
      language: "Python",
      langColor: "bg-blue-400",
      url: "https://github.com/gannamanenideepak/Pathfinder-Triagent"
    },
    {
      name: "Powerbi-Reports",
      description: "8 interactive business intelligence suites covering Blinkit, Banking churn, HR analytics, movies, and sports data.",
      language: "DAX / Power BI",
      langColor: "bg-amber-400",
      url: "https://github.com/gannamanenideepak/Powerbi-Reports"
    },
    {
      name: "Social_Distancing_Detector",
      description: "Real-time YOLOv8 computer vision system calculating interpersonal physical distance via ground-plane perspective transform.",
      language: "Python",
      langColor: "bg-blue-400",
      url: "https://github.com/gannamanenideepak/Social_Distancing_Detector"
    }
  ]

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 mb-3">
            <Github className="w-3.5 h-3.5 text-white" />
            <span>Open Source & Version Control</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            GitHub Contributions & Repositories
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400">
            Transparent commits, reproducible architectures, and open repositories maintained at{' '}
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-400 hover:underline font-mono"
            >
              @gannamanenideepak
            </a>
            .
          </p>
        </div>

        {/* GitHub Contribution Heatmap Card */}
        <div className="glass-card rounded-2xl bg-slate-900/70 border border-slate-800 p-6 sm:p-7 max-w-4xl mx-auto mb-10 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-white text-sm sm:text-base">
                164 Contributions in the Last Year
              </span>
            </div>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 font-medium"
            >
              <span>View GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-800/80 bg-slate-950 p-2 sm:p-3 flex items-center justify-center">
            <img
              src="/assets/problem-solving/github-contributions.webp"
              alt="Deepak Desai Gannamaneni GitHub Contribution Graph"
              width={1024}
              height={251}
              loading="lazy"
              className="w-full h-auto object-contain rounded-lg"
            />
          </div>
        </div>

        {/* Pinned Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {pinnedRepos.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card rounded-2xl bg-slate-900/60 border border-slate-800/80 p-5 flex flex-col justify-between group hover:border-slate-700"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 font-mono font-bold text-sm text-indigo-400 group-hover:text-indigo-300 transition-colors">
                    <GitBranch className="w-4 h-4 text-slate-400" />
                    <span>{repo.name}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
                    Public
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-400 font-mono pt-3 border-t border-slate-800/60">
                <span className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                  <span>{repo.language}</span>
                </span>
                <span className="flex items-center gap-1 text-slate-500">
                  <ExternalLink className="w-3 h-3" />
                  <span>Repository</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
