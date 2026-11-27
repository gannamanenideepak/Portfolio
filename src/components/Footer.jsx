import React from 'react'
import { ArrowUp } from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-[#AA817E]/40 bg-[#504027] py-8 text-xs text-[#FBEED2]/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-serif font-black text-sm text-[#FBEED2]">
            Deepak Desai Gannamaneni
          </span>
          <span className="text-[#FBEED2]/60">•</span>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>

        <div className="flex items-center gap-6">
          <span>Warm, editorial & performant design.</span>
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-lg bg-[#FBEED2] text-[#504027] hover:bg-[#FCCEAB] flex items-center justify-center transition-colors focus-visible:ring-2 focus-visible:ring-[#FBEED2]"
            aria-label="Back to top"
            type="button"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
