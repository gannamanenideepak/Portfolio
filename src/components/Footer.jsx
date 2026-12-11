import React from 'react'
import McButton from './mc/McButton'

function PixelLadderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 12 12" fill="none" className="pixelated" aria-hidden="true">
      <rect x="2" y="1" width="2" height="10" fill="#593D29" />
      <rect x="8" y="1" width="2" height="10" fill="#593D29" />
      <rect x="2" y="3" width="8" height="2" fill="#B8945F" />
      <rect x="2" y="7" width="8" height="2" fill="#B8945F" />
    </svg>
  )
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t-4 border-[#292929] mc-tex-bedrock py-8 text-xs text-[#E5E5E5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <span className="font-pixel text-xs sm:text-sm text-[#FCEE4B]">
            Deepak Desai Gannamaneni
          </span>
          <span className="text-[#8B8B8B]">•</span>
          <span className="font-mono">© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[#C6C6C6]">Bedrock Layer · Y = -64</span>
          <McButton
            variant="stone"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="px-3 py-2 min-h-[44px]"
          >
            <PixelLadderIcon />
            <span className="text-[11px]">Top</span>
          </McButton>
        </div>
      </div>
    </footer>
  )
}
