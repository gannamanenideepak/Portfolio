import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  X,
  Send,
  ExternalLink,
  RotateCcw,
  Database
} from 'lucide-react'
import { queryPortfolioRag, SUGGESTED_QUESTIONS } from '../utils/portfolioRag'

function AnimatedRobotIcon({ isHovered, prefersReducedMotion }) {
  return (
    <motion.svg
      width="34"
      height="34"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      animate={
        prefersReducedMotion
          ? undefined
          : isHovered
          ? { rotate: [0, -8, 8, -4, 0], scale: 1.08 }
          : { y: [0, -2.5, 0] }
      }
      transition={
        isHovered
          ? { duration: 0.5 }
          : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
      }
      className="shrink-0"
      aria-hidden="true"
    >
      {/* Antenna stem */}
      <line x1="24" y1="6" x2="24" y2="12" stroke="#FCCEAB" strokeWidth="2.5" strokeLinecap="round" />
      {/* Pulsing antenna beacon */}
      <motion.circle
        cx="24"
        cy="5"
        r="3"
        fill="#A19D70"
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Side ear bolts */}
      <rect x="6" y="21" width="4" height="10" rx="2" fill="#AA817E" />
      <rect x="38" y="21" width="4" height="10" rx="2" fill="#AA817E" />

      {/* Robot Head */}
      <rect x="10" y="12" width="28" height="26" rx="8" fill="#FCCEAB" stroke="#FBEED2" strokeWidth="1.5" />

      {/* Visor Screen */}
      <rect x="14" y="17" width="20" height="11" rx="4" fill="#504027" />

      {/* Blinking Eyes */}
      <motion.rect
        x="17.5"
        y="20.5"
        width="4"
        height="4.5"
        rx="2"
        fill="#FBEED2"
        animate={
          prefersReducedMotion
            ? undefined
            : { scaleY: [1, 1, 0.12, 1, 1] }
        }
        transition={{
          duration: 3.8,
          repeat: Infinity,
          times: [0, 0.45, 0.5, 0.55, 1],
          ease: 'easeInOut'
        }}
        style={{ transformOrigin: '19.5px 22.75px' }}
      />
      <motion.rect
        x="26.5"
        y="20.5"
        width="4"
        height="4.5"
        rx="2"
        fill="#FBEED2"
        animate={
          prefersReducedMotion
            ? undefined
            : { scaleY: [1, 1, 0.12, 1, 1] }
        }
        transition={{
          duration: 3.8,
          repeat: Infinity,
          times: [0, 0.45, 0.5, 0.55, 1],
          ease: 'easeInOut'
        }}
        style={{ transformOrigin: '28.5px 22.75px' }}
      />

      {/* Smile / Voice Equalizer Bar */}
      <path
        d="M19 32.5C20.5 34.2 27.5 34.2 29 32.5"
        stroke="#504027"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}

