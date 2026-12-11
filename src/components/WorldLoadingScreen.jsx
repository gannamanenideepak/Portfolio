import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import McBar from './mc/McBar'

const TIPS = [
  'Tip: Click the pixel sun in the sky or press the Konami code for a block burst.',
  'Tip: Scroll down to journey from the Overworld sunrise into the deep mine.',
  'Tip: Open the Book & Quill assistant in the bottom-left to query Deepak’s RAG.',
]

export default function WorldLoadingScreen() {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(!prefersReducedMotion)
  const [progress, setProgress] = useState(2)
  const [tipIndex] = useState(() => Math.floor(Math.random() * TIPS.length))

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false)
      return
    }
    const step1 = setTimeout(() => setProgress(6), 120)
    const step2 = setTimeout(() => setProgress(10), 320)
    const hide = setTimeout(() => setVisible(false), 650)
    return () => {
      clearTimeout(step1)
      clearTimeout(step2)
      clearTimeout(hide)
    }
  }, [prefersReducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[100] mc-tex-dirt flex flex-col items-center justify-center px-6 text-center select-none"
          aria-hidden="true"
        >
          <div className="max-w-md w-full bg-[#1E1E24]/95 border-[3px] border-[#141414] p-6 shadow-[4px_4px_0px_rgba(0,0,0,0.6)]">
            <div className="font-pixel text-sm sm:text-base text-[#17DD62] mb-2 tracking-wide">
              LOADING WORLD...
            </div>
            <p className="font-mono text-xs text-[#C6C6C6] mb-4">
              Generating Overworld Terrain &amp; Portfolio Chunks
            </p>
            <McBar segments={10} filled={progress} color="#17DD62" height="h-3" />
            <p className="font-mono text-[11px] text-[#FCEE4B] mt-4 leading-relaxed">
              {TIPS[tipIndex]}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
