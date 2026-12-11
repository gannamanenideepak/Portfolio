import React, { useState } from 'react'
import { Menu, X, FileText, ArrowUpRight, Sun, Moon, Volume2, VolumeX } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import { STATIONS } from '../../hooks/useWorldNavigation'
import McButton from '../mc/McButton'
import McSlot from '../mc/McSlot'
import { soundManager } from '../../utils/soundEffects'

export default function TopHud({
  timeMode,
  onToggleTime,
  activeStation,
  onSelectStation,
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [soundOn, setSoundOn] = useState(() => soundManager.isEnabled())

  const handleToggleSound = () => {
    const next = soundManager.toggle()
    setSoundOn(next)
  }

  const handleStationPick = (idx) => {
    soundManager.playClick()
    setMenuOpen(false)
    onSelectStation(idx)
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 pt-2.5 flex items-center justify-between gap-2">
        {/* Left: Brand Badge (matches Craft a Game top-left status tag) */}
        <button
          type="button"
          onClick={() => handleStationPick(0)}
          className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 bg-[#1E3B18]/90 text-[#17DD62] border-2 border-[#5D9B3B] shadow-[2px_2px_0px_rgba(0,0,0,0.4)] font-pixel text-[11px] sm:text-xs min-h-[40px]"
          aria-label="Go to start of world"
        >
          <span>DG.</span>
          <span className="hidden sm:inline text-[#FFFFFF] font-mono text-[11px]">
            Deepak Desai
          </span>
        </button>

        {/* Right Controls (compact & single-line on 320px-375px mobile) */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2">
          <McButton
            variant="stone"
            onClick={onToggleTime}
            aria-label={`Switch to ${timeMode === 'day' ? 'night' : 'day'} theme`}
            className="px-2 sm:px-3 py-1.5 min-h-[36px] sm:min-h-[40px] text-[10px] sm:text-[11px] whitespace-nowrap"
          >
            {timeMode === 'day' ? (
              <Sun className="w-3.5 h-3.5 text-[#8A6D0B] shrink-0" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[#5000FF] shrink-0" />
            )}
            <span className="sm:hidden">{timeMode === 'day' ? 'Day' : 'Night'}</span>
            <span className="hidden sm:inline">Time: {timeMode === 'day' ? 'Day' : 'Night'}</span>
          </McButton>

          <McButton
            variant="stone"
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
            className="px-2 sm:px-3 py-1.5 min-h-[36px] sm:min-h-[40px] text-[10px] sm:text-[11px] whitespace-nowrap"
          >
            {soundOn ? (
              <Volume2 className="w-3.5 h-3.5 text-[#3F7024] shrink-0" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#555555] shrink-0" />
            )}
            <span className="hidden sm:inline">Sound: {soundOn ? 'ON' : 'OFF'}</span>
          </McButton>

          <McButton
            variant={menuOpen ? 'emerald' : 'stone'}
            onClick={() => {
              soundManager.playClick()
              setMenuOpen((prev) => !prev)
            }}
            aria-label="Toggle world menu"
            aria-expanded={menuOpen}
            className="px-2 sm:px-3 py-1.5 min-h-[36px] sm:min-h-[40px] text-[10px] sm:text-[11px] whitespace-nowrap"
          >
            {menuOpen ? <X className="w-3.5 h-3.5 shrink-0" /> : <Menu className="w-3.5 h-3.5 shrink-0" />}
            <span>Menu</span>
          </McButton>
        </div>
      </div>

      {/* Inventory Menu Drawer */}
      {menuOpen && (
        <div className="pointer-events-auto max-w-7xl mx-auto px-3 sm:px-6 mt-2 flex justify-end">
          <div className="w-full sm:w-80 bg-[#C6C6C6] text-[#1E1E1E] border-[3px] border-[#1E1E1E] shadow-[inset_3px_3px_0px_#FFFFFF,inset_-3px_-3px_0px_#555555,4px_4px_0px_rgba(0,0,0,0.5)] p-3.5">
            <div className="font-pixel text-[11px] text-[#373737] mb-2 uppercase">
              World Stations
            </div>
            <nav className="grid grid-cols-1 gap-1.5" aria-label="Station navigation">
              {STATIONS.map((s) => (
                <McSlot
                  key={s.id}
                  active={activeStation === s.index}
                  onClick={() => handleStationPick(s.index)}
                  className="w-full justify-between px-3 py-2 min-h-[44px] font-pixel text-xs cursor-pointer"
                >
                  <span>{s.label}</span>
                  <span className="text-[10px] font-mono text-[#FCEE4B]">[{s.index + 1}]</span>
                </McSlot>
              ))}
            </nav>

            <div className="mt-3 pt-3 border-t-2 border-[#8B8B8B] grid grid-cols-2 gap-2">
              {/* TODO: Drop your final resume PDF at Portfolio/public/resume.pdf */}
              <McButton
                variant="plank"
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] px-2 py-2"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </McButton>

              <McButton
                variant="emerald"
                href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
                className="text-[11px] px-2 py-2"
              >
                <span>Hire me</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </McButton>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
