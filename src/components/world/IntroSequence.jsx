import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import McBar from '../mc/McBar'
import McButton from '../mc/McButton'

const INTRO_STORAGE_KEY = 'mc_portfolio_intro_seen'

export default function IntroSequence({
  prefersReducedMotion,
  onIntroStateChange,
  onSkip,
}) {
  const [phase, setPhase] = useState(() => {
    if (prefersReducedMotion) return 'done'
    if (typeof window !== 'undefined') {
      if (new URLSearchParams(window.location.search).get('skipIntro') === '1') return 'done'
      if (window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1') return 'done'
    }
    return 'loading'
  })
  const [progress, setProgress] = useState(3)

  useEffect(() => {
    if (phase === 'done') {
      onIntroStateChange?.({ isLoading: false, showCharBubble: false, detailsStep: 99 })
      return
    }

    if (phase === 'loading') {
      onIntroStateChange?.({ isLoading: true, showCharBubble: false, detailsStep: 0 })
      const t1 = setTimeout(() => setProgress(7), 150)
      const t2 = setTimeout(() => setProgress(10), 340)
      const t3 = setTimeout(() => {
        setPhase('walk-in')
        onIntroStateChange?.({ isLoading: false, showCharBubble: true, detailsStep: 1 })
      }, 620)
      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        clearTimeout(t3)
      }
    }

    if (phase === 'walk-in') {
      const t4 = setTimeout(() => {
        onIntroStateChange?.({ isLoading: false, showCharBubble: true, detailsStep: 2 })
      }, 500)
      const t5 = setTimeout(() => {
        setPhase('done')
        if (typeof window !== 'undefined') {
          window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
        }
        onIntroStateChange?.({ isLoading: false, showCharBubble: false, detailsStep: 99 })
      }, 2100)
      return () => {
        clearTimeout(t4)
        clearTimeout(t5)
      }
    }
  }, [phase, onIntroStateChange])

  const handleSkip = () => {
    setPhase('done')
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1')
    }
    onIntroStateChange?.({ isLoading: false, showCharBubble: false, detailsStep: 99 })
    onSkip?.()
  }

  return (
    <>
      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] mc-tex-dirt flex flex-col items-center justify-center px-4 text-center select-none"
          >
            <div className="w-full max-w-sm bg-[#1E1E24] border-[3px] border-[#141414] p-5 shadow-[4px_4px_0px_rgba(0,0,0,0.6)]">
              <div className="font-pixel text-sm text-[#17DD62] mb-2">LOADING WORLD...</div>
              <p className="font-mono text-xs text-[#C6C6C6] mb-3">
                Spawning Overworld, Animals &amp; Portfolio Stations
              </p>
              <McBar segments={10} filled={progress} color="#17DD62" height="h-3" />
              <div className="mt-4 flex justify-end">
                <McButton variant="stone" onClick={handleSkip} className="px-3 py-1.5 text-[10px]">
                  Skip
                </McButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === 'walk-in' && (
        <div className="fixed top-16 left-4 z-50">
          <McButton variant="stone" onClick={handleSkip} className="px-3 py-1.5 text-[10px] min-h-[36px]">
            Skip Intro
          </McButton>
        </div>
      )}
    </>
  )
}
