import React from 'react'

// Original pixel-art trees (4 variants: oak, bush, birch, sapling)
export function PixelTree({ variant = 'oak', isNight = false, sway = false }) {
  const leafLight = isNight ? '#355D22' : '#76BA4E'
  const leafMid = isNight ? '#264218' : '#5D9B3B'
  const leafDark = isNight ? '#192D10' : '#3F7024'

  if (variant === 'sapling') {
    return (
      <div className="flex flex-col items-center">
        <svg width="24" height="32" viewBox="0 0 12 16" fill="none" className="pixelated">
          <rect x="5" y="9" width="2" height="7" fill="#593D29" />
          <rect x="3" y="4" width="6" height="5" fill={leafMid} />
          <rect x="4" y="2" width="4" height="3" fill={leafLight} />
          <rect x="7" y="6" width="2" height="3" fill={leafDark} />
        </svg>
        <div className="w-5 h-1 bg-[#141414]/30" />
      </div>
    )
  }

  if (variant === 'bush') {
    return (
      <div className="flex flex-col items-center">
        <svg width="48" height="44" viewBox="0 0 16 14" fill="none" className="pixelated">
          <rect x="6" y="9" width="4" height="5" fill="#593D29" />
          <rect x="2" y="4" width="12" height="6" fill={leafMid} />
          <rect x="4" y="2" width="8" height="3" fill={leafLight} />
          <rect x="10" y="6" width="4" height="4" fill={leafDark} />
        </svg>
        <div className="w-10 h-1.5 bg-[#141414]/30" />
      </div>
    )
  }

  if (variant === 'birch') {
    return (
      <div className="flex flex-col items-center">
        <svg
          width="54"
          height="92"
          viewBox="0 0 18 30"
          fill="none"
          className={`pixelated ${sway ? 'mc-idle-bob' : ''}`}
        >
          {/* White & Black Birch Trunk */}
          <rect x="7" y="13" width="4" height="17" fill="#E5E5E5" />
          <rect x="7" y="15" width="2" height="2" fill="#2D2D34" />
          <rect x="9" y="20" width="2" height="2" fill="#2D2D34" />
          <rect x="7" y="25" width="2" height="2" fill="#2D2D34" />
          {/* Layered Leaf Crown */}
          <rect x="2" y="5" width="14" height="9" fill={leafMid} />
          <rect x="4" y="2" width="10" height="4" fill={leafLight} />
          <rect x="11" y="8" width="5" height="6" fill={leafDark} />
          <rect x="1" y="8" width="4" height="5" fill={leafDark} />
        </svg>
        <div className="w-11 h-1.5 bg-[#141414]/35" />
      </div>
    )
  }

  // Tall Oak Tree
  return (
    <div className="flex flex-col items-center">
      <svg
        width="64"
        height="104"
        viewBox="0 0 20 32"
        fill="none"
        className={`pixelated ${sway ? 'mc-idle-bob' : ''}`}
      >
        {/* Oak Trunk with Bark Detail */}
        <rect x="8" y="14" width="4" height="18" fill="#593D29" />
        <rect x="9" y="16" width="1" height="5" fill="#866043" />
        <rect x="10" y="23" width="1" height="5" fill="#3F2D17" />
        {/* 3-Layer Leaf Crown */}
        <rect x="2" y="6" width="16" height="9" fill={leafMid} />
        <rect x="4" y="2" width="12" height="5" fill={leafLight} />
        <rect x="13" y="8" width="5" height="7" fill={leafDark} />
        <rect x="2" y="11" width="5" height="4" fill={leafDark} />
      </svg>
      <div className="w-12 h-1.5 bg-[#141414]/35" />
    </div>
  )
}

// Irregularly spaced world scenery props across the 1000vw track
const SCENERY_ITEMS = [
  // Hero Overworld
  { type: 'tree', variant: 'oak', x: 1.5, layer: 'back' },
  { type: 'flower', color: '#E53935', x: 3.8 },
  { type: 'tuft', x: 5.2 },
  { type: 'fence', x: 6.8 },
  { type: 'pond', x: 8.6 },
  { type: 'tree', variant: 'sapling', x: 10.6 },
  // Village / Studies
  { type: 'tree', variant: 'birch', x: 12.2, layer: 'back' },
  { type: 'hay', x: 14.5 },
  { type: 'lantern', x: 16.5 },
  { type: 'flower', color: '#FCEE4B', x: 18.8 },
  { type: 'tree', variant: 'bush', x: 20.5 },
  // Mine / LeetCode, Contests, GitHub
  { type: 'rocks', x: 23.8 },
  { type: 'lantern', x: 26.2 },
  { type: 'mushroom', x: 28.5 },
  { type: 'rocks', x: 32.2 },
  { type: 'tuft', x: 35.8 },
  { type: 'lantern', x: 39.2 },
  { type: 'rocks', x: 42.8 },
  { type: 'tree', variant: 'oak', x: 46.5, layer: 'back' },
  // Crafting Hall / Research, Projects, Skills
  { type: 'fence', x: 51.2 },
  { type: 'sign', x: 54.5 },
  { type: 'tree', variant: 'birch', x: 58.2, layer: 'back' },
  { type: 'hay', x: 62.5 },
  { type: 'flower', color: '#4AEDD9', x: 66.4 },
  { type: 'tree', variant: 'bush', x: 70.8 },
  { type: 'mushroom', x: 74.5 },
  // Redstone Game Room
  { type: 'lantern', x: 79.2 },
  { type: 'rocks', x: 82.6 },
  { type: 'tuft', x: 85.4 },
  // Contact Campfire Clearing
  { type: 'tree', variant: 'oak', x: 89.2, layer: 'back' },
  { type: 'flower', color: '#E53935', x: 91.5 },
  { type: 'flower', color: '#FCEE4B', x: 93.2 },
  { type: 'pond', x: 95.4 },
  { type: 'tree', variant: 'sapling', x: 98.1 },
]

