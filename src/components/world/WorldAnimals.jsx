import React, { useState, useEffect } from 'react'

// Original pixel animals positioned across the 1000vw world (% of track).
const INITIAL_ANIMALS = [
  { id: 'pig-1', type: 'pig', x: 5, dir: 1, state: 'walk' },
  { id: 'sheep-1', type: 'sheep', x: 13, dir: -1, state: 'idle' },
  { id: 'chicken-1', type: 'chicken', x: 22, dir: 1, state: 'walk' },
  { id: 'cow-1', type: 'cow', x: 34, dir: -1, state: 'walk' },
  { id: 'rabbit-1', type: 'rabbit', x: 46, dir: 1, state: 'idle' },
  { id: 'pig-2', type: 'pig', x: 58, dir: -1, state: 'walk' },
  { id: 'sheep-2', type: 'sheep', x: 69, dir: 1, state: 'walk' },
  { id: 'cow-2', type: 'cow', x: 81, dir: -1, state: 'idle' },
  { id: 'chicken-2', type: 'chicken', x: 92, dir: 1, state: 'walk' },
]

// Night-only original pixel skeletons patrolling the world
const INITIAL_SKELETONS = [
  { id: 'skel-1', x: 16, dir: 1 },
  { id: 'skel-2', x: 38, dir: -1 },
  { id: 'skel-3', x: 63, dir: 1 },
  { id: 'skel-4', x: 86, dir: -1 },
]

function SkeletonSprite({ walking }) {
  return (
    <svg width="34" height="52" viewBox="0 0 14 22" fill="none" className="pixelated drop-shadow-[2px_2px_0px_rgba(0,0,0,0.6)]">
      {/* Skull */}
      <rect x="4" y="1" width="6" height="5" fill="#E5E5E5" />
      <rect x="5" y="3" width="1" height="1" fill="#141414" />
      <rect x="8" y="3" width="1" height="1" fill="#141414" />
      <rect x="6" y="5" width="2" height="1" fill="#8B8B8B" />
      {/* Ribcage Spine */}
      <rect x="5" y="6" width="4" height="6" fill="#C6C6C6" />
      <rect x="6" y="7" width="2" height="1" fill="#2D2D34" />
      <rect x="6" y="9" width="2" height="1" fill="#2D2D34" />
      {/* Arms + Pixel Bow */}
      <rect x="3" y="7" width="2" height="5" fill="#E5E5E5" />
      <rect x="9" y="7" width="3" height="2" fill="#E5E5E5" />
      <rect x="12" y="5" width="1" height="6" fill="#866043" />
      <rect x="11" y="6" width="1" height="4" fill="#C6C6C6" />
      {/* Legs */}
      <g className={walking ? 'mc-walk-leg-a' : ''}>
        <rect x="5" y="12" width="2" height="8" fill="#D8D8D8" />
      </g>
      <g className={walking ? 'mc-walk-leg-b' : ''}>
        <rect x="7" y="12" width="2" height="8" fill="#B5B5B5" />
      </g>
    </svg>
  )
}

