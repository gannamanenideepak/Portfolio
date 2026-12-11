import React from 'react'

// Original blocky pixel protagonist carrying a pixel sword.
// Uses CSS steps() for walking swing and breathing/blinking when idle.
export default function HeroCharacter({
  facing = 'right',
  isWalking = false,
  walkSpeed = 1,
  showIntroBubble = false,
  prefersReducedMotion = false,
}) {
  const duration = `${(0.42 / Math.max(0.7, walkSpeed)).toFixed(2)}s`

  return (
    <div className="relative flex flex-col items-center select-none pointer-events-none">
      {/* Intro Speech Bubble */}
      {showIntroBubble && (
        <div className="mb-2 px-3 py-1.5 bg-[#FFFFFF] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[3px_3px_0px_rgba(0,0,0,0.45)] font-pixel text-[11px] sm:text-xs whitespace-nowrap">
          I&apos;m Deepak.
        </div>
      )}

      {/* Character Sprite (flipped on left walk) */}
      <div
        className={`transition-transform duration-150 ${
          !isWalking && !prefersReducedMotion ? 'mc-idle-bob' : ''
        }`}
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <svg
          width="68"
          height="92"
          viewBox="0 0 24 32"
          fill="none"
          className="pixelated drop-shadow-[3px_3px_0px_rgba(0,0,0,0.4)]"
          aria-hidden="true"
        >
          {/* Hair & Square Head */}
          <rect x="7" y="1" width="10" height="3" fill="#2A1D14" />
          <rect x="6" y="3" width="12" height="8" fill="#E2A87E" />
          <rect x="6" y="2" width="12" height="2" fill="#2A1D14" />
          {/* Eyes */}
          <rect x="9" y="6" width="2" height="2" fill="#1E1E1E" />
          <rect x="14" y="6" width="2" height="2" fill="#1E1E1E" />
          {/* Subtle smile */}
          <rect x="11" y="9" width="3" height="1" fill="#9A5B3E" />

          {/* Back Arm */}
          <g
            className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-b' : ''}
            style={{ animationDuration: duration }}
          >
            <rect x="3" y="12" width="3" height="8" fill="#3B6E9C" />
            <rect x="3" y="18" width="3" height="2" fill="#E2A87E" />
          </g>

          {/* Back Leg */}
          <g
            className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-b' : ''}
            style={{ animationDuration: duration }}
          >
            <rect x="8" y="21" width="4" height="8" fill="#3B4252" />
            <rect x="8" y="28" width="4" height="2" fill="#1E1E1E" />
          </g>

          {/* Boxy Torso (Emerald/Teal Adventure Tunic) */}
          <rect x="6" y="11" width="12" height="10" fill="#4AEDD9" />
          <rect x="6" y="11" width="12" height="2" fill="#2D8C82" />
          <rect x="6" y="19" width="12" height="2" fill="#593D29" />
          <rect x="11" y="19" width="2" height="2" fill="#FCEE4B" />

          {/* Front Leg */}
          <g
            className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-a' : ''}
            style={{ animationDuration: duration }}
          >
            <rect x="12" y="21" width="4" height="8" fill="#4C566A" />
            <rect x="12" y="28" width="4" height="2" fill="#1E1E1E" />
          </g>

          {/* Front Arm + Original Pixel Sword */}
          <g
            className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-a' : ''}
            style={{ animationDuration: duration }}
          >
            <rect x="17" y="12" width="3" height="8" fill="#5D9B3B" />
            <rect x="17" y="18" width="3" height="2" fill="#E2A87E" />
            {/* Sword Handle & Guard */}
            <rect x="19" y="17" width="2" height="2" fill="#593D29" />
            <rect x="18" y="15" width="4" height="2" fill="#FCEE4B" />
            {/* Diamond-Cyan Pixel Blade */}
            <rect x="20" y="7" width="2" height="8" fill="#4AEDD9" />
            <rect x="21" y="5" width="2" height="2" fill="#FFFFFF" />
          </g>
        </svg>
      </div>
    </div>
  )
}
