import React from 'react'

// Original pixel puppy companion — acts as the RAG chatbot trigger.
export default function PixelPuppy({
  facing = 'right',
  isWalking = false,
  walkSpeed = 1,
  timeMode = 'day',
  hasOpenedChat = false,
  isThinking = false,
  onClick,
  prefersReducedMotion = false,
}) {
  const isSleeping = timeMode === 'night' && !isWalking && !isThinking
  const walkStyle =
    isWalking && !prefersReducedMotion
      ? { animationDuration: `${0.36 / Math.max(0.8, walkSpeed)}s` }
      : undefined

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Speech Bubble: visible until chat opened once, or "..." when thinking */}
      {isThinking ? (
        <div className="mb-2 px-3 py-1.5 bg-[#FFFFFF] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[3px_3px_0px_rgba(0,0,0,0.45)] font-pixel text-xs animate-bounce">
          ...
        </div>
      ) : !hasOpenedChat ? (
        <button
          type="button"
          onClick={onClick}
          className="mb-1.5 w-36 sm:w-44 p-2 bg-[#FFFDF5] text-[#1E1E1E] border-2 border-[#1E1E1E] shadow-[3px_3px_0px_rgba(0,0,0,0.45)] text-left cursor-pointer hover:bg-[#FCEE4B]/30 transition-colors"
        >
          <div className="inline-block px-1.5 py-0.5 bg-[#17DD62] text-[#1E1E1E] border border-[#1E1E1E] font-pixel text-[8px] mb-1">
            ASK ME
          </div>
          <p className="font-mono text-[9px] sm:text-[10px] leading-snug font-semibold">
            Woof! I&apos;m Deepak&apos;s puppy. Click me!
          </p>
        </button>
      ) : null}

      {/* Interactive Pixel Puppy Button (Keyboard Tab + Enter accessible) */}
      <button
        type="button"
        onClick={onClick}
        aria-label="Open Deepak's AI Puppy Assistant"
        title="Ask Deepak's Puppy (RAG Chatbot)"
        className="p-1 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#4AEDD9] transition-transform duration-150 hover:scale-105 active:translate-y-0.5"
        style={{
          transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        <svg
          width="52"
          height="42"
          viewBox="0 0 20 16"
          fill="none"
          className="pixelated drop-shadow-[2px_2px_0px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        >
          {/* Wagging Tail */}
          <g
            className={
              prefersReducedMotion
                ? ''
                : isThinking
                ? 'mc-tail-wag-fast'
                : 'mc-tail-wag'
            }
          >
            <rect x="1" y="7" width="4" height="2" fill="#D4B483" />
          </g>

          {/* Puppy Body */}
          <rect x="4" y="7" width="9" height="5" fill="#E5E5E5" />
          {/* Red Collar */}
          <rect x="11" y="7" width="2" height="5" fill="#E53935" />

          {/* Legs */}
          {isSleeping ? (
            <>
              <rect x="4" y="11" width="3" height="2" fill="#C6C6C6" />
              <rect x="10" y="11" width="3" height="2" fill="#C6C6C6" />
            </>
          ) : (
            <>
              <g className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-a' : ''} style={walkStyle}>
                <rect x="5" y="12" width="2" height="3" fill="#C6C6C6" />
              </g>
              <g className={isWalking && !prefersReducedMotion ? 'mc-walk-leg-b' : ''} style={walkStyle}>
                <rect x="10" y="12" width="2" height="3" fill="#C6C6C6" />
              </g>
            </>
          )}

          {/* Head */}
          <rect x="11" y="3" width="7" height="6" fill="#F5F5F5" />
          {/* Floppy Ear */}
          <rect x="11" y="3" width="2" height="4" fill="#866043" />
          {/* Snout & Nose */}
          <rect x="16" y="6" width="3" height="3" fill="#D4B483" />
          <rect x="18" y="6" width="1" height="1" fill="#141414" />

          {/* Eyes (closed when sleeping at night) */}
          {isSleeping ? (
            <rect x="14" y="5" width="2" height="1" fill="#1E1E1E" />
          ) : (
            <rect x="14" y="4" width="2" height="2" fill="#1E1E1E" />
          )}
        </svg>
      </button>
    </div>
  )
}