export default function RagChatbot() {
  const prefersReducedMotion = useReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const [isBtnHovered, setIsBtnHovered] = useState(false)
  const [input, setInput] = useState('')
  const [isRetrieving, setIsRetrieving] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Hi! I'm Deepak's portfolio assistant. Pick a topic below or ask me anything about his research, projects, skills, or DSA stats.",
      sources: [],
      links: [],
      showSuggestions: true
    }
  ])

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, isOpen, isRetrieving])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 180)
    }
  }, [isOpen])

  const handleSend = (customQuery) => {
    const queryText = (customQuery ?? input).trim()
    if (!queryText || isRetrieving) return

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: queryText
    }
    setMessages((prev) => [...prev, userMsg])
    if (!customQuery) setInput('')
    setIsRetrieving(true)

    setTimeout(() => {
      const result = queryPortfolioRag(queryText)
      const botMsg = {
        id: `b-${Date.now()}`,
        role: 'assistant',
        text: result.answer,
        sources: result.sources,
        links: result.links
      }
      setMessages((prev) => [...prev, botMsg])
      setIsRetrieving(false)
    }, 240)
  }

  const handleReset = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: "Hi! I'm Deepak's portfolio assistant. Pick a topic below or ask me anything about his research, projects, skills, or DSA stats.",
        sources: [],
        links: [],
        showSuggestions: true
      }
    ])
  }

  const handleInternalJump = (e, url) => {
    e.preventDefault()
    const target = document.querySelector(url)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Render **bold** segments cleanly without showing raw asterisks
  const renderFormattedText = (text) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g)
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={idx} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        )
      }
      return <React.Fragment key={idx}>{part}</React.Fragment>
    })
  }

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[510px] max-h-[76vh] bg-[#FBEED2] border-2 border-[#504027] rounded-2xl shadow-xl flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Portfolio RAG Chatbot"
          >
            {/* Header */}
            <div className="px-4 py-2.5 bg-[#504027] text-[#FBEED2] flex items-center justify-between border-b border-[#AA817E]/40 shrink-0">
              <div className="flex items-center gap-2.5">
                <AnimatedRobotIcon isHovered={false} prefersReducedMotion={prefersReducedMotion} />
                <div>
                  <h3 className="font-serif font-bold text-sm leading-tight text-[#FBEED2]">
                    Deepak&apos;s AI Assistant
                  </h3>
                  <p className="text-[10px] font-mono text-[#FBEED2]/75 flex items-center gap-1">
                    <Database className="w-2.5 h-2.5 text-[#A19D70]" />
                    <span>RAG · Portfolio &amp; Resume</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset chat"
                  className="p-1.5 rounded-lg text-[#FBEED2]/80 hover:text-[#FBEED2] hover:bg-[#AA817E]/30 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="p-1.5 rounded-lg text-[#FBEED2]/80 hover:text-[#FBEED2] hover:bg-[#AA817E]/30 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Messages Area (isolated from Lenis / body scroll) */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-3.5 space-y-3 bg-[#FBEED2]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line break-words ${
                      msg.role === 'user'
                        ? 'bg-[#504027] text-[#FBEED2] rounded-br-sm'
                        : 'bg-[#FCCEAB]/75 text-[#504027] border border-[#AA817E]/50 rounded-bl-sm'
                    }`}
                  >
                    {renderFormattedText(msg.text)}
                  </div>

                  {/* Predefined Questions Rendered Cleanly Inside the Chat Box */}
                  {msg.showSuggestions && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                      {SUGGESTED_QUESTIONS.map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => handleSend(q)}
                          className="text-left px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-medium bg-[#FBEED2] hover:bg-[#504027] text-[#504027] hover:text-[#FBEED2] border border-[#AA817E]/60 transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Retrieved RAG Source Badges */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1 max-w-[90%]">
                      {msg.sources.map((src) => (
                        <span
                          key={src.id}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono bg-[#FBEED2] text-[#504027]/80 border border-[#AA817E]/50"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A19D70]" />
                          <span>{src.label}</span>
                          <span className="text-[#AA817E] font-bold">{src.confidence}%</span>
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Relevant Action Links */}
                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                      {msg.links.map((l) =>
                        l.isInternal ? (
                          <a
                            key={l.label}
                            href={l.url}
                            onClick={(e) => handleInternalJump(e, l.url)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/85 transition-colors"
                          >
                            <span>{l.label}</span>
                          </a>
                        ) : (
                          <a
                            key={l.label}
                            href={l.url}
                            target={l.url.startsWith('mailto:') ? '_self' : '_blank'}
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold bg-[#FCCEAB] text-[#504027] border border-[#AA817E]/60 hover:bg-[#504027] hover:text-[#FBEED2] transition-colors"
                          >
                            <span>{l.label}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isRetrieving && (
                <div className="flex items-start">
                  <div className="px-3.5 py-2 rounded-2xl rounded-bl-sm bg-[#FCCEAB]/60 border border-[#AA817E]/40 text-[11px] font-mono text-[#504027]/80">
                    Retrieving context...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-2.5 border-t border-[#AA817E]/40 bg-[#FBEED2] flex items-center gap-2 shrink-0"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, DSA..."
                className="flex-1 px-3 py-2 rounded-xl text-xs bg-[#FCCEAB]/35 border border-[#AA817E]/60 text-[#504027] placeholder-[#504027]/50 focus:outline-none focus:border-[#504027]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isRetrieving}
                aria-label="Send message"
                className="w-9 h-9 rounded-xl bg-[#504027] text-[#FBEED2] hover:bg-[#504027]/90 disabled:opacity-40 flex items-center justify-center transition-colors shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Animated Robot Launcher Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={() => setIsBtnHovered(true)}
        onMouseLeave={() => setIsBtnHovered(false)}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -2 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
        aria-label={isOpen ? 'Close RAG Chatbot' : 'Open AI Robot Assistant'}
        className="relative inline-flex items-center gap-2.5 p-2 pr-4 rounded-full bg-[#504027] text-[#FBEED2] border-2 border-[#AA817E]/70 shadow-lg hover:border-[#FCCEAB] transition-colors"
      >
        {isOpen ? (
          <div className="flex items-center gap-2 pl-1.5 py-1">
            <X className="w-4 h-4 text-[#FCCEAB]" />
            <span className="text-xs font-mono font-semibold">Close</span>
          </div>
        ) : (
          <>
            {/* Pulsing Orbital Ring behind Robot */}
            {!prefersReducedMotion && (
              <span
                aria-hidden="true"
                className="absolute -inset-1 rounded-full border border-[#AA817E]/50 animate-ping pointer-events-none"
                style={{ animationDuration: '2.8s' }}
              />
            )}
            <AnimatedRobotIcon isHovered={isBtnHovered} prefersReducedMotion={prefersReducedMotion} />
            <div className="flex flex-col text-left leading-tight">
              <span className="text-xs font-serif font-bold text-[#FBEED2]">
                Ask me!
              </span>
              <span className="text-[9px] font-mono text-[#FCCEAB]">
                Portfolio RAG
              </span>
            </div>
          </>
        )}
      </motion.button>
    </div>
  )
}