export default function WorldScenery({ isNight = false, prefersReducedMotion = false }) {
  return (
    <div aria-hidden="true" className="absolute inset-x-0 bottom-14 h-32 pointer-events-none z-10">
      {SCENERY_ITEMS.map((item, idx) => {
        if (item.type === 'tree') {
          return (
            <div key={idx} className="absolute bottom-0" style={{ left: `${item.x}%` }}>
              <PixelTree variant={item.variant} isNight={isNight} sway={!prefersReducedMotion} />
            </div>
          )
        }
        if (item.type === 'flower') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div
                className={`w-3 h-3 border border-[#1E1E1E] ${isNight ? 'ring-2 ring-[#FCEE4B]/40' : ''}`}
                style={{ backgroundColor: item.color }}
              />
              <div className="w-1 h-3 bg-[#3F7024]" />
            </div>
          )
        }
        if (item.type === 'tuft') {
          return (
            <div key={idx} className="absolute bottom-0 flex gap-0.5 items-end" style={{ left: `${item.x}%` }}>
              <div className={`w-1 h-3 ${isNight ? 'bg-[#264218]' : 'bg-[#5D9B3B]'}`} />
              <div className={`w-1 h-4 ${isNight ? 'bg-[#355D22]' : 'bg-[#76BA4E]'}`} />
              <div className={`w-1 h-2.5 ${isNight ? 'bg-[#264218]' : 'bg-[#5D9B3B]'}`} />
            </div>
          )
        }
        if (item.type === 'mushroom') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div className="w-4 h-2.5 bg-[#E53935] border border-[#1E1E1E]" />
              <div className="w-2 h-2 bg-[#F5EAD4] border-x border-[#1E1E1E]" />
            </div>
          )
        }
        if (item.type === 'fence') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div className="flex gap-2 items-end">
                <div className="w-2 h-7 bg-[#B8945F] border border-[#3F2D17]" />
                <div className="w-5 h-2 bg-[#B8945F] border-y border-[#3F2D17] mb-2 -mx-2" />
                <div className="w-2 h-7 bg-[#B8945F] border border-[#3F2D17]" />
              </div>
              <div className="w-8 h-1 bg-[#141414]/30" />
            </div>
          )
        }
        if (item.type === 'sign') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div className="w-8 h-5 bg-[#B8945F] border-2 border-[#3F2D17]" />
              <div className="w-1.5 h-4 bg-[#593D29]" />
            </div>
          )
        }
        if (item.type === 'hay') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div className="w-8 h-7 bg-[#FCEE4B] border-2 border-[#8A6D0B] flex items-center">
                <div className="w-full h-1 bg-[#E53935]" />
              </div>
            </div>
          )
        }
        if (item.type === 'rocks') {
          return (
            <div key={idx} className="absolute bottom-0 flex items-end gap-0.5" style={{ left: `${item.x}%` }}>
              <div className="w-5 h-4 bg-[#7E7E7E] border-2 border-[#373737]" />
              <div className="w-4 h-3 bg-[#8B8B8B] border-2 border-[#373737]" />
            </div>
          )
        }
        if (item.type === 'lantern') {
          return (
            <div key={idx} className="absolute bottom-0 flex flex-col items-center" style={{ left: `${item.x}%` }}>
              <div className="w-4 h-5 bg-[#2D2D34] border-2 border-[#141414] flex items-center justify-center">
                <div className={`w-2 h-3 ${isNight ? 'bg-[#FCEE4B] animate-torch' : 'bg-[#D4B483]'}`} />
              </div>
              <div className="w-1.5 h-5 bg-[#593D29]" />
            </div>
          )
        }
        if (item.type === 'pond') {
          return (
            <div
              key={idx}
              className={`absolute -bottom-3 w-16 h-3 border-t-2 border-[#1E1E1E] ${
                isNight ? 'bg-[#1D4E6B]' : 'bg-[#4AEDD9]'
              }`}
              style={{ left: `${item.x}%` }}
            />
          )
        }
        return null
      })}
    </div>
  )
}
