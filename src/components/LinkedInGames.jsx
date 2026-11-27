import React, { useRef, useState, useEffect } from 'react'
import { linkedInStreaks } from '../data/portfolioData'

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

  // Duplicate 4x to ensure a continuous, seamless loop across any screen width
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
      className="py-8 sm:py-10 border-t border-[#AA817E]/30 bg-[#FBEED2]/60 overflow-hidden"
    >
      {/* Clean Minimal Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 flex items-baseline gap-3">
        <h2 className="text-xl sm:text-2xl font-serif font-black text-[#504027]">
          LinkedIn Games
        </h2>
        <span className="text-[#AA817E]">•</span>
        <p className="text-xs font-mono text-[#504027]/75">
          Daily streaks
        </p>
      </div>

      {/* Large Readable Horizontal Scrolling Track */}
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
            <div
              key={`${item.game}-${idx}`}
              className="w-[240px] sm:w-[320px] md:w-[350px] shrink-0 flex flex-col items-center group"
            >
              <div className="w-full aspect-square rounded-2xl overflow-hidden border border-[#AA817E] bg-[#FBEED2] shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
                <img
                  src={item.image}
                  alt={`${item.game} streak screenshot`}
                  width={700}
                  height={700}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="mt-2 text-xs font-mono font-bold uppercase tracking-wider text-[#504027] group-hover:text-[#AA817E] transition-colors">
                {item.game}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
