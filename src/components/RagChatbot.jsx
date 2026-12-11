import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X, Send, ExternalLink, RotateCcw, BookOpen } from 'lucide-react'
import { queryPortfolioRag, SUGGESTED_QUESTIONS } from '../utils/portfolioRag'
import McButton from './mc/McButton'
import { soundManager } from '../utils/soundEffects'

// Book & Quill RAG window triggered by clicking the PixelPuppy companion.
export default function RagChatbot({
  isOpen,
  onToggle,
  onClose,
  onThinkingChange,
  onNavigateStation,
}) {
  const prefersReducedMotion = useReducedMotion()
  const [input, setInput] = useState('')
  const [isRetrieving, setIsRetrieving] = useState(false)
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: "Woof! I'm Deepak's puppy. Pick a topic below or ask me anything about his research, projects, skills, or DSA stats!",
      sources: [],
      links: [],
      showSuggestions: true,
    },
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
      setTimeout(() => inputRef.current?.focus(), 160)
    }
  }, [isOpen])

  const handleSend = (customQuery) => {
    const queryText = (customQuery ?? input).trim()
    if (!queryText || isRetrieving) return
    soundManager.playClick()

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: queryText,
    }
    setMessages((prev) => [...prev, userMsg])
    if (!customQuery) setInput('')
    setIsRetrieving(true)
    onThinkingChange?.(true)

    setTimeout(() => {
      const result = queryPortfolioRag(queryText)
      const botMsg = {
        id: `b-${Date.now()}`,
        role: 'assistant',
        text: result.answer,
        sources: result.sources,
        links: result.links,
      }
      setMessages((prev) => [...prev, botMsg])
      setIsRetrieving(false)
      onThinkingChange?.(false)
      soundManager.playXpPickup()
    }, 260)
  }

  const handleReset = () => {
    soundManager.playClick()
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: "Woof! I'm Deepak's puppy. Pick a topic below or ask me anything about his research, projects, skills, or DSA stats!",
        sources: [],
        links: [],
        showSuggestions: true,
      },
    ])
  }

  const handleInternalJump = (e, url) => {
    e.preventDefault()
    soundManager.playClick()
    const map = {
      '#hero': 0,
      '#studies': 1,
      '#dsa-github': 2,
      '#dsa': 2,
      '#dsa-contests': 3,
      '#github': 4,
      '#research': 5,
      '#projects': 6,
      '#skills': 7,
      '#games': 8,
      '#contact': 9,
    }
    if (onNavigateStation && map[url] !== undefined) {
      onNavigateStation(map[url])
      onClose?.()
    }
  }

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
    <div className="fixed bottom-[54px] left-2 sm:bottom-3.5 sm:left-4 z-50 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.18 }}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="mb-2.5 w-[calc(100vw-1.25rem)] sm:w-[400px] h-[470px] max-h-[72vh] bg-[#F5EAD4] text-[#1E1E1E] border-4 border-[#3F2D17] shadow-[inset_3px_3px_0px_#FFFDF5,inset_-3px_-3px_0px_#C9AE82,6px_6px_0px_rgba(0,0,0,0.55)] flex flex-col overflow-hidden"
            role="dialog"
            aria-label="Book and Quill Puppy RAG Chatbot"
          >
          {/* Wooden & Leather Book Header */}
          <div className="px-4 py-2.5 bg-[#593D29] text-[#FFFFFF] flex items-center justify-between border-b-[3px] border-[#3F2D17] shrink-0">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#FCEE4B]" />
              <div>
                <h3 className="font-pixel text-xs sm:text-sm text-[#FCEE4B] leading-tight">
                  Book &amp; Quill · Puppy RAG
                </h3>
                <p className="text-[10px] font-mono text-[#D4B483]">
                  Ask anything about Deepak
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset chat"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#3F2D17] text-[#F5F5F5] border border-[#1E1E1E] hover:bg-[#7E6038]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playClick()
                  onClose?.()
                }}
                aria-label="Close chat"
                className="w-9 h-9 inline-flex items-center justify-center bg-[#3F2D17] text-[#F5F5F5] border border-[#1E1E1E] hover:bg-[#E53935]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Parchment Messages */}
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="flex-1 overflow-y-auto overflow-x-hidden overscroll-contain p-3.5 space-y-3 bg-[#F5EAD4]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line break-words border-2 ${
                    msg.role === 'user'
                      ? 'bg-[#373737] text-[#FFFFFF] border-[#141414]'
                      : 'bg-[#E8D5B5] text-[#1E1E1E] border-[#8A673B]'
                  }`}
                >
                  {renderFormattedText(msg.text)}
                </div>

                {msg.showSuggestions && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[95%]">
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => handleSend(q)}
                        className="text-left px-2.5 py-1.5 text-[11px] font-mono font-semibold bg-[#D4B483] hover:bg-[#5D9B3B] text-[#1E1E1E] hover:text-[#FFFFFF] border-2 border-[#3F2D17] transition-colors"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                )}

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1 max-w-[90%]">
                    {msg.sources.map((src) => (
                      <span
                        key={src.id}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-mono bg-[#2D2D34] text-[#F5F5F5] border border-[#141414]"
                      >
                        <span className="w-1.5 h-1.5 bg-[#17DD62]" />
                        <span>{src.label}</span>
                        <span className="text-[#4AEDD9] font-bold">{src.confidence}%</span>
                      </span>
                    ))}
                  </div>
                )}

                {msg.links && msg.links.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5 max-w-[90%]">
                    {msg.links.map((l) =>
                      l.isInternal ? (
                        <a
                          key={l.label}
                          href={l.url}
                          onClick={(e) => handleInternalJump(e, l.url)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-pixel bg-[#5D9B3B] text-[#FFFFFF] border border-[#1E1E1E] hover:bg-[#6CB344]"
                        >
                          <span>{l.label}</span>
                        </a>
                      ) : (
                        <a
                          key={l.label}
                          href={l.url}
                          target={l.url.startsWith('mailto:') ? '_self' : '_blank'}
                          rel="noopener noreferrer"
                          onClick={() => soundManager.playClick()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-pixel bg-[#C6C6C6] text-[#1E1E1E] border border-[#1E1E1E] hover:bg-[#FFFFFF]"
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
                <div className="px-3.5 py-2 bg-[#E8D5B5] border-2 border-[#8A673B] text-[11px] font-mono text-[#3F2D17]">
                  Sniffing portfolio chunks...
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
            className="p-2.5 border-t-[3px] border-[#8A673B] bg-[#D4B483] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills, DSA..."
              className="flex-1 px-3 py-2 text-xs font-mono bg-[#FFFDF5] border-2 border-[#3F2D17] text-[#1E1E1E] placeholder-[#593D29]/60 focus:outline-none focus:border-[#1E1E1E]"
            />
            <McButton
              type="submit"
              variant="emerald"
              disabled={!input.trim() || isRetrieving}
              aria-label="Send message"
              className="px-3 py-2 min-h-[40px] disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
            </McButton>
          </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Left Minecraft Book & Quill / Pixel Bot Launcher */}
      <button
        type="button"
        onClick={() => {
          soundManager.playClick()
          onToggle?.()
        }}
        aria-label={isOpen ? 'Close RAG Chatbot' : 'Open Portfolio RAG Chatbot'}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 bg-[#2D2D34] text-[#F5F5F5] border-[3px] border-[#141414] shadow-[inset_2px_2px_0px_#4C4C58,inset_-2px_-2px_0px_#141414,3px_3px_0px_rgba(0,0,0,0.5)] hover:border-[#4AEDD9] transition-colors min-h-[36px] sm:min-h-[42px]"
      >
        {isOpen ? (
          <>
            <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FCEE4B]" />
            <span className="font-pixel text-[10px] sm:text-[11px]">Close</span>
          </>
        ) : (
          <>
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FCEE4B]" />
            <span className="font-pixel text-[10px] sm:text-[11px] text-[#FCEE4B]">Ask AI</span>
          </>
        )}
      </button>
    </div>
  )
}
