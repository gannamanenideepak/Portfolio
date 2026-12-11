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
  Mail
} from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import McButton from './mc/McButton'
import McSlot from './mc/McSlot'
import McTag from './mc/McTag'
import McTooltip from './mc/McTooltip'
import { soundManager } from '../utils/soundEffects'

const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a'
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()
  const heroRef = useRef(null)
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000, inside: false })
  const burstParticlesRef = useRef([])
  const konamiIndexRef = useRef(0)

  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 })
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [isInsideHero, setIsInsideHero] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [easterEggNotice, setEasterEggNotice] = useState(false)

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
      }, 65)

      return () => clearInterval(interval)
    }, 320)

    return () => clearTimeout(startTimer)
  }, [prefersReducedMotion])

  const spawnBlockBurst = (originX, originY) => {
    if (prefersReducedMotion) return
    const colors = ['#5D9B3B', '#866043', '#4AEDD9', '#FCEE4B', '#E53935']
    for (let i = 0; i < 24; i++) {
      const angle = (Math.PI * 2 * i) / 24 + Math.random() * 0.3
      const speed = 2 + Math.random() * 4.5
      burstParticlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        size: 6 + Math.floor(Math.random() * 5),
        life: 1,
        decay: 0.02 + Math.random() * 0.015,
        color: colors[i % colors.length],
      })
    }
    soundManager.playAchievement()
    setEasterEggNotice(true)
    setTimeout(() => setEasterEggNotice(false), 2600)
  }

  // Konami code easter egg listener
  useEffect(() => {
    const onKeyDown = (e) => {
      const expected = KONAMI_SEQUENCE[konamiIndexRef.current]
      if (e.key.toLowerCase() === expected.toLowerCase()) {
        konamiIndexRef.current += 1
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0
          const container = heroRef.current
          if (container) {
            spawnBlockBurst(container.clientWidth * 0.7, container.clientHeight * 0.25)
          }
        }
      } else {
        konamiIndexRef.current = 0
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [prefersReducedMotion])

  // Track desktop pointer for parallax & F3 coordinates HUD
  useEffect(() => {
    const isPointerFine = window.matchMedia('(pointer: fine)').matches
    const isWideScreen = window.innerWidth >= 1024
    setIsDesktop(isPointerFine && isWideScreen)

    if (!isPointerFine) return

    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height

      mouseRef.current = { x, y, inside }
      setCursorPos({ x, y })
      setIsInsideHero(inside)

      if (!prefersReducedMotion) {
        const offsetX = (e.clientX / window.innerWidth - 0.5) * -10
        const offsetY = (e.clientY / window.innerHeight - 0.5) * -6
        setMouseOffset({ x: offsetX, y: offsetY })
      }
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
    }
  }, [prefersReducedMotion])

  // Pixel Fireflies & Burst Canvas (pauses off-screen)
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

    const count = width < 640 ? 18 : 36
    const fireflyColors = ['#FCEE4B', '#4AEDD9', '#17DD62', '#FFFFFF']
    const fireflies = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      size: Math.random() > 0.5 ? 4 : 3,
      color: fireflyColors[Math.floor(Math.random() * fireflyColors.length)],
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      const mouse = mouseRef.current

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i]
        if (!prefersReducedMotion) {
          f.x += f.vx
          f.y += f.vy
          f.phase += 0.04
          if (f.x < 0 || f.x > width) f.vx *= -1
          if (f.y < 0 || f.y > height) f.vy *= -1

          if (mouse.inside) {
            const dx = f.x - mouse.x
            const dy = f.y - mouse.y
            const dist = Math.hypot(dx, dy)
            if (dist < 110 && dist > 1) {
              f.x += (dx / dist) * 0.8
              f.y += (dy / dist) * 0.8
            }
          }
        }

        const alpha = prefersReducedMotion ? 0.65 : 0.45 + 0.45 * Math.sin(f.phase)
        ctx.fillStyle = f.color
        ctx.globalAlpha = Math.max(0.2, alpha)
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.size, f.size)

        if (mouse.inside) {
          const dMouse = Math.hypot(f.x - mouse.x, f.y - mouse.y)
          if (dMouse < 130) {
            ctx.strokeStyle = '#4AEDD9'
            ctx.globalAlpha = (1 - dMouse / 130) * 0.4
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(f.x, f.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
        }
      }

      // Draw Sun / Konami block-burst particles
      const bursts = burstParticlesRef.current
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i]
        b.x += b.vx
        b.y += b.vy
        b.vy += 0.14
        b.life -= b.decay
        if (b.life <= 0) {
          bursts.splice(i, 1)
          continue
        }
        ctx.globalAlpha = b.life
        ctx.fillStyle = b.color
        ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size)
        ctx.strokeStyle = '#141414'
        ctx.lineWidth = 1
        ctx.strokeRect(Math.round(b.x), Math.round(b.y), b.size, b.size)
      }
      ctx.globalAlpha = 1
    }

    const loop = () => {
      if (isVisible && !prefersReducedMotion) {
        draw()
        rafId = requestAnimationFrame(loop)
      }
    }

    if (prefersReducedMotion) {
      draw()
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

    const onResize = () => {
      if (!container) return
      width = canvas.width = container.clientWidth
      height = canvas.height = container.clientHeight
      if (prefersReducedMotion) draw()
    }
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', onResize)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion])

  const roles = [
    { name: 'Machine Learning Roles', tip: 'PyTorch, Scikit-learn, CV & Modeling', rarity: 'rare' },
    { name: 'AI Engineer', tip: 'LangGraph, Voice Agents, RAG & LLMs', rarity: 'epic' },
    { name: 'Data Analytics', tip: 'Power BI, DAX, SQL & Python EDA', rarity: 'legendary' },
    { name: 'Full-Stack Developer', tip: 'React, Next.js, Node.js, AWS & Docker', rarity: 'uncommon' },
  ]

  const socialLinks = [
    { name: 'LinkedIn', href: personalInfo.socials.linkedin, icon: <Linkedin className="w-3.5 h-3.5" /> },
    { name: 'GitHub', href: personalInfo.socials.github, icon: <Github className="w-3.5 h-3.5" /> },
    { name: 'LeetCode', href: personalInfo.socials.leetcode, icon: <Code className="w-3.5 h-3.5" /> },
    { name: 'CodeChef', href: personalInfo.socials.codechef, icon: <Trophy className="w-3.5 h-3.5" /> },
    { name: 'Codeforces', href: personalInfo.socials.codeforces, icon: <Terminal className="w-3.5 h-3.5" /> },
    { name: 'AtCoder', href: personalInfo.socials.atcoder, icon: <Code className="w-3.5 h-3.5" /> },
    { name: 'GeeksforGeeks', href: personalInfo.socials.geeksforgeeks, icon: <Trophy className="w-3.5 h-3.5" /> },
    { name: 'Email', href: `mailto:${personalInfo.email}`, icon: <Mail className="w-3.5 h-3.5" /> },
  ]

  const scrollToProjects = (e) => {
    e.preventDefault()
    const target = document.querySelector('#projects')
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSunClick = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    spawnBlockBurst(e.clientX - rect.left, e.clientY - rect.top)
  }

  const Cursor = () => (
    <span
      aria-hidden="true"
      className="inline-block w-[4px] sm:w-[6px] lg:w-[8px] h-[0.78em] bg-[#1E1E1E] ml-1.5 sm:ml-2.5 align-baseline animate-blink"
    />
  )

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-[calc(100vh-66px)] bg-[#78A7FF] overflow-x-hidden overflow-y-clip flex flex-col justify-between pt-5 sm:pt-8 pb-20 sm:pb-24 px-4 sm:px-6 lg:px-10"
    >
      {/* OVERWORLD SUNRISE SKY BANDS (hard pixel color bands, zero gradient) */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[42%] bg-[#9CC0FF] pointer-events-none z-0" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[24%] bg-[#F6B66B]/60 pointer-events-none z-0" />

      {/* PIXEL CLOUDS */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-x-0 top-8 pointer-events-none z-0 overflow-hidden h-36">
          <div className="animate-cloud-slow absolute top-2 left-0 w-36 h-8 bg-[#FFFFFF]/90 border-b-4 border-[#B8D4FF]" />
          <div className="animate-cloud-mid absolute top-16 left-0 w-48 h-10 bg-[#FFFFFF]/80 border-b-4 border-[#B8D4FF]" style={{ animationDelay: '-18s' }} />
        </div>
      )}

      {/* PARALLAX PIXEL HILLS */}
      <div
        aria-hidden="true"
        style={isDesktop && !prefersReducedMotion ? { transform: `translate3d(${mouseOffset.x * 0.5}px, 0, 0)` } : undefined}
        className="absolute inset-x-0 bottom-14 pointer-events-none z-0 flex items-end justify-between opacity-90"
      >
        <div className="w-[36%] h-24 sm:h-32 bg-[#4F8830] border-t-4 border-[#76BA4E]" />
        <div className="w-[42%] h-16 sm:h-24 bg-[#3F7024] border-t-4 border-[#5D9B3B]" />
        <div className="w-[28%] h-28 sm:h-36 bg-[#4F8830] border-t-4 border-[#76BA4E]" />
      </div>

      {/* OVERWORLD SURFACE: GRASS + DIRT STRIP AT BOTTOM */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-14 pointer-events-none z-10 flex flex-col">
        <div className="h-4 w-full mc-tex-grass border-t-2 border-[#76BA4E]" />
        <div className="flex-1 w-full mc-tex-dirt border-t-2 border-[#593D29]" />
      </div>

      {/* CLICKABLE SQUARE PIXEL SUN (Easter Egg) */}
      <button
        type="button"
        onClick={handleSunClick}
        aria-label="Square pixel sun easter egg"
        title="Click the sun!"
        className="absolute top-6 right-6 sm:top-10 sm:right-14 z-20 w-14 h-14 sm:w-20 sm:h-20 bg-[#FCEE4B] border-4 border-[#FFF8B0] shadow-[4px_4px_0px_rgba(0,0,0,0.25)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
      >
        <span className="sr-only">Trigger sun block burst</span>
      </button>

      {/* Easter egg achievement toast */}
      {easterEggNotice && (
        <div className="fixed top-20 right-4 z-50 bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#FCEE4B] px-4 py-2.5 shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
          <div className="font-pixel text-[10px] text-[#FCEE4B]">ADVANCEMENT MADE!</div>
          <div className="font-mono text-xs text-[#FFFFFF] mt-0.5">Solar Block Burst</div>
        </div>
      )}

      {/* FLOATING PIXEL FIREFLIES & BURST CANVAS */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />

      {/* AUTONOMOUS PIXEL BOT CURSORS */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="hidden md:block absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute top-[22%] right-[28%] animate-bounce" style={{ animationDuration: '4.5s' }}>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-[#17DD62] border-2 border-[#141414]" />
              <span className="px-2 py-0.5 bg-[#141414]/85 text-[#FFFFFF] font-mono text-[10px] border border-[#4AEDD9]">
                AI Agent · Voice Loop
              </span>
            </div>
          </div>
          <div className="absolute top-[52%] right-[16%] animate-bounce" style={{ animationDuration: '5.5s', animationDelay: '1s' }}>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-[#4AEDD9] border-2 border-[#141414]" />
              <span className="px-2 py-0.5 bg-[#141414]/85 text-[#FFFFFF] font-mono text-[10px] border border-[#FCEE4B]">
                ML · Model Inference
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TOP: Greeting + F3 Debug Coordinates HUD */}
      <div className="relative z-20 max-w-7xl mx-auto w-full flex flex-wrap items-center justify-between gap-2">
        <span className="inline-block px-2.5 py-1 bg-[#141414]/75 text-[#FFFFFF] font-mono text-xs border border-[#555555]">
          Hey, I’m
        </span>

        {isDesktop && isInsideHero && (
          <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 bg-[#141414]/75 text-[#F5F5F5] font-mono text-[11px] border border-[#555555]">
            <span className="w-2 h-2 bg-[#17DD62]" />
            <span>
              XYZ: {String(Math.round(cursorPos.x)).padStart(4, '0')} / {String(Math.round(cursorPos.y)).padStart(4, '0')} / Biome: Overworld
            </span>
          </div>
        )}
      </div>

      {/* MAIN HERO STAGE: Typewriter Pixel Name (No overflow at 320px-1920px) */}
      <div className="relative z-20 max-w-7xl mx-auto w-full my-auto py-4">
        <motion.div
          style={
            isDesktop && !prefersReducedMotion
              ? { transform: `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0)` }
              : undefined
          }
          className="select-none"
        >
          {/* Desktop & Tablet: 2 Lines */}
          <div className="hidden sm:block">
            <h1
              aria-label="DEEPAK DESAI"
              className="font-pixel-display text-[#1E1E1E] uppercase text-[clamp(1.65rem,4.6vw,4.5rem)] leading-[1.15] drop-shadow-[4px_4px_0px_#FFFFFF] flex items-baseline flex-wrap"
            >
              <span>{'DEEPAK DESAI'.slice(0, Math.min(typedCount, 12))}</span>
              {typedCount <= 12 && <Cursor />}
            </h1>
            <h1
              aria-label="GANNAMANENI"
              className="font-pixel-display text-[#1E1E1E] uppercase text-[clamp(1.65rem,4.6vw,4.5rem)] leading-[1.15] mt-2 drop-shadow-[4px_4px_0px_#FFFFFF] min-h-[1.15em] flex items-baseline flex-wrap"
            >
              <span>{typedCount > 12 ? 'GANNAMANENI'.slice(0, typedCount - 12) : ''}</span>
              {typedCount > 12 && <Cursor />}
            </h1>
          </div>

          {/* Mobile: 3 Lines fitted cleanly for 320px–639px */}
          <div className="block sm:hidden">
            <h1 className="font-pixel-display text-[#1E1E1E] uppercase text-[clamp(1.25rem,7.2vw,2.1rem)] leading-[1.2] drop-shadow-[3px_3px_0px_#FFFFFF] flex items-baseline">
              <span>{'DEEPAK'.slice(0, Math.min(typedCount, 6))}</span>
              {typedCount <= 6 && <Cursor />}
            </h1>
            <h1 className="font-pixel-display text-[#1E1E1E] uppercase text-[clamp(1.25rem,7.2vw,2.1rem)] leading-[1.2] mt-1 drop-shadow-[3px_3px_0px_#FFFFFF] min-h-[1.2em] flex items-baseline">
              <span>{typedCount > 6 ? 'DESAI'.slice(0, Math.min(typedCount - 6, 5)) : ''}</span>
              {typedCount > 6 && typedCount <= 11 && <Cursor />}
            </h1>
            <h1 className="font-pixel-display text-[#1E1E1E] uppercase text-[clamp(1.1rem,6.3vw,1.9rem)] leading-[1.2] mt-1 drop-shadow-[3px_3px_0px_#FFFFFF] min-h-[1.2em] flex items-baseline">
              <span>{typedCount > 11 ? 'GANNAMANENI'.slice(0, typedCount - 11) : ''}</span>
              {typedCount > 11 && <Cursor />}
            </h1>
          </div>
        </motion.div>
      </div>

      {/* FOREGROUND CONTROLS: Inventory Slots, Role Tooltips, Wooden Sign, Emerald CTA + Let's talk */}
      <div className="relative z-30 max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col items-start gap-3 max-w-2xl">
          {/* Social Links as Inventory Slots */}
          <div className="flex flex-wrap items-center gap-1.5">
            {socialLinks.map((item) => (
              <McSlot
                key={item.name}
                href={item.href}
                target={item.name === 'Email' ? '_self' : '_blank'}
                rel="noopener noreferrer"
                className="px-2.5 py-2 min-h-[44px] bg-[#8B8B8B]/95 text-[#FFFFFF]"
              >
                {item.icon}
                <span className="text-[11px] font-mono">{item.name}</span>
              </McSlot>
            ))}
          </div>

          {/* 4 Role Tags with Hover Item Tooltips */}
          <div className="flex flex-wrap gap-2">
            {roles.map((role) => (
              <McTooltip key={role.name} title={role.name} subtitle={role.tip}>
                <McTag rarity={role.rarity} className="cursor-help py-1 px-2.5">
                  {role.name}
                </McTag>
              </McTooltip>
            ))}
          </div>

          {/* Wooden Sign: Looking for... */}
          <div className="mc-tex-plank border-[3px] border-[#3F2D17] px-3.5 py-2 shadow-[3px_3px_0px_rgba(0,0,0,0.45)] flex items-center gap-2 text-[#1E1E1E]">
            <span className="w-2.5 h-2.5 bg-[#17DD62] border border-[#141414] shrink-0" />
            <span className="font-mono text-[11px] sm:text-xs font-semibold">
              Looking for: Internships · Freelance projects · Full-time jobs
            </span>
          </div>

          {/* Big Green View Projects Button */}
          <McButton
            variant="emerald"
            href="#projects"
            onClick={scrollToProjects}
            className="w-full sm:w-auto px-6 py-3 text-xs sm:text-sm"
          >
            <span>View projects</span>
            <ArrowDown className="w-4 h-4" />
          </McButton>
        </div>

        {/* "Let's talk" Card — Visible on Desktop AND Mobile */}
        <div className="bg-[#2D2D34] text-[#F5F5F5] p-3 border-[3px] border-[#141414] shadow-[inset_2px_2px_0px_#4C4C58,inset_-2px_-2px_0px_#141414,4px_4px_0px_rgba(0,0,0,0.5)] flex items-center justify-between gap-3 w-full sm:w-auto self-start lg:self-end">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#5D9B3B] border-2 border-[#141414] font-pixel text-xs text-[#FFFFFF] flex items-center justify-center shrink-0">
              DG
            </div>
            <div className="flex flex-col text-left">
              <span className="font-pixel text-xs text-[#FCEE4B]">Let’s talk</span>
              <span className="font-mono text-[11px] text-[#D8D8D8]">Deepak</span>
            </div>
          </div>
          <McButton
            variant="gold"
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
            aria-label="Send email to Deepak"
            className="px-2.5 py-2 min-h-[40px]"
          >
            <ArrowUpRight className="w-4 h-4" />
          </McButton>
        </div>
      </div>
    </section>
  )
}
