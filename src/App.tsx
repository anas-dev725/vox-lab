import React from 'react'
import { AnnouncementAndHeader } from './components/AnnouncementAndHeader'
import { HeroSection } from './components/HeroSection'
import { LiveAgentWalkthrough } from './components/LiveAgentWalkthrough'
import { FeaturesBentoSection } from './components/FeaturesBentoSection'
import { VoiceUseCasesSection } from './components/VoiceUseCasesSection'
import { VoiceTeamSection } from './components/VoiceTeamSection'
import { UseCasesSection } from './components/UseCasesSection'
import { FaqSection } from './components/FaqSection'
import { BottomCtaAndFooter } from './components/BottomCtaAndFooter'

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e8e8e8] selection:bg-[#26b65a]/30 selection:text-white">
      <AnnouncementAndHeader />
      <main>
        <HeroSection />
        <LiveAgentWalkthrough />
        <FeaturesBentoSection />
        <VoiceUseCasesSection />
        <VoiceTeamSection />
        <UseCasesSection />
        <FaqSection />
        <BottomCtaAndFooter />
      </main>
    </div>
  )
}
