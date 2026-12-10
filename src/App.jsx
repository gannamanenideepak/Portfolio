import React, { useEffect, Suspense, lazy } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Studies from './components/Studies'
import DSAGitHub from './components/DSAGitHub'
import Projects from './components/Projects'
import LinkedInGames from './components/LinkedInGames'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { initSmoothScroll } from './utils/smoothScroll'

const RagChatbot = lazy(() => import('./components/RagChatbot'))

export default function App() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    const cleanup = initSmoothScroll()
    return () => {
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <div className="min-h-screen bg-[#FBEED2] text-[#504027] flex flex-col font-sans selection:bg-[#FCCEAB] selection:text-[#504027]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Studies />
        <DSAGitHub />
        <Projects />
        <LinkedInGames />
        <Contact />
      </main>
      <Footer />
      <Suspense fallback={null}>
        <RagChatbot />
      </Suspense>
    </div>
  )
}
