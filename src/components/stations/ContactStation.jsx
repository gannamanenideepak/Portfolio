import React, { useState } from 'react'
import { personalInfo } from '../../data/portfolioData'
import { Mail, Copy, Check, ArrowUpRight, Github, Linkedin, Code, FileText, Award } from 'lucide-react'
import McButton from '../mc/McButton'
import { soundManager } from '../../utils/soundEffects'

function PixelCampfire() {
  return (
    <div className="mx-auto w-16 h-16 flex items-end justify-center relative select-none" aria-hidden="true">
      <div className="animate-torch flex flex-col items-center">
        <div className="w-3 h-3 bg-[#FCEE4B]" />
        <div className="w-6 h-4 bg-[#F6B66B]" />
        <div className="w-8 h-3 bg-[#E53935]" />
      </div>
      <div className="absolute bottom-0 w-14 h-2.5 bg-[#866043] border border-[#3F2D17]" />
      <div className="absolute bottom-1.5 w-10 h-2.5 bg-[#593D29] border border-[#141414]" />
    </div>
  )
}

export default function ContactStation({ onBackToStart }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard?.writeText(personalInfo.email).catch(() => {})
    soundManager.playAchievement()
    setCopied(true)
    setTimeout(() => setCopied(false), 2800)
  }

  return (
    <section
      id="contact"
      className="w-[100vw] h-svh shrink-0 pt-14 sm:pt-16 pb-48 sm:pb-20 px-3 sm:px-6 lg:px-10 flex items-start sm:items-center justify-center"
    >
      {/* Achievement Unlocked Toast */}
      {copied && (
        <div
          role="status"
          className="fixed top-16 right-3 sm:right-4 z-50 max-w-[calc(100vw-1.5rem)] bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#FCEE4B] px-3 sm:px-4 py-2 shadow-[4px_4px_0px_rgba(0,0,0,0.6)] flex items-center gap-2.5"
        >
          <Award className="w-5 h-5 text-[#FCEE4B] shrink-0" />
          <div>
            <div className="font-pixel text-[10px] text-[#FCEE4B]">ACHIEVEMENT UNLOCKED!</div>
            <div className="font-mono text-xs text-[#FFFFFF]">Copied {personalInfo.email}</div>
          </div>
        </div>
      )}

      <div className="max-w-4xl w-full max-h-[calc(100vh-215px)] sm:max-h-[calc(100vh-148px)] overflow-y-auto no-scrollbar bg-[#1E1E24]/95 border-[3px] border-[#141414] shadow-[4px_4px_0px_rgba(0,0,0,0.55)] flex flex-col justify-between" data-lenis-prevent>
        <div className="p-4 sm:p-7 text-center">
          <span className="text-xs font-pixel uppercase tracking-wider text-[#4AEDD9] mb-2 block">
            05 / Next Steps
          </span>

          <div className="mb-4">
            <PixelCampfire />
          </div>

          <div className="inline-block mc-tex-plank border-4 border-[#3F2D17] px-5 py-3 shadow-[4px_4px_0px_rgba(0,0,0,0.45)]">
            <h2 className="text-lg sm:text-3xl font-pixel text-[#1E1E1E] leading-tight">
              Let’s build something together.
            </h2>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#D8D8D8] max-w-xl mx-auto leading-relaxed">
            Tell me what you need — whether it’s an AI agent pipeline, a cloud backend on AWS, a computer vision model, or a full-stack web application.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <McButton
              variant="emerald"
              href={`mailto:${personalInfo.email}?subject=Project%20or%20Opportunity%20Inquiry%20-%20Deepak%20Desai`}
              className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm"
            >
              <span>Start a conversation</span>
              <ArrowUpRight className="w-4 h-4" />
            </McButton>

            <McButton
              variant="stone"
              onClick={copyEmail}
              className="w-full sm:w-auto px-4 py-2.5 text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#3F7024]" />
                  <span>Copied!</span>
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
              className="w-full sm:w-auto px-4 py-2.5 text-xs"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </McButton>
          </div>

          {/* Social Links */}
          <div className="mt-6 pt-4 border-t-2 border-[#373737] flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="flex items-center gap-1.5 text-[#F5F5F5] hover:text-[#4AEDD9]"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="flex items-center gap-1.5 text-[#F5F5F5] hover:text-[#4AEDD9]"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personalInfo.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundManager.playClick()}
              className="flex items-center gap-1.5 text-[#F5F5F5] hover:text-[#4AEDD9]"
            >
              <Code className="w-3.5 h-3.5" />
              <span>LeetCode</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              onClick={() => soundManager.playClick()}
              className="flex items-center gap-1.5 text-[#FCEE4B] hover:text-[#4AEDD9]"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </div>

        {/* Bedrock Footer Strip */}
        <footer className="mc-tex-bedrock border-t-4 border-[#292929] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#E5E5E5]">
          <div>
            <span className="font-pixel text-[#FCEE4B]">Deepak Desai Gannamaneni</span>
            <span className="mx-2 text-[#8B8B8B]">•</span>
            <span className="font-mono">© {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <McButton
            variant="stone"
            onClick={onBackToStart}
            className="px-3 py-1.5 min-h-[36px] text-[10px]"
          >
            <span>← Back to Start</span>
          </McButton>
        </footer>
      </div>
    </section>
  )
}
