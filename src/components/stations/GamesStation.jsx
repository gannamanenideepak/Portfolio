import React, { useRef, useState, useEffect } from 'react'
import { linkedInStreaks } from '../../data/portfolioData'
import McPanel from '../mc/McPanel'

export default function GamesStation({ isActive = false }) {
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  const duplicatedGames = [
    ...linkedInStreaks,
    ...linkedInStreaks,
    ...linkedInStreaks,
    ...linkedInStreaks,
  ]

  return (
    <section
      id="games"
      ref={sectionRef}
      className="w-[100vw] h-svh shrink-0 pt-14 sm:pt-16 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      {/* Redstone Game Room Panel */}
      <div className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-hidden no-scrollbar bg-[#1B1726] border-[3px] border-[#E53935] shadow-[inset_3px_3px_0px_#3A263D,inset_-3px_-3px_0px_#0D0A14,0_0_18px_rgba(229,57,53,0.3),4px_4px_0px_rgba(0,0,0,0.5)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#2A1B1D] px-4 py-2.5 border-b-[3px] border-[#E53935] flex items-center justify-between gap-2">
          <div>
            <span className="font-pixel text-[10px] text-[#E53935] uppercase">
              04 / Daily Discipline
            </span>
            <div className="flex items-baseline gap-2.5 mt-0.5">
              <h2 className="font-pixel text-sm sm:text-lg text-[#FFFFFF]">
                LinkedIn Games
              </h2>
              <span className="text-[#E53935]">•</span>
              <p className="text-xs font-mono text-[#D8D8D8]">Daily streaks</p>
            </div>
          </div>
          <span className="w-3 h-3 bg-[#E53935] border border-[#FFFFFF]" aria-hidden="true" />
        </div>

        <div
          className="marquee-container relative w-full overflow-hidden py-5 select-none cursor-grab active:cursor-grabbing"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            className="animate-marquee-games flex items-center gap-5 px-4"
            style={{
              animationPlayState: isVisible && isActive && !isPaused ? 'running' : 'paused',
            }}
          >
            {duplicatedGames.map((item, idx) => (
              <McPanel
                key={`${item.game}-${idx}`}
                variant="redstone"
                className="w-[220px] sm:w-[290px] md:w-[320px] shrink-0 p-2 flex flex-col items-center"
              >
                <div className="w-full aspect-square overflow-hidden border-2 border-[#141414] bg-[#141414]">
                  <img
                    src={item.image}
                    alt={`${item.game} streak screenshot`}
                    width={700}
                    height={700}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="mt-2 w-full flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-[#E53935] animate-pulse" aria-hidden="true" />
                    <span className="text-xs font-pixel uppercase text-[#FFFFFF]">
                      {item.game}
                    </span>
                  </div>
                  {item.streak && (
                    <span className="text-[10px] font-mono text-[#FCEE4B] bg-[#141414] px-1.5 py-0.5 border border-[#E53935]/60">
                      {item.streak}
                    </span>
                  )}
                </div>
              </McPanel>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
