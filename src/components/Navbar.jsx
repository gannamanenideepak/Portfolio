import React, { useState, useEffect } from 'react'
import { Menu, X, ArrowUpRight, FileText, Volume2, VolumeX } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'
import McButton from './mc/McButton'
import McSlot from './mc/McSlot'
import { soundManager } from '../utils/soundEffects'

const NAV_LINKS = [
  { name: 'Studies', id: 'studies', href: '#studies', num: '1' },
  { name: 'DSA & GitHub', id: 'dsa-github', href: '#dsa-github', num: '2' },
  { name: 'Projects', id: 'projects', href: '#projects', num: '3' },
  { name: 'LinkedIn Games', id: 'games', href: '#games', num: '4' },
  { name: 'Contact', id: 'contact', href: '#contact', num: '5' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [soundOn, setSoundOn] = useState(() => soundManager.isEnabled())

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0
      setScrollProgress(pct)

      let current = ''
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160 && rect.bottom >= 120) {
            current = link.id
          }
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    soundManager.playClick()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleToggleSound = () => {
    const next = soundManager.toggle()
    setSoundOn(next)
  }

  return (
    <header className="sticky top-0 z-40 bg-[#2D2D34] border-b-[3px] border-[#141414] shadow-[0_4px_0px_rgba(0,0,0,0.4)]">
      {/* Thin XP-Style Scroll Progress Bar at Top */}
      <div
        className="w-full h-1.5 bg-[#141414] overflow-hidden"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-[#17DD62] transition-[width] duration-75"
          style={{
            width: `${scrollProgress}%`,
            backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 14px, rgba(0,0,0,0.35) 14px, rgba(0,0,0,0.35) 16px)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2">
        {/* Brand */}
        <a
          href="#"
          onClick={() => soundManager.playClick()}
          className="flex items-center gap-2 p-1 rounded-none focus-visible:ring-2 focus-visible:ring-[#4AEDD9]"
          aria-label="Deepak Desai - Home"
        >
          <span className="font-pixel text-base sm:text-lg text-[#FCEE4B] tracking-tight drop-shadow-[2px_2px_0px_#141414]">
            DG.
          </span>
          <span className="text-xs font-mono text-[#D8D8D8] hidden sm:inline border-l-2 border-[#555555] pl-2">
            Deepak Desai Gannamaneni
          </span>
        </a>

        {/* Desktop Hotbar Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#1E1E24] p-1 border-2 border-[#141414] shadow-[inset_2px_2px_0px_#0D0D10]" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id
            return (
              <McSlot
                key={link.name}
                href={link.href}
                active={isActive}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-2.5 py-1.5 min-h-[38px] font-pixel text-[11px]"
              >
                <span className="text-[9px] text-[#FCEE4B] mr-0.5">{link.num}</span>
                <span>{link.name}</span>
              </McSlot>
            )
          })}
        </nav>

        {/* Right Controls: Sound Toggle + Resume + Hire Me */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute retro sound effects' : 'Enable retro sound effects'}
            title={soundOn ? 'Sound: ON' : 'Sound: OFF'}
            className="w-11 h-11 inline-flex items-center justify-center bg-[#373737] text-[#F5F5F5] border-2 border-[#141414] shadow-[inset_2px_2px_0px_#686868,inset_-2px_-2px_0px_#1E1E1E] hover:bg-[#4A4A4A] transition-colors"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4 text-[#17DD62]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#C6C6C6]" />
            )}
          </button>

          {/* TODO: Drop your final resume PDF at Portfolio/public/resume.pdf */}
          <McButton
            variant="stone"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex px-3 py-2 text-[11px]"
            aria-label="Open Resume PDF"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </McButton>

          <McButton
            variant="emerald"
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
            className="px-3 py-2 text-[11px]"
          >
            <span>Hire me</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </McButton>

          {/* Mobile Hamburger */}
          <button
            onClick={() => {
              soundManager.playClick()
              setMobileMenuOpen(!mobileMenuOpen)
            }}
            className="lg:hidden w-11 h-11 inline-flex items-center justify-center bg-[#C6C6C6] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[inset_2px_2px_0px_#FFFFFF,inset_-2px_-2px_0px_#555555]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            type="button"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Inventory-Style Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#C6C6C6] border-t-[3px] border-[#1E1E1E] px-4 py-4 shadow-[inset_0_3px_0px_#FFFFFF]">
          <div className="text-[10px] font-pixel text-[#373737] mb-2 uppercase">
            Hotbar Inventory
          </div>
          <nav className="grid grid-cols-1 gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <McSlot
                key={link.name}
                href={link.href}
                active={activeSection === link.id}
                onClick={(e) => handleNavClick(e, link.href)}
                className="w-full justify-start px-3 py-2.5 min-h-[44px] font-pixel text-xs"
              >
                <span className="text-[#FCEE4B] mr-2">[{link.num}]</span>
                <span>{link.name}</span>
              </McSlot>
            ))}
            {/* TODO: Drop your final resume PDF at Portfolio/public/resume.pdf */}
            <McButton
              variant="plank"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full justify-start mt-1"
            >
              <FileText className="w-4 h-4" />
              <span>Resume (PDF)</span>
            </McButton>
          </nav>
        </div>
      )}
    </header>
  )
}
