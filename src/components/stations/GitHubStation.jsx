import React from 'react'
import { personalInfo } from '../../data/portfolioData'
import { GitBranch, GitCommit, ExternalLink } from 'lucide-react'
import McTag from '../mc/McTag'
import { soundManager } from '../../utils/soundEffects'

export default function GitHubStation() {
  const pinnedRepos = [
    {
      name: 'tri-voice-agents',
      description: 'Real-time multimodal voice AI platform running LangGraph ReAct agents with AssemblyAI, Gemini, and Murf Falcon.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/tri-voice-agents',
    },
    {
      name: 'Pathfinder-Triagent',
      description: 'Autonomous tri-agent web traversal hub with live tool-calling across Tavily, SerpAPI, JSearch, and YouTube Data.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/Pathfinder-Triagent',
    },
    {
      name: 'Powerbi-Reports',
      description: '8 interactive business intelligence suites covering Blinkit, Banking churn, HR analytics, movies, and sports data.',
      language: 'DAX / Power BI',
      url: 'https://github.com/gannamanenideepak/Powerbi-Reports',
    },
    {
      name: 'Social_Distancing_Detector',
      description: 'Real-time YOLOv8 computer vision system calculating interpersonal physical distance via ground-plane perspective transform.',
      language: 'Python',
      url: 'https://github.com/gannamanenideepak/Social_Distancing_Detector',
    },
  ]

  return (
    <section
      id="github"
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-5xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-visible no-scrollbar bg-[#7E7E7E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#B5B5B5,inset_-3px_-3px_0px_#4A4A4A,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#2D2D34] px-4 py-2 border-b-[3px] border-[#141414] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCommit className="w-4 h-4 text-[#17DD62]" />
            <div>
              <span className="font-pixel text-[10px] text-[#17DD62] uppercase">
                02 / Algorithmic Foundations · Open Source
              </span>
              <h2 className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
                GitHub: 164 Contributions in the Last Year
              </h2>
            </div>
          </div>
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#4AEDD9] hover:underline"
          >
            <span className="hidden sm:inline">{personalInfo.socials.github.replace('https://', '')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-3 sm:p-4 bg-[#C6C6C6] m-2 border-2 border-[#1E1E1E] space-y-3">
          {/* Block Grid Heatmap */}
          <div className="bg-[#1E1E24] border-2 border-[#141414] p-2">
            <img
              src="/assets/problem-solving/github-contributions.webp"
              alt="Deepak Desai Gannamaneni GitHub Contribution Graph"
              width={1024}
              height={251}
              loading="lazy"
              className="w-full max-h-[155px] object-contain"
            />
          </div>

          {/* 4 Pinned Repos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {pinnedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="p-3 bg-[#2D2D34] text-[#F5F5F5] border-2 border-[#141414] hover:border-[#4AEDD9] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono font-bold text-xs text-[#4AEDD9] flex items-center gap-1.5">
                      <GitBranch className="w-3.5 h-3.5 text-[#17DD62]" />
                      <span>{repo.name}</span>
                    </span>
                    <McTag rarity="legendary">{repo.language}</McTag>
                  </div>
                  <p className="text-[11px] text-[#D8D8D8] leading-snug">{repo.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
