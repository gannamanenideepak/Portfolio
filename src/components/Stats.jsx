import React, { useEffect, useState, useRef } from 'react'
import { statsData } from '../data/portfolioData'
import { Award, Flame, FolderGit2, Sparkles } from 'lucide-react'

export default function Stats() {
  const [inView, setInView] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const icons = [
    <Award className="w-5 h-5 text-indigo-400" />,
    <Flame className="w-5 h-5 text-amber-400" />,
    <FolderGit2 className="w-5 h-5 text-teal-400" />,
    <Sparkles className="w-5 h-5 text-purple-400" />,
  ]

  return (
    <section ref={sectionRef} className="py-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statsData.map((stat, idx) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl bg-slate-900/60 dark:bg-slate-900/60 border border-slate-800/80 p-5 sm:p-6 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/60">
                  {icons[idx]}
                </span>
                <span className="text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                  Verified
                </span>
              </div>

              <div>
                <div className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-mono flex items-baseline gap-1">
                  <Counter
                    target={stat.value}
                    inView={inView}
                    isDecimal={stat.value % 1 !== 0}
                  />
                  <span className="text-lg sm:text-2xl text-teal-300 font-sans">
                    {stat.suffix}
                  </span>
                </div>
                <div className="mt-1 text-xs sm:text-sm font-semibold text-slate-100">
                  {stat.label}
                </div>
                <p className="mt-1 text-[11px] sm:text-xs text-slate-300 line-clamp-1">
                  {stat.subtext}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Counter({ target, inView, isDecimal }) {
  const [count, setCount] = useState(inView ? target : 0)

  useEffect(() => {
    if (!inView) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setCount(target)
      return
    }

    let start = null
    const duration = 1200

    const step = (timestamp) => {
      if (!start) start = timestamp
      const elapsed = timestamp - start
      const progress = Math.min(elapsed / duration, 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      const current = target * easeProgress

      setCount(isDecimal ? parseFloat(current.toFixed(2)) : Math.floor(current))

      if (progress < 1) {
        requestAnimationFrame(step)
      } else {
        setCount(target)
      }
    }

    const animId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animId)
  }, [inView, target, isDecimal])

  return <span>{isDecimal ? count.toFixed(2) : count}</span>
}
