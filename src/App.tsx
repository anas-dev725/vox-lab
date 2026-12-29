import React, { useEffect, useState } from 'react'
import { AnnouncementAndHeader } from './components/AnnouncementAndHeader'
import { HeroSection } from './components/HeroSection'
import { LiveAgentWalkthrough } from './components/LiveAgentWalkthrough'
import { FeaturesBentoSection } from './components/FeaturesBentoSection'
import { VoiceUseCasesSection } from './components/VoiceUseCasesSection'
import { VoiceTeamSection } from './components/VoiceTeamSection'
import { UseCasesSection } from './components/UseCasesSection'
import { FaqSection } from './components/FaqSection'
import { BottomCtaAndFooter } from './components/BottomCtaAndFooter'
import { DemoPage } from './components/DemoPage'

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const navigate = (path: string) => {
    if (path !== pathname) {
      window.history.pushState({}, '', path)
      setPathname(path)
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (pathname === '/demo') {
    return <DemoPage onNavigate={navigate} />
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e8e8e8] selection:bg-[#26b65a]/30 selection:text-white">
      <AnnouncementAndHeader onNavigate={navigate} />
      <main>
        <HeroSection />
        <VoiceUseCasesSection onNavigate={navigate} />
        <FeaturesBentoSection />
        <VoiceTeamSection onNavigate={navigate} />
        <LiveAgentWalkthrough />
        <UseCasesSection />
        <FaqSection />
        <BottomCtaAndFooter onNavigate={navigate} />
      </main>
    </div>
  )
}
