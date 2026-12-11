import React from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Home,
  GraduationCap,
  Code2,
  Trophy,
  GitBranch,
  FileText,
  Hammer,
  Sparkles,
  Gamepad2,
  Flame
} from 'lucide-react'
import { STATIONS, TOTAL_STATIONS } from '../../hooks/useWorldNavigation'
import McSlot from '../mc/McSlot'
import McButton from '../mc/McButton'

const STATION_ICONS = [
  Home,
  GraduationCap,
  Code2,
  Trophy,
  GitBranch,
  FileText,
  Hammer,
  Sparkles,
  Gamepad2,
  Flame,
]

export default function BottomHotbar({
  progress,
  activeStation,
  onSelectStation,
  onStep,
}) {
  const pct = Math.min(100, Math.max(0, (progress / (TOTAL_STATIONS - 1)) * 100))

  return (
    <div className="fixed bottom-2 sm:bottom-3 inset-x-0 z-40 pointer-events-none px-1.5 sm:px-4">
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-1.5">
        {/* Thin World Progress Bar */}
        <div className="w-full max-w-[280px] sm:max-w-[440px] h-1.5 bg-[#141414] border border-[#373737] overflow-hidden">
          <div
            className="h-full bg-[#17DD62] transition-[width] duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Hotbar + Left/Right Walk Controls (fitted cleanly down to 320px) */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-1.5 max-w-full">
          <McButton
            variant="dark"
            onClick={() => onStep(-1)}
            aria-label="Walk left"
            className="px-1 sm:px-2.5 py-1 min-h-[34px] sm:min-h-[40px] min-w-[28px] sm:min-w-[44px]"
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </McButton>

          <div className="flex items-center gap-0.5 sm:gap-1 bg-[#1E1E24] p-0.5 sm:p-1 border-2 sm:border-[3px] border-[#373737] shadow-[inset_2px_2px_0px_#0D0D10,3px_3px_0px_rgba(0,0,0,0.45)]">
            {STATIONS.map((station) => {
              const Icon = STATION_ICONS[station.index] || Home
              const isActive = activeStation === station.index
              return (
                <McSlot
                  key={station.id}
                  active={isActive}
                  onClick={() => onSelectStation(station.index)}
                  aria-label={`Walk to ${station.label}`}
                  title={station.label}
                  className="w-[22px] h-7 sm:w-9 sm:h-10 flex-col gap-0 cursor-pointer"
                >
                  <Icon className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                  <span className="hidden md:inline text-[7px] font-pixel leading-none mt-0.5">
                    {station.short}
                  </span>
                </McSlot>
              )
            })}
          </div>

          <McButton
            variant="dark"
            onClick={() => onStep(1)}
            aria-label="Walk right"
            className="px-1 sm:px-2.5 py-1 min-h-[34px] sm:min-h-[40px] min-w-[28px] sm:min-w-[44px]"
          >
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </McButton>
        </div>
      </div>
    </div>
  )
}
