import React, { useRef, useState, useEffect } from 'react'
import { linkedInStreaks } from '../data/portfolioData'
import McPanel from './mc/McPanel'

export default function LinkedInGames() {
  const [isPaused, setIsPaused] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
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
      className="py-10 sm:py-12 bg-[#1B1726] border-t-4 border-[#E53935] overflow-hidden"
    >
      {/* Header with 04 Section Numbering */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <span className="text-xs font-pixel uppercase tracking-wider text-[#E53935]">
          04 / Daily Discipline
        </span>
        <div className="flex items-baseline gap-3 mt-1">
          <h2 className="text-xl sm:text-2xl font-pixel text-[#FFFFFF]">
            LinkedIn Games
          </h2>
          <span className="text-[#E53935]">•</span>
          <p className="text-xs font-mono text-[#D8D8D8]">Daily streaks</p>
        </div>
      </div>

      {/* Lit Redstone Streak Cards Marquee */}
      <div
        className="marquee-container relative w-full overflow-hidden py-2 select-none cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div
          className="animate-marquee-games flex items-center gap-6 px-4"
          style={{
            animationPlayState: isVisible && !isPaused ? 'running' : 'paused',
          }}
        >
          {duplicatedGames.map((item, idx) => (
            <McPanel
              key={`${item.game}-${idx}`}
              variant="redstone"
              className="w-[240px] sm:w-[320px] md:w-[350px] shrink-0 p-2.5 flex flex-col items-center group"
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
              <div className="mt-2 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#E53935]" aria-hidden="true" />
                <span className="text-xs font-pixel uppercase tracking-wider text-[#FFFFFF]">
                  {item.game}
                </span>
              </div>
            </McPanel>
          ))}
        </div>
      </div>
    </section>
  )
}
