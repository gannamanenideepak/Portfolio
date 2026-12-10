import React, { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Linkedin,
  Github,
  Code,
  Terminal,
  Trophy,
  Mail,
  MousePointer2
} from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000, inside: false })
  const trailParticlesRef = useRef([])

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 })
  const [cursorTrailing, setCursorTrailing] = useState({ x: -100, y: -100 })
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)
  const [isInsideHero, setIsInsideHero] = useState(false)
  const [ripples, setRipples] = useState([])
  const [isDesktop, setIsDesktop] = useState(false)

  // Typewriter animation state (23 chars: 12 in Line 1, 11 in Line 2)
  const [typedCount, setTypedCount] = useState(prefersReducedMotion ? 23 : 0)

  // Typewriter cadence
  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCount(23)
      return
    }

    const startTimer = setTimeout(() => {
      let count = 0
      const interval = setInterval(() => {
        count += 1
        setTypedCount(count)
        if (count >= 23) {
          clearInterval(interval)
        }
      }, 70)

      return () => clearInterval(interval)
    }, 280)

    return () => clearTimeout(startTimer)
  }, [prefersReducedMotion])

  // Track desktop pointer & smooth cursor trailing
  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches
    const isWideScreen = window.innerWidth >= 1024
    setIsDesktop(isPointerFine && isWideScreen)

    if (!isPointerFine || prefersReducedMotion) return

    let animId
    const smoothFollow = () => {
      setCursorTrailing((prev) => {
        const dx = cursorPos.x - prev.x
        const dy = cursorPos.y - prev.y
        return {
          x: prev.x + dx * 0.18,
          y: prev.y + dy * 0.18
        }
      })
      animId = requestAnimationFrame(smoothFollow)
    }
    animId = requestAnimationFrame(smoothFollow)

    const paletteColors = [
      'rgba(170, 129, 126, 0.75)', // #AA817E
      'rgba(161, 157, 112, 0.75)', // #A19D70
      'rgba(80, 64, 39, 0.55)',    // #504027
      'rgba(252, 206, 171, 0.9)'   // #FCCEAB
    ]

    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height

      mouseRef.current = { x, y, inside }
      setCursorPos({ x, y })
      setIsInsideHero(inside)

      if (inside) {
        // Spawn subtle geometric cursor trail particle
        if (trailParticlesRef.current.length < 45) {
          trailParticlesRef.current.push({
            x: x + (Math.random() - 0.5) * 6,
            y: y + (Math.random() - 0.5) * 6,
            vx: (Math.random() - 0.5) * 1.1,
            vy: (Math.random() - 0.5) * 1.1 - 0.3,
            size: Math.random() * 3 + 2,
            life: 1,
            decay: 0.025 + Math.random() * 0.015,
            isSquare: Math.random() > 0.5,
            color: paletteColors[Math.floor(Math.random() * paletteColors.length)]
          })
        }
      }

      const offsetX = (e.clientX / window.innerWidth - 0.5) * -12
      const offsetY = (e.clientY / window.innerHeight - 0.5) * -8
      setMouseOffset({ x: offsetX, y: offsetY })

      const target = e.target
      const isInteractive = target.closest('a, button, input, [role="button"]')
      setIsHoveringInteractive(Boolean(isInteractive))
    }

    const handleMouseLeave = () => {
      mouseRef.current.inside = false
      setIsInsideHero(false)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animId)
    }
  }, [cursorPos.x, cursorPos.y, prefersReducedMotion])

  // Interactive Constellation + Cursor Particle Trail Canvas (pauses off-screen)
  useEffect(() => {
    const canvas = canvasRef.current
    const container = heroRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = container.clientWidth)
    let height = (canvas.height = container.clientHeight)
    let isVisible = true
    let rafId = null

    const nodeCount = width < 640 ? 22 : 46
    const nodeColors = [
      'rgba(170, 129, 126, 0.42)', // #AA817E
      'rgba(161, 157, 112, 0.45)', // #A19D70
      'rgba(80, 64, 39, 0.25)'     // #504027
    ]

    const nodes = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 1.4,
      color: nodeColors[Math.floor(Math.random() * nodeColors.length)]
    }))

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      const mouse = mouseRef.current

      // Update and draw ambient constellation nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (!prefersReducedMotion) {
          n.x += n.vx
          n.y += n.vy

          if (n.x < 0 || n.x > width) n.vx *= -1
          if (n.y < 0 || n.y > height) n.vy *= -1

          // Gentle cursor repulsion/interaction when pointer is near
          if (mouse.inside) {
            const dx = n.x - mouse.x
            const dy = n.y - mouse.y
            const dist = Math.hypot(dx, dy)
            if (dist < 130 && dist > 1) {
              const force = (130 - dist) / 130
              n.x += (dx / dist) * force * 0.85
              n.y += (dy / dist) * force * 0.85
            }
          }
        }

        // Draw node dot
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = n.color
        ctx.fill()

        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dist = Math.hypot(n.x - m.x, n.y - m.y)
          if (dist < 115) {
            const alpha = (1 - dist / 115) * 0.22
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = `rgba(170, 129, 126, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }

        // Connect node to live cursor
        if (mouse.inside) {
          const distToMouse = Math.hypot(n.x - mouse.x, n.y - mouse.y)
          if (distToMouse < 155) {
            const alpha = (1 - distToMouse / 155) * 0.38
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(80, 64, 39, ${alpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Update and draw cursor trail particles
      const trail = trailParticlesRef.current
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i]
        p.x += p.vx
        p.y += p.vy
        p.life -= p.decay

        if (p.life <= 0) {
          trail.splice(i, 1)
          continue
        }

        ctx.save()
        ctx.globalAlpha = p.life
        ctx.fillStyle = p.color
        const s = p.size * p.life
        if (p.isSquare) {
          ctx.translate(p.x, p.y)
          ctx.rotate(p.life * 2)
          ctx.fillRect(-s / 2, -s / 2, s, s)
        } else {
          ctx.beginPath()
          ctx.arc(p.x, p.y, s / 1.6, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
    }

    const loop = () => {
      if (isVisible && !prefersReducedMotion) {
        drawFrame()
        rafId = requestAnimationFrame(loop)
      }
    }

    if (prefersReducedMotion) {
      drawFrame()
    } else {
      rafId = requestAnimationFrame(loop)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible && !prefersReducedMotion && !rafId) {
          rafId = requestAnimationFrame(loop)
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      },
      { threshold: 0.05 }
    )
    observer.observe(container)

    const handleResize = () => {
      if (!container) return
      width = canvas.width = container.clientWidth
      height = canvas.height = container.clientHeight
      if (prefersReducedMotion) drawFrame()
    }
    window.addEventListener('resize', handleResize, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', handleResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion])

  // Handle canvas click ripples
  const handleHeroClick = (e) => {
    if (!heroRef.current || prefersReducedMotion) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newRipple = { id: Date.now() + Math.random(), x, y }
    setRipples((prev) => [...prev.slice(-5), newRipple])
  }

  const removeRipple = (id) => {
    setRipples((prev) => prev.filter((r) => r.id !== id))
  }

  const roles = [
    "Machine Learning Roles",
    "AI Engineer",
    "Data Analytics",
    "Full-Stack Developer"
  ]

  const socialLinks = [
    {
      name: "LinkedIn",
      href: personalInfo.socials.linkedin,
      icon: <Linkedin className="w-3.5 h-3.5" />
    },
    {
      name: "GitHub",
      href: personalInfo.socials.github,
      icon: <Github className="w-3.5 h-3.5" />
    },
    {
      name: "LeetCode",
      href: personalInfo.socials.leetcode,
      icon: <Code className="w-3.5 h-3.5" />
    },
    {
      name: "CodeChef",
      href: personalInfo.socials.codechef,
      icon: <Trophy className="w-3.5 h-3.5" />
    },
    {
      name: "Codeforces",
      href: personalInfo.socials.codeforces,
      icon: <Terminal className="w-3.5 h-3.5" />
    },
    {
      name: "AtCoder",
      href: personalInfo.socials.atcoder,
      icon: <Code className="w-3.5 h-3.5" />
    },
    {
      name: "GeeksforGeeks",
      href: personalInfo.socials.geeksforgeeks,
      icon: <Trophy className="w-3.5 h-3.5" />
    },
    {
      name: "Email",
      href: `mailto:${personalInfo.email}`,
      icon: <Mail className="w-3.5 h-3.5" />
    }
  ]

  const scrollToProjects = (e) => {
    e.preventDefault()
    const target = document.querySelector('#projects')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Blinking terminal-style cursor for typing name
  const Cursor = () => (
    <span
      aria-hidden="true"
      className="inline-block w-[3px] sm:w-[5px] lg:w-[7px] h-[0.78em] bg-[#504027] ml-1.5 sm:ml-2.5 align-baseline animate-blink rounded-xs shadow-xs"
    />
  )

  // Floating background decorative glyphs
  const backgroundGlyphs = [
    { text: "{ }", class: "animate-float-1 top-[16%] left-[12%] text-[#AA817E]/40 text-lg sm:text-2xl font-mono font-bold" },
    { text: "</>", class: "animate-float-2 top-[68%] left-[42%] text-[#A19D70]/40 text-sm sm:text-xl font-mono font-bold" },
    { text: "//", class: "animate-float-3 top-[26%] right-[32%] text-[#504027]/25 text-base sm:text-2xl font-mono" },
    { text: "λ", class: "animate-float-1 bottom-[32%] right-[20%] text-[#AA817E]/40 text-xl sm:text-3xl font-serif italic" },
    { text: "01", class: "animate-float-2 top-[60%] right-[10%] text-[#A19D70]/35 text-xs sm:text-base font-mono" },
    { text: "∑", class: "animate-float-3 top-[12%] left-[44%] text-[#AA817E]/35 text-lg sm:text-2xl font-serif" },
    { text: "[ ]", class: "animate-float-2 bottom-[16%] left-[56%] text-[#504027]/20 text-sm sm:text-lg font-mono font-bold" },
    { text: "+", class: "animate-float-3 top-[18%] right-[16%] text-[#504027]/30 text-lg sm:text-2xl font-bold" },
    { text: "+", class: "animate-float-1 bottom-[22%] left-[22%] text-[#AA817E]/35 text-base sm:text-xl font-bold" },
    { text: "*", class: "animate-float-2 top-[46%] left-[4%] text-[#A19D70]/40 text-lg sm:text-2xl" }
  ]

  return (
    <section
      ref={heroRef}
      onClick={handleHeroClick}
      className="relative w-full min-h-[calc(100vh-65px)] bg-[#FBEED2] overflow-x-hidden overflow-y-clip flex flex-col justify-between pt-6 sm:pt-8 md:pt-10 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-10 cursor-crosshair"
    >
      {/* ============================================================== */}
      {/* BACKGROUND LAYER: Canvas Constellation + Cursors + Rings       */}
      {/* ============================================================== */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        
        {/* Interactive Constellation & Cursor Particle Trail Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full"
        />

        {/* Animated Flowing Dashed Circuit Lines */}
        {!prefersReducedMotion && (
          <svg
            aria-hidden="true"
            className="hidden md:block absolute inset-0 w-full h-full opacity-35"
            fill="none"
          >
            <path
              d="M 80 120 H 260 L 310 170 H 460"
              stroke="#AA817E"
              strokeWidth="1.25"
              strokeDasharray="6 6"
              className="animate-dash-flow"
            />
            <path
              d="M 520 560 H 720 L 760 520 H 980"
              stroke="#A19D70"
              strokeWidth="1.25"
              strokeDasharray="8 8"
              className="animate-dash-flow"
            />
          </svg>
        )}

        {/* Click Ripples */}
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            onAnimationEnd={() => removeRipple(ripple.id)}
            style={{
              left: ripple.x - 24,
              top: ripple.y - 24
            }}
            className="absolute w-12 h-12 rounded-full border-2 border-[#AA817E]/55 animate-ripple pointer-events-none"
          />
        ))}

        {/* ------------------------------------------------------------ */}
        {/* AUTONOMOUS AGENT GHOST CURSORS (Multi-Agent Simulation)      */}
        {/* ------------------------------------------------------------ */}
        {!prefersReducedMotion && (
          <>
            {/* Agent Cursor 1: Voice & LLM Loop (Olive #A19D70) */}
            <div className="hidden md:block absolute animate-agent-1 opacity-75">
              <div className="relative animate-cursor-pulse">
                <MousePointer2 className="w-5 h-5 text-[#A19D70] fill-[#A19D70] stroke-[#504027] stroke-1 drop-shadow-sm -rotate-12" />
                <div className="absolute left-4 top-2.5 px-2 py-0.5 rounded-full bg-[#504027] text-[#FBEED2] text-[10px] font-mono whitespace-nowrap flex items-center gap-1.5 shadow-sm border border-[#A19D70]/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A19D70] animate-ping" />
                  <span>AI Agent · Voice Loop</span>
                </div>
              </div>
            </div>

            {/* Agent Cursor 2: ML Model Inference (Dusty Rose #AA817E) */}
            <div className="hidden md:block absolute animate-agent-2 opacity-75">
              <div className="relative animate-cursor-pulse">
                <MousePointer2 className="w-5 h-5 text-[#AA817E] fill-[#AA817E] stroke-[#504027] stroke-1 drop-shadow-sm rotate-6" />
                <div className="absolute left-4 top-2.5 px-2 py-0.5 rounded-full bg-[#504027] text-[#FBEED2] text-[10px] font-mono whitespace-nowrap flex items-center gap-1.5 shadow-sm border border-[#AA817E]/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#AA817E] animate-ping" />
                  <span>ML · Model Inference</span>
                </div>
              </div>
            </div>

            {/* Agent Cursor 3: Data & Compiler (Peach #FCCEAB) */}
            <div className="hidden lg:block absolute animate-agent-3 opacity-80">
              <div className="relative animate-cursor-pulse">
                <MousePointer2 className="w-4 h-4 text-[#FCCEAB] fill-[#FCCEAB] stroke-[#504027] stroke-1 drop-shadow-sm -rotate-6" />
                <div className="absolute left-3.5 top-2 px-2 py-0.5 rounded-full bg-[#FCCEAB] text-[#504027] text-[10px] font-mono font-semibold whitespace-nowrap flex items-center gap-1.5 shadow-sm border border-[#504027]/40">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#504027] animate-pulse" />
                  <span>Data · Pipeline</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Floating Code & Math Glyphs */}
        {backgroundGlyphs.map((glyph, idx) => (
          <div key={idx} className={`absolute ${glyph.class}`}>
            {glyph.text}
          </div>
        ))}

        {/* Floating Geometric Outlines */}
        <div className="absolute top-[36%] right-[16%] w-8 h-8 sm:w-10 sm:h-10 border border-[#AA817E]/30 rounded-lg rotate-12 animate-float-3" />
        <div className="absolute top-[22%] left-[52%] w-6 h-6 sm:w-8 sm:h-8 border border-[#A19D70]/35 rounded-full animate-float-1" />
        <div className="absolute bottom-[28%] left-[8%] w-5 h-5 sm:w-7 sm:h-7 border border-[#504027]/20 rotate-45 animate-float-2" />

        {/* Large Peach Background Circle + Dual Rotating Rings + Sonar Waves */}
        <div className="hidden sm:block absolute right-0 sm:right-2 md:right-6 lg:right-10 xl:right-16 top-1/2 -translate-y-1/2">
          <div className="relative w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] md:w-[480px] md:h-[480px] lg:w-[540px] lg:h-[540px] xl:w-[600px] xl:h-[600px] flex items-center justify-center">
            
            {/* Expanding Sonar Pulse Rings */}
            {!prefersReducedMotion && (
              <>
                <div className="absolute inset-0 rounded-full border border-[#AA817E]/50 animate-sonar-1" />
                <div className="absolute inset-0 rounded-full border border-[#A19D70]/50 animate-sonar-2" />
              </>
            )}

            {/* The Flat Peach Circle with Gentle Breathing Animation */}
            <div className="absolute inset-0 rounded-full bg-[#FCCEAB]/85 shadow-sm animate-pulse-soft" />

            {/* Inner Rotating Concentric Dashed Ring in #A19D70 (Clockwise) */}
            <div className="absolute -inset-4 sm:-inset-6 lg:-inset-8 flex items-center justify-center">
              <svg
                className={`w-full h-full ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
                viewBox="0 0 700 700"
                fill="none"
              >
                <circle
                  cx="350"
                  cy="350"
                  r="285"
                  stroke="#A19D70"
                  strokeWidth="1.5"
                  strokeDasharray="6 12"
                  opacity="0.65"
                />
                <circle cx="350" cy="65" r="4.5" fill="#504027" />
                <circle cx="635" cy="350" r="4.5" fill="#AA817E" />
                <circle cx="350" cy="635" r="4.5" fill="#504027" />
                <circle cx="65" cy="350" r="4.5" fill="#AA817E" />
              </svg>
            </div>

            {/* Outer Counter-Rotating Concentric Dashed Ring in #AA817E (Counter-Clockwise) */}
            <div className="absolute -inset-8 sm:-inset-10 lg:-inset-12 flex items-center justify-center">
              <svg
                className={`w-full h-full ${prefersReducedMotion ? '' : 'animate-spin-reverse-slow'}`}
                viewBox="0 0 700 700"
                fill="none"
              >
                <circle
                  cx="350"
                  cy="350"
                  r="335"
                  stroke="#AA817E"
                  strokeWidth="1.5"
                  strokeDasharray="10 18"
                  opacity="0.45"
                />
                <circle cx="350" cy="15" r="5" fill="#A19D70" />
                <circle cx="685" cy="350" r="5" fill="#504027" />
                <circle cx="350" cy="685" r="5" fill="#A19D70" />
                <circle cx="15" cy="350" r="5" fill="#504027" />
              </svg>
            </div>
          </div>
        </div>

        {/* Mobile Background Circle + Ring + Sonar */}
        <div className="block sm:hidden absolute -right-16 top-1/3 w-[260px] h-[260px]">
          {!prefersReducedMotion && (
            <div className="absolute inset-0 rounded-full border border-[#AA817E]/50 animate-sonar-1" />
          )}
          <div className="absolute inset-0 rounded-full bg-[#FCCEAB]/75 shadow-sm animate-pulse-soft" />
          <svg
            className={`absolute -inset-4 w-[292px] h-[292px] ${prefersReducedMotion ? '' : 'animate-spin-slow'}`}
            viewBox="0 0 700 700"
            fill="none"
          >
            <circle cx="350" cy="350" r="300" stroke="#A19D70" strokeWidth="1.5" strokeDasharray="6 12" opacity="0.6" />
          </svg>
        </div>

        {/* ------------------------------------------------------------ */}
        {/* TECHNICAL CURSOR POSITION HUD (Desktop Only)                 */}
        {/* ------------------------------------------------------------ */}
        {isDesktop && isInsideHero && (
          <div className="hidden lg:flex items-center gap-2 absolute bottom-2 left-6 text-[10px] font-mono text-[#504027]/60 select-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A19D70] animate-pulse" />
            <span>
              POS: [X: {String(Math.round(cursorPos.x)).padStart(4, '0')}, Y: {String(Math.round(cursorPos.y)).padStart(4, '0')}] · CANVAS: ACTIVE
            </span>
          </div>
        )}

      </div>

      {/* -------------------------------------------------------------- */}
      {/* INTERACTIVE CUSTOM CURSOR FOLLOWER RING (Desktop Only)         */}
      {/* -------------------------------------------------------------- */}
      {isDesktop && isInsideHero && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate(${cursorTrailing.x}px, ${cursorTrailing.y}px)`
          }}
          className="pointer-events-none fixed top-0 left-0 z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className={`rounded-full transition-all duration-200 ease-out flex items-center justify-center ${
              isHoveringInteractive
                ? 'w-10 h-10 border-2 border-[#504027] bg-[#FCCEAB]/40 scale-110'
                : 'w-7 h-7 border border-[#AA817E]/70 bg-transparent'
            }`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[#504027]" />
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* TOP: "Hey, I'm" Greeting above name                            */}
      {/* ============================================================== */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs sm:text-sm font-serif italic text-[#504027]/80 pl-0.5 inline-block"
        >
          Hey, I’m
        </motion.span>
      </div>

      {/* ============================================================== */}
      {/* MAIN HERO STAGE: Typewriter Name with Blinking Cursor          */}
      {/* ============================================================== */}
      <div className="relative max-w-7xl mx-auto w-full my-auto py-2 sm:py-4 z-10">
        
        <motion.div
          style={
            isDesktop && !prefersReducedMotion
              ? { x: mouseOffset.x, y: mouseOffset.y }
              : undefined
          }
          className="relative transition-transform duration-100 ease-out select-none"
        >
          {/* Desktop & Tablet: 2 Lines Typewriter */}
          <div className="hidden sm:block">
            <div className="overflow-visible leading-[0.88]">
              <h1
                aria-label="DEEPAK DESAI"
                className="font-display font-black text-[#504027] tracking-tight uppercase text-[clamp(2.5rem,7.8vw,8rem)] leading-[0.88] flex items-baseline flex-wrap"
              >
                <span>{"DEEPAK DESAI".slice(0, Math.min(typedCount, 12))}</span>
                {typedCount <= 12 && <Cursor />}
              </h1>
            </div>

            <div className="overflow-visible leading-[0.88] mt-1 sm:mt-2 min-h-[0.88em]">
              <h1
                aria-label="GANNAMANENI"
                className="font-display font-black text-[#504027] tracking-tight uppercase text-[clamp(2.5rem,7.8vw,8rem)] leading-[0.88] flex items-baseline flex-wrap"
              >
                <span>{typedCount > 12 ? "GANNAMANENI".slice(0, typedCount - 12) : ""}</span>
                {typedCount > 12 && <Cursor />}
              </h1>
            </div>
          </div>

          {/* Mobile: 3 Lines Typewriter */}
          <div className="block sm:hidden">
            <div className="overflow-visible leading-[0.9]">
              <h1 className="font-display font-black text-[#504027] tracking-tight uppercase text-[clamp(2rem,11.5vw,3.8rem)] leading-[0.9] flex items-baseline">
                <span>{"DEEPAK".slice(0, Math.min(typedCount, 6))}</span>
                {typedCount <= 6 && <Cursor />}
              </h1>
            </div>
            <div className="overflow-visible leading-[0.9] mt-1 min-h-[0.9em]">
              <h1 className="font-display font-black text-[#504027] tracking-tight uppercase text-[clamp(2rem,11.5vw,3.8rem)] leading-[0.9] flex items-baseline">
                <span>{typedCount > 6 ? "DESAI".slice(0, Math.min(typedCount - 6, 5)) : ""}</span>
                {typedCount > 6 && typedCount <= 11 && <Cursor />}
              </h1>
            </div>
            <div className="overflow-visible leading-[0.9] mt-1 min-h-[0.9em]">
              <h1 className="font-display font-black text-[#504027] tracking-tight uppercase text-[clamp(1.7rem,10.2vw,3.2rem)] leading-[0.9] flex items-baseline">
                <span>{typedCount > 11 ? "GANNAMANENI".slice(0, typedCount - 11) : ""}</span>
                {typedCount > 11 && <Cursor />}
              </h1>
            </div>
          </div>
        </motion.div>

      </div>

      {/* ============================================================== */}
      {/* LAYER 3: FOREGROUND CONTROLS (Links, Roles, Looking for, CTA)  */}
      {/* Extra bottom padding keeps "View projects" cleanly above the   */}
      {/* floating bottom-left RAG robot launcher.                       */}
      {/* ============================================================== */}
      <div className="relative z-30 max-w-7xl mx-auto w-full pt-2 sm:pt-4 pb-16 sm:pb-20">
        <div className="flex flex-col items-start gap-3 sm:gap-3.5 max-w-xl xl:max-w-2xl">
          
          {/* Row 1: Profile Pill Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target={item.name === "Email" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#504027] text-[#504027] bg-[#FBEED2]/90 hover:bg-[#FCCEAB] transition-colors focus-visible:ring-2 focus-visible:ring-[#504027] shadow-xs"
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            ))}
          </motion.div>

          {/* Row 2: Four Role Tags */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-wrap gap-1.5 sm:gap-2"
          >
            {roles.map((role) => (
              <span
                key={role}
                className="px-3 py-1 rounded-md text-xs sm:text-sm font-medium bg-[#FCCEAB] text-[#504027] border border-[#AA817E]/60 shadow-xs"
              >
                {role}
              </span>
            ))}
          </motion.div>

          {/* Row 3: "Looking for: Internships..." */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="pt-0.5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-mono font-medium bg-[#FCCEAB]/90 border border-[#AA817E]/50 text-[#504027] shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#A19D70] animate-pulse shrink-0" />
              <span>Looking for: Internships · Freelance projects · Full-time jobs</span>
            </div>
          </motion.div>

          {/* Row 4: View Projects Outline Button */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="pt-1 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border-2 border-[#504027] text-[#504027] bg-[#FBEED2] hover:bg-[#504027] hover:text-[#FBEED2] transition-all focus-visible:ring-2 focus-visible:ring-[#504027] shadow-xs w-full sm:w-auto"
            >
              <span>View projects</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </motion.div>

        </div>
      </div>

      {/* ============================================================== */}
      {/* BOTTOM-RIGHT: "LET'S TALK" / HIRE ME CARD                      */}
      {/* ============================================================== */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="hidden sm:block absolute bottom-6 sm:bottom-8 right-6 lg:right-10 xl:right-16 z-30 pointer-events-auto"
      >
        <div className="bg-[#504027] text-[#FBEED2] p-2.5 sm:p-3 rounded-2xl border border-[#AA817E]/50 shadow-lg flex items-center gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#AA817E] bg-[#FCCEAB] text-[#504027] font-serif font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
            DG
          </div>

          <div className="flex flex-col text-left">
            <span className="font-serif font-bold text-xs sm:text-sm leading-tight text-[#FBEED2]">
              Let’s talk
            </span>
            <span className="text-[10px] font-mono text-[#FBEED2]/75 mt-0.5 whitespace-nowrap">
              Deepak
            </span>
          </div>

          <a
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
            aria-label="Send email to Deepak"
            className="ml-1 sm:ml-2 w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FCCEAB] text-[#504027] hover:bg-[#FBEED2] flex items-center justify-center transition-colors shadow-xs shrink-0"
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>

    </section>
  )
}
