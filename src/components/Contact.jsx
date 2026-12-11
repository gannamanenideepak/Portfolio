import React, { useState } from 'react'
import { personalInfo } from '../data/portfolioData'
import { Mail, Copy, Check, ArrowUpRight, Github, Linkedin, Code, FileText, Award } from 'lucide-react'
import McButton from './mc/McButton'
import { soundManager } from '../utils/soundEffects'

function PixelCampfire() {
  return (
    <div className="mx-auto w-20 h-20 flex items-end justify-center relative select-none" aria-hidden="true">
      {/* Animated Pixel Flames */}
      <div className="animate-torch flex flex-col items-center">
        <div className="w-4 h-4 bg-[#FCEE4B]" />
        <div className="w-8 h-5 bg-[#F6B66B]" />
        <div className="w-10 h-4 bg-[#E53935]" />
      </div>
      {/* Crossed Oak Logs */}
      <div className="absolute bottom-0 w-16 h-3 bg-[#866043] border-2 border-[#3F2D17]" />
      <div className="absolute bottom-2 w-12 h-3 bg-[#593D29] border-2 border-[#141414]" />
    </div>
  )
}

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email)
    soundManager.playAchievement()
    setCopied(true)
    setTimeout(() => setCopied(false), 2800)
  }

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-[#0D1120] border-t-4 border-[#181E34] relative overflow-hidden"
    >
      {/* Night Sky Pixel Stars */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-[12%] w-1.5 h-1.5 bg-[#FFFFFF]/80" />
        <div className="absolute top-20 left-[32%] w-1 h-1 bg-[#FCEE4B]/80" />
        <div className="absolute top-14 right-[24%] w-1.5 h-1.5 bg-[#FFFFFF]/70" />
        <div className="absolute top-28 right-[10%] w-2 h-2 bg-[#4AEDD9]/70" />
        <div className="absolute bottom-24 left-[18%] w-1.5 h-1.5 bg-[#FCEE4B]/70" />
        <div className="absolute bottom-16 right-[22%] w-1 h-1 bg-[#FFFFFF]/80" />
      </div>

      {/* Achievement Unlocked Toast */}
      {copied && (
        <div
          role="status"
          className="fixed top-20 right-4 z-50 bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#FCEE4B] px-4 py-3 shadow-[4px_4px_0px_rgba(0,0,0,0.6)] flex items-center gap-3"
        >
          <Award className="w-5 h-5 text-[#FCEE4B] shrink-0" />
          <div>
            <div className="font-pixel text-[10px] text-[#FCEE4B]">ACHIEVEMENT UNLOCKED!</div>
            <div className="font-mono text-xs text-[#FFFFFF] mt-0.5">Copied {personalInfo.email}</div>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-xs font-pixel uppercase tracking-wider text-[#4AEDD9] mb-4 block">
          05 / Next Steps
        </span>

        {/* Animated Campfire */}
        <div className="mb-6">
          <PixelCampfire />
        </div>

        {/* Wooden Sign Heading */}
        <div className="inline-block mc-tex-plank border-4 border-[#3F2D17] px-6 py-4 shadow-[4px_4px_0px_rgba(0,0,0,0.55)]">
          <h2 className="text-2xl sm:text-4xl font-pixel text-[#1E1E1E] leading-tight">
            Let’s build something together.
          </h2>
        </div>

        <p className="mt-6 text-sm sm:text-base text-[#D8D8D8] max-w-xl mx-auto leading-relaxed">
          Tell me what you need — whether it’s an AI agent pipeline, a cloud backend on AWS, a computer vision model, or a full-stack web application.
        </p>

        {/* Action Stone & Emerald Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <McButton
            variant="emerald"
            href={`mailto:${personalInfo.email}?subject=Project%20or%20Role%20Inquiry%20-%20Deepak%20Desai`}
            className="w-full sm:w-auto px-6 py-3.5 text-sm"
          >
            <span>Start a conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </McButton>

          <McButton
            variant="stone"
            onClick={copyEmail}
            className="w-full sm:w-auto px-5 py-3.5 text-xs sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#3F7024]" />
                <span>Copied {personalInfo.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#1E1E1E]" />
                <span>Copy email address</span>
              </>
            )}
          </McButton>

          {/* TODO: Drop your final resume PDF at Portfolio/public/resume.pdf */}
          <McButton
            variant="plank"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3.5 text-xs sm:text-sm"
          >
            <FileText className="w-4 h-4" />
            <span>Resume</span>
          </McButton>
        </div>

        {/* Social Links Row */}
        <div className="mt-12 pt-8 border-t-2 border-[#2D2D34] flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-mono">
          <a
            href={personalInfo.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="flex items-center gap-2 text-[#F5F5F5] hover:text-[#4AEDD9] transition-colors min-h-[44px]"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>

          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="flex items-center gap-2 text-[#F5F5F5] hover:text-[#4AEDD9] transition-colors min-h-[44px]"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>

          <a
            href={personalInfo.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playClick()}
            className="flex items-center gap-2 text-[#F5F5F5] hover:text-[#4AEDD9] transition-colors min-h-[44px]"
          >
            <Code className="w-4 h-4" />
            <span>LeetCode</span>
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            onClick={() => soundManager.playClick()}
            className="flex items-center gap-2 text-[#FCEE4B] hover:text-[#4AEDD9] transition-colors min-h-[44px]"
          >
            <Mail className="w-4 h-4" />
            <span>{personalInfo.email}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
