import React, { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { Mail, Copy, Check, ArrowUpRight, Github, Linkedin, Code } from 'lucide-react'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section id="contact" className="py-20 sm:py-28 border-t border-[#AA817E]/30 bg-[#FCCEAB]/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A19D70] mb-2 block">
          05 / Next Steps
        </span>

        <h2 className="text-4xl sm:text-5xl font-serif font-black text-[#504027] leading-tight">
          Let’s build something together.
        </h2>

        <p className="mt-4 text-base sm:text-lg text-[#504027] max-w-xl mx-auto leading-relaxed">
          Tell me what you need — whether it’s an AI agent pipeline, a cloud backend on AWS, a computer vision model, or a full-stack web application.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Role%20Inquiry%20-%20Deepak%20Desai`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg text-base font-semibold bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/90 shadow-warm hover:shadow-warm-hover transition-all focus-visible:ring-2 focus-visible:ring-[#504027]"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            onClick={copyEmail}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold border-2 border-[#504027] text-[#504027] hover:bg-[#504027] hover:text-[#FBEED2] transition-all focus-visible:ring-2 focus-visible:ring-[#504027]"
            type="button"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#A19D70]" />
                <span>Copied {personalInfo.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#504027]" />
                <span>Copy email address</span>
              </>
            )}
          </button>
        </div>

        {/* Links Row */}
        <div className="mt-12 pt-8 border-t border-[#AA817E]/40 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#504027] hover:text-[#AA817E] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#504027] hover:text-[#AA817E] transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#504027] hover:text-[#AA817E] transition-colors"
          >
            <Code className="w-4 h-4" />
            <span>LeetCode</span>
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-2 text-[#504027] hover:text-[#AA817E] transition-colors font-mono text-xs sm:text-sm"
          >
            <Mail className="w-4 h-4" />
            <span>{personalInfo.email}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
