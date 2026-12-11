import React, { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function PixelCursor() {
  const prefersReducedMotion = useReducedMotion()
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return
    const isFine = window.matchMedia('(pointer: fine)').matches
    if (!isFine) return
    setEnabled(true)

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      const interactive = e.target?.closest?.('a, button, input, [role="button"]')
      setHovering(Boolean(interactive))
    }
    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [prefersReducedMotion])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(${pos.x - 2}px, ${pos.y - 2}px, 0) rotate(${
          pressed ? '-28deg' : hovering ? '-12deg' : '0deg'
        })`,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[90] transition-transform duration-75 ease-out origin-top-left"
    >
      {/* Original Pixel Sword Cursor (tip at top-left 0,0) */}
      <svg
        width={hovering ? 34 : 30}
        height={hovering ? 34 : 30}
        viewBox="0 0 16 16"
        fill="none"
        className="pixelated drop-shadow-[2px_2px_0px_rgba(0,0,0,0.65)]"
      >
        {/* Blade Tip & Edge (Top-Left pointing) */}
        <rect x="0" y="0" width="2" height="2" fill="#FFFFFF" />
        <rect x="2" y="1" width="2" height="2" fill={hovering ? '#FCEE4B' : '#4AEDD9'} />
        <rect x="1" y="2" width="2" height="2" fill={hovering ? '#FCEE4B' : '#4AEDD9'} />
        <rect x="3" y="3" width="2" height="2" fill="#9AF7EC" />
        <rect x="5" y="4" width="2" height="2" fill={hovering ? '#FCEE4B' : '#4AEDD9'} />
        <rect x="4" y="5" width="2" height="2" fill="#2CA89A" />
        <rect x="6" y="6" width="2" height="2" fill={hovering ? '#FCEE4B' : '#4AEDD9'} />
        <rect x="7" y="7" width="2" height="2" fill="#2CA89A" />
        <rect x="8" y="8" width="2" height="2" fill={hovering ? '#FCEE4B' : '#4AEDD9'} />
        {/* Dark Blade Outline */}
        <rect x="2" y="0" width="1" height="1" fill="#141414" />
        <rect x="0" y="2" width="1" height="1" fill="#141414" />
        {/* Golden Crossguard */}
        <rect x="7" y="10" width="2" height="2" fill="#FCEE4B" />
        <rect x="10" y="7" width="2" height="2" fill="#FCEE4B" />
        <rect x="9" y="9" width="2" height="2" fill="#C49A1A" />
        {/* Wooden Hilt & Pommel */}
        <rect x="11" y="11" width="2" height="2" fill="#593D29" />
        <rect x="12" y="12" width="2" height="2" fill="#866043" />
        <rect x="13" y="13" width="2" height="2" fill="#C6C6C6" />
      </svg>
    </div>
  )
}
