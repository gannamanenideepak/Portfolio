import React, { useEffect, useMemo, useState } from 'react'
import { personalInfo } from '../../data/portfolioData'
import { GitBranch, GitCommit, ExternalLink, Star } from 'lucide-react'
import McTag from '../mc/McTag'
import { soundManager } from '../../utils/soundEffects'

const GITHUB_USERNAME = 'gannamanenideepak'

const LEVEL_COLORS = [
  '#161B22', // 0
  '#0E4429', // 1
  '#006D32', // 2
  '#26A641', // 3
  '#39D353', // 4
]

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const FALLBACK_REPOS = [
  {
    name: 'TradeTick',
    description: 'Single-user AI stock trading analyst & paper-trading platform with FastAPI, LangChain, Gemini, LangSmith & Alpaca.',
    language: 'Python / TS',
    url: 'https://github.com/gannamanenideepak/TradeTick',
  },
  {
    name: 'craft-a-game',
    description: '3-agent CrewAI workshop that designs, codes, QA-tests, and compiles Pygame ideas into live WebAssembly links.',
    language: 'Python',
    url: 'https://github.com/gannamanenideepak/craft-a-game',
  },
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
]

export default function GitHubStation() {
  const [contributions, setContributions] = useState([])
  const [totalContributions, setTotalContributions] = useState(164)
  const [hoveredDay, setHoveredDay] = useState(null)
  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.contributions) return
        setContributions(data.contributions)
        if (typeof data.total?.lastYear === 'number') {
          setTotalContributions(data.total.lastYear)
        } else {
          const sum = data.contributions.reduce((acc, d) => acc + (d.count || 0), 0)
          setTotalContributions(sum)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })

    fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=4`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return
        const mapped = data.slice(0, 4).map((repo) => ({
          name: repo.name,
          description: repo.description || 'Open-source repository on GitHub.',
          language: repo.language || 'Code',
          stars: repo.stargazers_count || 0,
          url: repo.html_url,
        }))
        setRepos(mapped)
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [])

  // Group daily contributions into 52-53 week columns (Sun..Sat)
  const weeks = useMemo(() => {
    if (!contributions.length) return []
    const cols = []
    let currentWeek = []

    const firstDate = new Date(`${contributions[0].date}T00:00:00`)
    const startPad = firstDate.getDay()
    for (let i = 0; i < startPad; i++) {
      currentWeek.push(null)
    }

    for (const day of contributions) {
      currentWeek.push(day)
      if (currentWeek.length === 7) {
        cols.push(currentWeek)
        currentWeek = []
      }
    }
    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) currentWeek.push(null)
      cols.push(currentWeek)
    }
    return cols
  }, [contributions])

  return (
    <section
      id="github"
      className="w-[100vw] h-svh shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div
        className="max-w-5xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-visible no-scrollbar bg-[#7E7E7E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#B5B5B5,inset_-3px_-3px_0px_#4A4A4A,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col"
        data-lenis-prevent
      >
        <div className="bg-[#2D2D34] px-3 sm:px-4 py-2 border-b-[3px] border-[#141414] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <GitCommit className="w-4 h-4 text-[#17DD62] shrink-0" />
            <div className="min-w-0">
              <span className="font-pixel text-[9px] sm:text-[10px] text-[#17DD62] uppercase block truncate">
                02 / Algorithmic Foundations · Live GitHub
              </span>
              <h2 className="font-pixel text-xs sm:text-base text-[#FFFFFF] truncate">
                GitHub: {totalContributions} Contributions in the Last Year
              </h2>
            </div>
          </div>
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#4AEDD9] hover:underline shrink-0"
          >
            <span className="hidden sm:inline">{personalInfo.socials.github.replace('https://', '')}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="p-2.5 sm:p-4 bg-[#C6C6C6] m-1.5 sm:m-2 border-2 border-[#1E1E1E] space-y-2.5 sm:space-y-3">
          {/* Real Live GitHub Contribution Calendar */}
          <div className="bg-[#0D1117] border-2 border-[#141414] p-2.5 sm:p-3 text-[#C9D1D9]">
            <div className="flex items-center justify-between gap-2 mb-2 text-[10px] font-mono">
              <span className="text-[#8B949E]">
                {hoveredDay
                  ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                  : loading
                  ? 'Syncing live GitHub activity...'
                  : `@${GITHUB_USERNAME} · Live 52-week commit graph`}
              </span>
              <div className="hidden sm:flex items-center gap-1 text-[9px] text-[#8B949E]">
                <span>Less</span>
                {LEVEL_COLORS.map((color) => (
                  <span
                    key={color}
                    className="w-2.5 h-2.5 border border-[#1B1F23]"
                    style={{ backgroundColor: color }}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto no-scrollbar pb-1" data-lenis-prevent>
              {weeks.length > 0 ? (
                <div className="inline-flex flex-col min-w-[600px] sm:min-w-0 sm:w-full">
                  {/* Month labels */}
                  <div className="flex text-[9px] font-mono text-[#8B949E] mb-1">
                    {weeks.map((week, wIdx) => {
                      const firstValid = week.find(Boolean)
                      const prevValid = wIdx > 0 ? weeks[wIdx - 1].find(Boolean) : null
                      const month = firstValid ? new Date(`${firstValid.date}T00:00:00`).getMonth() : -1
                      const prevMonth = prevValid ? new Date(`${prevValid.date}T00:00:00`).getMonth() : -1
                      const showMonth = firstValid && month !== prevMonth && !(wIdx === 0 && weeks[1] && new Date(`${weeks[1].find(Boolean)?.date}T00:00:00`).getMonth() !== month)
                      return (
                        <div key={`m-${wIdx}`} className="flex-1 min-w-[10px] text-left">
                          {showMonth ? MONTH_NAMES[month] : ''}
                        </div>
                      )
                    })}
                  </div>

                  {/* 53 x 7 Contribution Cells */}
                  <div className="flex gap-[3px] w-full justify-between">
                    {weeks.map((week, wIdx) => (
                      <div key={`w-${wIdx}`} className="flex flex-col gap-[3px] flex-1">
                        {week.map((day, dIdx) =>
                          day ? (
                            <div
                              key={day.date}
                              onMouseEnter={() => setHoveredDay(day)}
                              onMouseLeave={() => setHoveredDay(null)}
                              onClick={() => setHoveredDay(day)}
                              title={`${day.count} contributions on ${day.date}`}
                              className="w-full aspect-square min-w-[8px] max-w-[12px] border border-[#1B1F23]/60 cursor-crosshair transition-transform hover:scale-125"
                              style={{ backgroundColor: LEVEL_COLORS[day.level] || LEVEL_COLORS[0] }}
                            />
                          ) : (
                            <div key={`empty-${wIdx}-${dIdx}`} className="w-full aspect-square min-w-[8px] max-w-[12px]" />
                          )
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-[92px] flex items-center justify-center text-xs font-mono text-[#8B949E]">
                  {loading ? 'Loading live GitHub contributions...' : 'View live contributions on GitHub →'}
                </div>
              )}
            </div>
          </div>

          {/* 4 Live / Pinned Repos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundManager.playClick()}
                className="p-2.5 sm:p-3 bg-[#2D2D34] text-[#F5F5F5] border-2 border-[#141414] hover:border-[#4AEDD9] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono font-bold text-xs text-[#4AEDD9] flex items-center gap-1.5 min-w-0 truncate">
                      <GitBranch className="w-3.5 h-3.5 text-[#17DD62] shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {typeof repo.stars === 'number' && repo.stars > 0 && (
                        <span className="inline-flex items-center gap-0.5 text-[10px] font-mono text-[#FCEE4B]">
                          <Star className="w-3 h-3 fill-[#FCEE4B]" />
                          {repo.stars}
                        </span>
                      )}
                      <McTag rarity="legendary">{repo.language}</McTag>
                    </div>
                  </div>
                  <p className="text-[11px] text-[#D8D8D8] leading-snug line-clamp-2">{repo.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
