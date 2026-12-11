import React, { useRef, useState, useEffect } from 'react'
import McTag from '../mc/McTag'

export default function DsaContestsStation({ isActive = false }) {
  const marqueeRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    )
    if (marqueeRef.current) observer.observe(marqueeRef.current)
    return () => observer.disconnect()
  }, [])

  const row1Base = [
    { name: 'GeeksforGeeks', metric: '166 Solved · Score 634', image: '/assets/problem-solving/geeksforgeeks-summary.webp' },
    { name: 'CodeChef', metric: 'Rating: 1,298 · 26 Contests', image: '/assets/problem-solving/codechef-rating.webp' },
  ]
  const row2Base = [
    { name: 'AtCoder', metric: 'Rating: 351 (9 Kyu)', image: '/assets/problem-solving/atcoder-rating.webp' },
    { name: 'Codeforces', metric: '77 Problems Solved', image: '/assets/problem-solving/codeforces-activity.webp' },
  ]

  const row1Items = [...row1Base, ...row1Base, ...row1Base, ...row1Base]
  const row2Items = [...row2Base, ...row2Base, ...row2Base, ...row2Base]

  return (
    <section
      id="dsa-contests"
      ref={marqueeRef}
      className="w-[100vw] h-screen shrink-0 pt-14 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      <div className="max-w-6xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-120px)] overflow-y-auto sm:overflow-hidden no-scrollbar bg-[#7E7E7E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#B5B5B5,inset_-3px_-3px_0px_#4A4A4A,4px_4px_0px_rgba(0,0,0,0.45)] flex flex-col" data-lenis-prevent>
        <div className="bg-[#2D2D34] px-4 py-2 border-b-[3px] border-[#141414] flex items-center justify-between gap-2">
          <div>
            <span className="font-pixel text-[10px] text-[#FCEE4B] uppercase">
              02 / Algorithmic Foundations · Platforms
            </span>
            <h2 className="font-pixel text-sm sm:text-base text-[#FFFFFF]">
              Other Competitive Programming Platforms
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-[11px] text-[#4AEDD9]">
            Mine Gallery (2/3)
          </span>
        </div>

        <div className="p-3 sm:p-4 bg-[#2D2D34] m-2 border-2 border-[#141414] space-y-3">
          {/* Row 1 */}
          <div className="marquee-container overflow-hidden bg-[#1E1E24] border-2 border-[#141414] py-2.5 select-none">
            <div
              className="animate-marquee-left gap-4 px-2"
              style={{ animationPlayState: isVisible && isActive ? 'running' : 'paused' }}
            >
              {row1Items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[260px] sm:w-[340px] shrink-0 bg-[#B8945F] border-2 border-[#3F2D17] p-2.5"
                >
                  <img
                    src={item.image}
                    alt={`${item.name} profile screenshot`}
                    width={1024}
                    height={564}
                    loading="lazy"
                    className="w-full h-36 object-contain bg-[#141414]"
                  />
                  <div className="flex items-center justify-between pt-2 text-xs">
                    <span className="font-pixel text-[#1E1E1E]">{item.name}</span>
                    <McTag rarity="dark">{item.metric}</McTag>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="marquee-container overflow-hidden bg-[#1E1E24] border-2 border-[#141414] py-2.5 select-none">
            <div
              className="animate-marquee-right gap-4 px-2"
              style={{ animationPlayState: isVisible && isActive ? 'running' : 'paused' }}
            >
              {row2Items.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-[260px] sm:w-[340px] shrink-0 bg-[#B8945F] border-2 border-[#3F2D17] p-2.5"
                >
                  <img
                    src={item.image}
                    alt={`${item.name} profile screenshot`}
                    width={1024}
                    height={564}
                    loading="lazy"
                    className="w-full h-36 object-contain bg-[#141414]"
                  />
                  <div className="flex items-center justify-between pt-2 text-xs">
                    <span className="font-pixel text-[#1E1E1E]">{item.name}</span>
                    <McTag rarity="dark">{item.metric}</McTag>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