function AnimalSprite({ type, sleeping }) {
  if (type === 'pig') {
    return (
      <svg width="36" height="28" viewBox="0 0 18 14" fill="none" className="pixelated">
        <rect x="3" y="4" width="10" height="6" fill="#F29EB0" />
        <rect x="11" y="3" width="5" height="5" fill="#F7B2C1" />
        <rect x="14" y="5" width="2" height="2" fill="#D97A8F" />
        <rect x="12" y="4" width="1" height={sleeping ? 1 : 2} fill="#1E1E1E" />
        <rect x="4" y="10" width="2" height="3" fill="#D97A8F" />
        <rect x="10" y="10" width="2" height="3" fill="#D97A8F" />
      </svg>
    )
  }
  if (type === 'cow') {
    return (
      <svg width="42" height="32" viewBox="0 0 20 16" fill="none" className="pixelated">
        <rect x="3" y="5" width="11" height="7" fill="#593D29" />
        <rect x="6" y="6" width="4" height="4" fill="#F5F5F5" />
        <rect x="13" y="3" width="5" height="6" fill="#593D29" />
        <rect x="13" y="2" width="1" height="2" fill="#C6C6C6" />
        <rect x="17" y="2" width="1" height="2" fill="#C6C6C6" />
        <rect x="15" y="4" width="1" height={sleeping ? 1 : 2} fill="#1E1E1E" />
        <rect x="4" y="12" width="2" height="3" fill="#3F2D17" />
        <rect x="11" y="12" width="2" height="3" fill="#3F2D17" />
      </svg>
    )
  }
  if (type === 'sheep') {
    return (
      <svg width="38" height="30" viewBox="0 0 18 14" fill="none" className="pixelated">
        <rect x="3" y="4" width="10" height="6" fill="#FFFFFF" />
        <rect x="12" y="4" width="4" height="4" fill="#D4B483" />
        <rect x="14" y="5" width="1" height={sleeping ? 1 : 2} fill="#1E1E1E" />
        <rect x="4" y="10" width="2" height="3" fill="#866043" />
        <rect x="10" y="10" width="2" height="3" fill="#866043" />
      </svg>
    )
  }
  if (type === 'chicken') {
    return (
      <svg width="24" height="24" viewBox="0 0 12 12" fill="none" className="pixelated">
        <rect x="3" y="5" width="6" height="4" fill="#FFFFFF" />
        <rect x="7" y="2" width="3" height="4" fill="#FFFFFF" />
        <rect x="10" y="3" width="2" height="1" fill="#FCEE4B" />
        <rect x="8" y="6" width="1" height="2" fill="#E53935" />
        <rect x="8" y="3" width="1" height="1" fill="#1E1E1E" />
        <rect x="5" y="9" width="1" height="2" fill="#FCEE4B" />
      </svg>
    )
  }
  return (
    <svg width="24" height="24" viewBox="0 0 12 12" fill="none" className="pixelated">
      <rect x="3" y="6" width="6" height="4" fill="#D4B483" />
      <rect x="7" y="4" width="3" height="3" fill="#D4B483" />
      <rect x="7" y="1" width="1" height="3" fill="#B8945F" />
      <rect x="9" y="1" width="1" height="3" fill="#B8945F" />
      <rect x="8" y="5" width="1" height="1" fill="#1E1E1E" />
    </svg>
  )
}

export default function WorldAnimals({ timeMode = 'day', prefersReducedMotion = false }) {
  const [animals, setAnimals] = useState(INITIAL_ANIMALS)
  const [skeletons, setSkeletons] = useState(INITIAL_SKELETONS)

  useEffect(() => {
    if (prefersReducedMotion) return

    const timer = setInterval(() => {
      if (document.hidden) return

      if (timeMode === 'day') {
        setAnimals((prev) =>
          prev.map((a) => {
            const roll = Math.random()
            let nextState = a.state
            let nextDir = a.dir
            if (roll < 0.22) nextState = 'idle'
            else if (roll < 0.55) nextState = 'walk'
            if (roll > 0.88) nextDir = -a.dir

            let nextX = a.x
            if (nextState === 'walk') {
              nextX += nextDir * 0.2
              if (nextX < 2) {
                nextX = 2
                nextDir = 1
              } else if (nextX > 97) {
                nextX = 97
                nextDir = -1
              }
            }
            return { ...a, x: nextX, dir: nextDir, state: nextState }
          })
        )
      } else {
        setSkeletons((prev) =>
          prev.map((s) => {
            let nextDir = s.dir
            if (Math.random() > 0.92) nextDir = -s.dir
            let nextX = s.x + nextDir * 0.28
            if (nextX < 4) {
              nextX = 4
              nextDir = 1
            } else if (nextX > 95) {
              nextX = 95
              nextDir = -1
            }
            return { ...s, x: nextX, dir: nextDir }
          })
        )
      }
    }, 650)

    return () => clearInterval(timer)
  }, [timeMode, prefersReducedMotion])

  const isNight = timeMode === 'night'

  return (
    <div aria-hidden="true" className="absolute inset-x-0 bottom-14 h-16 pointer-events-none z-20">
      {/* Ground Animals (Active in Day, Sleeping at Night) */}
      {animals.map((a) => (
        <div
          key={a.id}
          className="absolute bottom-0 transition-all duration-500 ease-linear flex flex-col items-center"
          style={{
            left: `${a.x}%`,
            transform: `scaleX(${a.dir})`,
          }}
        >
          <AnimalSprite type={a.type} sleeping={isNight} />
          <div className="w-7 h-1 bg-[#141414]/35 -mt-0.5" />
        </div>
      ))}

      {/* Night Skeletons */}
      {isNight &&
        skeletons.map((s) => (
          <div
            key={s.id}
            className="absolute bottom-0 transition-all duration-500 ease-linear flex flex-col items-center"
            style={{
              left: `${s.x}%`,
              transform: `scaleX(${s.dir})`,
            }}
          >
            <SkeletonSprite walking={!prefersReducedMotion} />
            <div className="w-6 h-1 bg-[#141414]/45 -mt-0.5" />
          </div>
        ))}
    </div>
  )
}
