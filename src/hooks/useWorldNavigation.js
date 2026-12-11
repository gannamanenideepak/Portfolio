import { useState, useEffect, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import { soundManager } from '../utils/soundEffects'

export const STATIONS = [
  { id: 'hero', label: 'Hero', short: 'Home', index: 0 },
  { id: 'studies', label: 'Studies', short: 'Study', index: 1 },
  { id: 'dsa-github', label: 'LeetCode & XP', short: 'LC', index: 2 },
  { id: 'dsa-contests', label: 'DSA Platforms', short: 'DSA', index: 3 },
  { id: 'github', label: 'GitHub Activity', short: 'Git', index: 4 },
  { id: 'research', label: 'Research Paper', short: 'Paper', index: 5 },
  { id: 'projects', label: 'Projects (9)', short: 'Work', index: 6 },
  { id: 'skills', label: 'Skills Chests', short: 'Skill', index: 7 },
  { id: 'games', label: 'LinkedIn Games', short: 'Game', index: 8 },
  { id: 'contact', label: 'Contact + Footer', short: 'Camp', index: 9 },
]

export const TOTAL_STATIONS = STATIONS.length

export function useWorldNavigation(prefersReducedMotion) {
  const [progress, setProgress] = useState(0) // 0 to TOTAL_STATIONS - 1
  const [facing, setFacing] = useState('right')
  const [isWalking, setIsWalking] = useState(false)
  const [walkSpeed, setWalkSpeed] = useState(1)

  const lenisRef = useRef(null)
  const lastScrollYRef = useRef(0)
  const stopTimeoutRef = useRef(null)
  const lastStepTimeRef = useRef(0)

  // Initialize Lenis smooth scroll over the tall 600vh invisible scroll driver
  useEffect(() => {
    if (typeof window === 'undefined') return

    const updateFromScroll = (currentScrollY) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const norm = Math.min(1, Math.max(0, currentScrollY / maxScroll))
      const stationProgress = norm * (TOTAL_STATIONS - 1)
      const delta = currentScrollY - lastScrollYRef.current

      if (Math.abs(delta) > 0.4) {
        setFacing(delta > 0 ? 'right' : 'left')
        setIsWalking(true)
        const speedMult = Math.min(2.2, Math.max(0.75, Math.abs(delta) / 14))
        setWalkSpeed(speedMult)

        const now = performance.now()
        if (now - lastStepTimeRef.current > 260) {
          lastStepTimeRef.current = now
          soundManager.playFootstep()
        }

        clearTimeout(stopTimeoutRef.current)
        stopTimeoutRef.current = setTimeout(() => {
          setIsWalking(false)
        }, 120)
      }

      lastScrollYRef.current = currentScrollY
      setProgress(stationProgress)
    }

    if (prefersReducedMotion) {
      const onNativeScroll = () => updateFromScroll(window.scrollY)
      window.addEventListener('scroll', onNativeScroll, { passive: true })
      return () => window.removeEventListener('scroll', onNativeScroll)
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ({ scroll }) => {
      updateFromScroll(scroll)
    })

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      clearTimeout(stopTimeoutRef.current)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  // Support horizontal wheel / horizontal swipe on the fixed stage
  useEffect(() => {
    let touchStartX = 0
    let touchStartY = 0

    const onWheel = (e) => {
      if (e.target?.closest?.('[data-lenis-prevent]')) return
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        window.scrollBy({ top: e.deltaX })
      }
    }

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX
        touchStartY = e.touches[0].clientY
      }
    }

    const onTouchMove = (e) => {
      if (e.target?.closest?.('[data-lenis-prevent]')) return
      if (e.touches.length !== 1) return
      const dx = touchStartX - e.touches[0].clientX
      const dy = touchStartY - e.touches[0].clientY
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 6) {
        window.scrollBy({ top: dx * 1.4 })
        touchStartX = e.touches[0].clientX
        touchStartY = e.touches[0].clientY
      }
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  const scrollByStep = useCallback(
    (direction) => {
      const stepPx = Math.max(240, window.innerHeight * 0.42)
      const targetY = Math.max(
        0,
        Math.min(
          document.documentElement.scrollHeight - window.innerHeight,
          window.scrollY + direction * stepPx
        )
      )
      setFacing(direction > 0 ? 'right' : 'left')
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(targetY, { duration: 0.45 })
      } else {
        window.scrollTo({ top: targetY })
      }
    },
    [prefersReducedMotion]
  )

  const goToStation = useCallback(
    (stationIndex) => {
      const clamped = Math.max(0, Math.min(TOTAL_STATIONS - 1, stationIndex))
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const targetY = (clamped / (TOTAL_STATIONS - 1)) * maxScroll
      const currentStation = Math.round(progress)
      if (clamped !== currentStation) {
        setFacing(clamped > currentStation ? 'right' : 'left')
      }
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(targetY, { duration: 1.1 })
      } else {
        window.scrollTo({ top: targetY })
      }
    },
    [progress, prefersReducedMotion]
  )

  // Keyboard ArrowLeft/ArrowRight & A/D navigation
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        scrollByStep(1)
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        scrollByStep(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [scrollByStep])

  const activeStation = Math.min(TOTAL_STATIONS - 1, Math.max(0, Math.round(progress)))

  return {
    progress,
    activeStation,
    facing,
    isWalking,
    walkSpeed,
    goToStation,
    scrollByStep,
  }
}
