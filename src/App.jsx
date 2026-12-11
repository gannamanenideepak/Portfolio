import React, { useState, useEffect, Suspense, lazy } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useWorldNavigation } from './hooks/useWorldNavigation'
import TopHud from './components/world/TopHud'
import BottomHotbar from './components/world/BottomHotbar'
import WorldStage from './components/world/WorldStage'
import IntroSequence from './components/world/IntroSequence'
import PixelCursor from './components/PixelCursor'
import HeroStation from './components/stations/HeroStation'
import StudiesStation from './components/stations/StudiesStation'
import DsaLeetCodeStation from './components/stations/DsaLeetCodeStation'
import DsaContestsStation from './components/stations/DsaContestsStation'
import GitHubStation from './components/stations/GitHubStation'
import ResearchStation from './components/stations/ResearchStation'
import ProjectsMarqueeStation from './components/stations/ProjectsMarqueeStation'
import SkillsStation from './components/stations/SkillsStation'
import GamesStation from './components/stations/GamesStation'
import ContactStation from './components/stations/ContactStation'
import { soundManager } from './utils/soundEffects'

const RagChatbot = lazy(() => import('./components/RagChatbot'))

const THEME_STORAGE_KEY = 'mc_portfolio_time_mode'

export default function App() {
  const prefersReducedMotion = useReducedMotion()

  const [timeMode, setTimeMode] = useState(() => {
    if (typeof window === 'undefined') return 'day'
    const urlTheme = new URLSearchParams(window.location.search).get('theme')
    if (urlTheme === 'day' || urlTheme === 'night') return urlTheme
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (saved === 'day' || saved === 'night') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day'
  })

  const [chatOpen, setChatOpen] = useState(false)
  const [hasOpenedChat, setHasOpenedChat] = useState(false)
  const [isChatThinking, setIsChatThinking] = useState(false)
  const [introState, setIntroState] = useState({
    isLoading: false,
    showCharBubble: false,
    detailsStep: 99,
  })

  const {
    progress,
    activeStation,
    facing,
    isWalking,
    walkSpeed,
    goToStation,
    scrollByStep,
  } = useWorldNavigation(prefersReducedMotion)

  useEffect(() => {
    soundManager.setTimeMode(timeMode)
  }, [timeMode])

  const handleToggleTime = () => {
    const next = timeMode === 'day' ? 'night' : 'day'
    setTimeMode(next)
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    }
  }

  const handleOpenChat = () => {
    soundManager.playBark()
    setHasOpenedChat(true)
    setChatOpen((prev) => !prev)
  }

  return (
    <div className="relative font-sans selection:bg-[#4AEDD9] selection:text-[#141414]">
      {/* Invisible Vertical Scroll Driver for 10 Stations (1000vh) */}
      <div style={{ height: '1000vh' }} aria-hidden="true" />

      <PixelCursor />

      <IntroSequence
        prefersReducedMotion={prefersReducedMotion}
        onIntroStateChange={setIntroState}
      />

      <TopHud
        timeMode={timeMode}
        onToggleTime={handleToggleTime}
        activeStation={activeStation}
        onSelectStation={goToStation}
      />

      <WorldStage
        progress={progress}
        facing={facing}
        isWalking={isWalking}
        walkSpeed={walkSpeed}
        timeMode={timeMode}
        prefersReducedMotion={prefersReducedMotion}
        showIntroBubble={introState.showCharBubble}
        hasOpenedChat={hasOpenedChat}
        isChatThinking={isChatThinking}
        onOpenChat={handleOpenChat}
      >
        <HeroStation
          detailsStep={introState.detailsStep}
          prefersReducedMotion={prefersReducedMotion}
          onGoToProjects={() => goToStation(6)}
        />
        <StudiesStation timeMode={timeMode} />
        <DsaLeetCodeStation isActive={activeStation === 2} />
        <DsaContestsStation isActive={activeStation === 3} />
        <GitHubStation />
        <ResearchStation />
        <ProjectsMarqueeStation isActive={activeStation === 6} />
        <SkillsStation />
        <GamesStation isActive={activeStation === 8} />
        <ContactStation onBackToStart={() => goToStation(0)} />
      </WorldStage>

      <BottomHotbar
        progress={progress}
        activeStation={activeStation}
        onSelectStation={goToStation}
        onStep={scrollByStep}
      />

      <Suspense fallback={null}>
        <RagChatbot
          isOpen={chatOpen}
          onToggle={handleOpenChat}
          onClose={() => setChatOpen(false)}
          onThinkingChange={setIsChatThinking}
          onNavigateStation={goToStation}
        />
      </Suspense>
    </div>
  )
}
