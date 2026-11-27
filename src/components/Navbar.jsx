import React, { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Studies', href: '#studies' },
    { name: 'DSA & GitHub', href: '#dsa-github' },
    { name: 'Projects', href: '#projects' },
    { name: 'LinkedIn Games', href: '#games' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-[#FBEED2]/95 border-b border-[#AA817E]/40 py-3.5 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2 group focus-visible:ring-2 focus-visible:ring-[#504027] rounded-md p-1"
          aria-label="Deepak Desai - Home"
        >
          <span className="font-serif font-black text-xl sm:text-2xl text-[#504027] tracking-tight">
            DG.
          </span>
          <span className="text-xs font-sans font-medium text-[#504027]/70 hidden sm:inline ml-1 border-l border-[#AA817E]/50 pl-2">
            Deepak Desai Gannamaneni
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#504027]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="hover:text-[#AA817E] transition-colors py-1 border-b-2 border-transparent hover:border-[#AA817E]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/90 transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-[#504027]"
          >
            <span>Hire me</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#504027] hover:bg-[#FCCEAB]/50 border border-[#AA817E]/40"
            aria-label="Toggle navigation menu"
            type="button"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#AA817E]/40 bg-[#FBEED2] px-6 py-4">
          <nav className="flex flex-col gap-3 font-medium text-[#504027]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="py-1.5 hover:text-[#AA817E]"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
