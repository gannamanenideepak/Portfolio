import React, { useState } from 'react'
import HeroCharacter from './HeroCharacter'
import PixelPuppy from './PixelPuppy'
import WorldAnimals from './WorldAnimals'
import WorldScenery from './WorldScenery'
import { soundManager } from '../../utils/soundEffects'

const BIRDS = [
  { top: '13%', delay: '0s', duration: '28s' },
  { top: '19%', delay: '-11s', duration: '34s' },
  { top: '10%', delay: '-19s', duration: '30s' },
]

const STARS = [
  { left: '8%', top: '10%', size: 3 },
  { left: '16%', top: '22%', size: 2 },
  { left: '25%', top: '14%', size: 3 },
  { left: '36%', top: '8%', size: 2 },
  { left: '48%', top: '19%', size: 3 },
  { left: '58%', top: '11%', size: 2 },
  { left: '67%', top: '24%', size: 3 },
  { left: '78%', top: '15%', size: 2 },
  { left: '86%', top: '9%', size: 3 },
  { left: '93%', top: '21%', size: 2 },
]

export default function WorldStage({
  progress,
  facing,
  isWalking,
  walkSpeed,
  timeMode,
  prefersReducedMotion,
  showIntroBubble,
  hasOpenedChat,
  isChatThinking,
  onOpenChat,
  children,
}) {
  const isNight = timeMode === 'night'
  const [sunBurst, setSunBurst] = useState(false)

  const handleSunClick = () => {
    soundManager.playAchievement()
    setSunBurst(true)
    setTimeout(() => setSunBurst(false), 1200)
  }

  // 3 Parallax Hill Offsets + 1000vw World Track
  const hillsFarX = prefersReducedMotion ? 0 : -(progress * 12)
  const hillsMidX = prefersReducedMotion ? 0 : -(progress * 26)
  const hillsNearX = prefersReducedMotion ? 0 : -(progress * 44)
  const worldTrackX = -(progress * 100)

  return (
    <div
      className={`fixed inset-0 w-full h-screen overflow-hidden transition-colors duration-700 ${
        isNight ? 'bg-[#0D1120]' : 'bg-[#78A7FF]'
      }`}
    >
      {/* NIGHT STARS */}
      {isNight && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0">
          {STARS.map((s, idx) => (
            <div
              key={idx}
              className={`absolute bg-[#FFFFFF] ${!prefersReducedMotion ? 'animate-pulse' : ''}`}
              style={{
                left: s.left,
                top: s.top,
                width: `${s.size}px`,
                height: `${s.size}px`,
                animationDelay: `${idx * 0.3}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* PIXEL CLOUDS */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-12 h-36 pointer-events-none z-0 overflow-hidden transition-opacity duration-700 ${
            isNight ? 'opacity-25' : 'opacity-95'
          }`}
        >
          <div className="animate-cloud-slow absolute top-2 left-0 w-36 h-8 bg-[#FFFFFF] border-b-4 border-[#B8D4FF]" />
          <div
            className="animate-cloud-mid absolute top-16 left-0 w-44 h-9 bg-[#FFFFFF] border-b-4 border-[#B8D4FF]"
            style={{ animationDelay: '-20s' }}
          />
          {!isNight && (
            <div
              className="animate-cloud-slow absolute top-8 left-0 w-28 h-7 bg-[#FFFFFF] border-b-4 border-[#B8D4FF]"
              style={{ animationDelay: '-38s' }}
            />
          )}
        </div>
      )}

      {/* FLYING BIRDS (Day) / BATS (Night) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-44 pointer-events-none z-0 overflow-hidden">
          {BIRDS.map((b, idx) => (
            <div
              key={idx}
              className="animate-cloud-mid absolute left-0"
              style={{
                top: b.top,
                animationDuration: b.duration,
                animationDelay: b.delay,
              }}
            >
              <svg
                width="18"
                height="10"
                viewBox="0 0 12 6"
                fill="none"
                className="pixelated mc-wing-flap"
              >
                <rect x="0" y="1" width="3" height="2" fill={isNight ? '#8A4FFF' : '#1E1E1E'} />
                <rect x="3" y="3" width="6" height="2" fill={isNight ? '#5000FF' : '#1E1E1E'} />
                <rect x="9" y="1" width="3" height="2" fill={isNight ? '#8A4FFF' : '#1E1E1E'} />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* CLICKABLE PIXEL SUN / MOON */}
      <button
        type="button"
        onClick={handleSunClick}
        aria-label={isNight ? 'Pixel moon easter egg' : 'Pixel sun easter egg'}
        title="Click the sky!"
        className={`absolute top-14 right-6 sm:top-16 sm:right-14 z-10 w-12 h-12 sm:w-16 sm:h-16 transition-all duration-700 cursor-pointer ${
          isNight
            ? 'bg-[#E5E5E5] border-4 border-[#FFFFFF] shadow-[3px_3px_0px_rgba(0,0,0,0.4)]'
            : 'bg-[#FCEE4B] border-4 border-[#FFF8B0] shadow-[3px_3px_0px_rgba(0,0,0,0.2)]'
        } ${sunBurst ? 'scale-125' : 'hover:scale-105'}`}
      />

      {sunBurst && (
        <div className="fixed top-20 right-4 z-50 bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#FCEE4B] px-3 py-2 shadow-[3px_3px_0px_rgba(0,0,0,0.5)]">
          <div className="font-pixel text-[10px] text-[#FCEE4B]">SOLAR SPARK!</div>
        </div>
      )}

      {/* PARALLAX HILLS LAYER 1 (FAR — Desaturated + Small Tree Silhouettes) */}
      <div
        aria-hidden="true"
        className="absolute bottom-14 left-0 h-36 sm:h-44 w-[240vw] pointer-events-none z-0 flex items-end"
        style={{ transform: `translate3d(${hillsFarX}vw, 0, 0)` }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`relative w-[20vw] border-t-4 transition-colors duration-700 ${
              isNight ? 'bg-[#172814] border-[#243E1F]' : 'bg-[#699A58] border-[#84B871]'
            }`}
            style={{ height: `${80 + ((i * 31) % 62)}px` }}
          >
            {i % 2 === 0 && (
              <div
                className={`absolute -top-6 left-6 w-5 h-5 ${
                  isNight ? 'bg-[#172814]' : 'bg-[#5A8A4A]'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* PARALLAX HILLS LAYER 2 (MID — Stepped Pixel Edges) */}
      <div
        aria-hidden="true"
        className="absolute bottom-14 left-0 h-28 sm:h-32 w-[380vw] pointer-events-none z-0 flex items-end"
        style={{ transform: `translate3d(${hillsMidX}vw, 0, 0)` }}
      >
        {Array.from({ length: 19 }).map((_, i) => (
          <div
            key={i}
            className={`w-[20vw] border-t-4 transition-colors duration-700 ${
              isNight ? 'bg-[#1D3312] border-[#2E521C]' : 'bg-[#5D9B3B] border-[#76BA4E]'
            }`}
            style={{ height: `${54 + ((i * 23) % 44)}px` }}
          />
        ))}
      </div>

      {/* PARALLAX HILLS LAYER 3 (NEAR — Sharpest & Fastest) */}
      <div
        aria-hidden="true"
        className="absolute bottom-14 left-0 h-16 sm:h-20 w-[560vw] pointer-events-none z-0 flex items-end"
        style={{ transform: `translate3d(${hillsNearX}vw, 0, 0)` }}
      >
        {Array.from({ length: 28 }).map((_, i) => (
          <div
            key={i}
            className={`w-[20vw] border-t-4 transition-colors duration-700 ${
              isNight ? 'bg-[#14250C] border-[#223B16]' : 'bg-[#4B822D] border-[#66AA3F]'
            }`}
            style={{ height: `${28 + ((i * 17) % 30)}px` }}
          />
        ))}
      </div>

      {/* NIGHT FIREFLIES */}
      {isNight && !prefersReducedMotion && (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-16 h-40 pointer-events-none z-10">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="absolute w-1.5 h-1.5 bg-[#FCEE4B] animate-pulse"
              style={{
                left: `${(idx * 9 + 5) % 95}%`,
                bottom: `${(idx * 17) % 120}px`,
                animationDelay: `${idx * 0.25}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* WORLD 1000vw TRACK */}
      <div
        className="relative h-full w-[1000vw] flex z-10"
        style={{
          transform: `translate3d(${worldTrackX}vw, 0, 0)`,
          transition: prefersReducedMotion ? 'none' : 'transform 0.04s linear',
        }}
      >
        {/* Upgraded Pixel Trees, Flowers, Hay Bales, Ponds, Lanterns, Rocks */}
        <WorldScenery isNight={isNight} prefersReducedMotion={prefersReducedMotion} />

        {/* Roaming Animals (Day) & Skeletons (Night) */}
        <WorldAnimals timeMode={timeMode} prefersReducedMotion={prefersReducedMotion} />

        {/* Upgraded Grass + Dirt Surface Strip with Ore Specks */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-14 flex flex-col z-20 pointer-events-none">
          <div
            className={`h-1 w-full ${
              isNight ? 'bg-[#2E521C]' : 'bg-[#8CD45E]'
            }`}
          />
          <div
            className={`h-3.5 w-full mc-tex-grass ${isNight ? 'brightness-75' : ''}`}
          />
          <div
            className={`relative flex-1 w-full mc-tex-dirt border-t-2 border-[#593D29] ${
              isNight ? 'brightness-75' : ''
            }`}
          >
            {/* Stone & Gold Ore Specks Embedded in Dirt Layer */}
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className={`absolute top-2 w-2 h-2 ${
                  i % 4 === 0 ? 'bg-[#FCEE4B]' : 'bg-[#8B8B8B]'
                }`}
                style={{ left: `${2 + i * 4.1}%` }}
              />
            ))}
          </div>
        </div>

        {/* The 10 Station Slots */}
        {children}
      </div>

      {/* FIXED PUPPY (LEFT) + PROTAGONIST (RIGHT), CLEAR OF BOTTOM HOTBAR & ASK AI */}
      <div className="fixed bottom-14 left-[33%] sm:left-[10%] z-30 flex items-end gap-1.5 sm:gap-2.5 pointer-events-none scale-[0.78] sm:scale-100 origin-bottom-left">
        <div className="pointer-events-auto">
          <PixelPuppy
            facing={facing}
            isWalking={isWalking}
            timeMode={timeMode}
            hasOpenedChat={hasOpenedChat}
            isThinking={isChatThinking}
            onClick={onOpenChat}
            prefersReducedMotion={prefersReducedMotion}
          />
        </div>
        <HeroCharacter
          facing={facing}
          isWalking={isWalking}
          walkSpeed={walkSpeed}
          showIntroBubble={showIntroBubble}
          prefersReducedMotion={prefersReducedMotion}
        />
      </div>
    </div>
  )
}
