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
  { id: 'projects', label: 'Projects (12)', short: 'Work', index: 6 },
  { id: 'skills', label: 'Skills Chests', short: 'Skill', index: 7 },
  { id: 'games', label: 'LinkedIn Games', short: 'Game', index: 8 },
  { id: 'contact', label: 'Contact + Footer', short: 'Camp', index: 9 },
]

export const TOTAL_STATIONS = STATIONS.length

export function useWorldNavigation(prefersReducedMotion) {
  const [activeStation, setActiveStation] = useState(0)
  const [facing, setFacing] = useState('right')
  const [isWalking, setIsWalking] = useState(false)
  const [walkSpeed, setWalkSpeed] = useState(1)

  const lenisRef = useRef(null)
  const progressRef = useRef(0)
  const activeStationRef = useRef(0)
  const facingRef = useRef('right')
  const isWalkingRef = useRef(false)
  const walkSpeedRef = useRef(1)
  const lastScrollYRef = useRef(0)
  const stopTimeoutRef = useRef(null)
  const lastStepTimeRef = useRef(0)

  // Initialize Lenis smooth scroll over the tall 1000svh invisible scroll driver
  useEffect(() => {
    if (typeof window === 'undefined') return

    const updateFromScroll = (currentScrollY) => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const norm = Math.min(1, Math.max(0, currentScrollY / maxScroll))
      const stationProgress = norm * (TOTAL_STATIONS - 1)
      progressRef.current = stationProgress

      // Drive GPU camera & parallax directly via CSS variable (zero React re-renders per frame)
      document.documentElement.style.setProperty('--world-progress', stationProgress.toFixed(5))

      const nextStation = Math.min(TOTAL_STATIONS - 1, Math.max(0, Math.round(stationProgress)))
      if (nextStation !== activeStationRef.current) {
        activeStationRef.current = nextStation
        setActiveStation(nextStation)
      }

      const delta = currentScrollY - lastScrollYRef.current
      if (Math.abs(delta) > 0.35) {
        const nextFacing = delta > 0 ? 'right' : 'left'
        if (nextFacing !== facingRef.current) {
          facingRef.current = nextFacing
          setFacing(nextFacing)
        }
        if (!isWalkingRef.current) {
          isWalkingRef.current = true
          setIsWalking(true)
        }

        const speedMult = Math.min(2.2, Math.max(0.8, Math.abs(delta) / 14))
        if (Math.abs(speedMult - walkSpeedRef.current) >= 0.2) {
          walkSpeedRef.current = speedMult
          setWalkSpeed(speedMult)
        }

        const now = performance.now()
        if (now - lastStepTimeRef.current > 260) {
          lastStepTimeRef.current = now
          soundManager.playFootstep()
        }

        clearTimeout(stopTimeoutRef.current)
        stopTimeoutRef.current = setTimeout(() => {
          isWalkingRef.current = false
          setIsWalking(false)
        }, 120)
      }

      lastScrollYRef.current = currentScrollY
    }

    updateFromScroll(window.scrollY)

    if (prefersReducedMotion) {
      const onNativeScroll = () => updateFromScroll(window.scrollY)
      window.addEventListener('scroll', onNativeScroll, { passive: true })
      return () => window.removeEventListener('scroll', onNativeScroll)
    }

    const lenis = new Lenis({
      lerp: 0.11,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.4,
      gestureOrientation: 'both',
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

  const goToStation = useCallback(
    (stationIndex) => {
      const clamped = Math.max(0, Math.min(TOTAL_STATIONS - 1, stationIndex))
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const targetY = (clamped / (TOTAL_STATIONS - 1)) * maxScroll
      const currentStation = Math.round(progressRef.current)
      if (clamped !== currentStation) {
        const nextFacing = clamped > currentStation ? 'right' : 'left'
        facingRef.current = nextFacing
        setFacing(nextFacing)
      }
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(targetY, { duration: 0.95 })
      } else {
        window.scrollTo({ top: targetY })
      }
    },
    [prefersReducedMotion]
  )

  const scrollByStep = useCallback(
    (direction) => {
      const currentStation = Math.round(progressRef.current)
      goToStation(currentStation + direction)
    },
    [goToStation]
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

  return {
    activeStation,
    facing,
    isWalking,
    walkSpeed,
    goToStation,
    scrollByStep,
  }
}
