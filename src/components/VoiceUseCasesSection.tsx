import React, { useEffect, useState } from 'react'
import {
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  MapPin,
  PhoneCall,
  RotateCcw,
  TrendingUp,
} from 'lucide-react'
import { Reveal } from './Reveal'

const TABS = [
  {
    id: 'booking',
    title: 'Appointment Booking',
    desc: 'Checks live calendars, locks slots, and texts confirmations.',
  },
  {
    id: 'qualification',
    title: 'Lead Qualification',
    desc: 'Calls new leads in <1s, qualifies intent, and updates your CRM.',
  },
  {
    id: 'dispatch',
    title: 'Dispatch Agent',
    desc: 'Diagnoses trade issues, checks drive times, and queues technicians.',
  },
  {
    id: 'all-agents',
    title: 'Live Across Industries',
    desc: 'Your agents are live 24/7. Calls in, bookings and SMS out.',
  },
] as const

interface FlowStageData {
  badge: string
  meta: string
  icon: React.ComponentType<{ className?: string }>
  steps: { label: string; detail: string; status: string }[]
  outcomeLabel: string
  outcomeValue: string
}

const FLOW_STAGES: Record<0 | 1 | 2, FlowStageData> = {
  0: {
    badge: 'APPOINTMENT BOOKING FLOW',
    meta: 'Cal.com · Google Calendar · SMS',
    icon: CalendarCheck,
    steps: [
      {
        label: '1. Caller requests time',
        detail: '“Do you have a table for 4 tonight at 7:30 PM?”',
        status: 'Captured',
      },
      {
        label: '2. Live calendar check',
        detail: 'Scanning dining room & Table #12 availability...',
        status: 'Available',
      },
      {
        label: '3. Slot locked & SMS sent',
        detail: 'Confirmed for 7:30 PM · Map & parking texted.',
        status: 'Confirmed ✓',
      },
    ],
    outcomeLabel: 'Result',
    outcomeValue: '0 missed calls · Instant SMS confirmation',
  },
  1: {
    badge: 'LEAD QUALIFICATION FLOW',
    meta: 'Speed-to-Lead · HubSpot · Cal.com',
    icon: TrendingUp,
    steps: [
      {
        label: '1. New web lead dialed',
        detail: 'Inbound form submitted → Outbound call placed in 0.8s.',
        status: '0.8s Dial',
      },
      {
        label: '2. Criteria extracted',
        detail: '2-Bedroom · Dubai Marina · Budget: 2.8M AED.',
        status: 'Qualified',
      },
      {
        label: '3. Viewing & CRM synced',
        detail: 'Tomorrow 4:00 PM booked · Pipeline stage updated.',
        status: 'Synced ✓',
      },
    ],
    outcomeLabel: 'Result',
    outcomeValue: '4.2x more viewings booked · Zero manual entry',
  },
  2: {
    badge: 'DISPATCH AGENT FLOW',
    meta: 'Ufound Mechanical · Austin, TX · OSRM',
    icon: MapPin,
    steps: [
      {
        label: '1. Issue & address captured',
        detail: 'Outdoor AC rattling · 2410 S Congress Ave, Austin.',
        status: '<400ms',
      },
      {
        label: '2. Road drive-time check',
        detail: 'Closest HVAC tech is 11.4 min away (under 15m cap).',
        status: '11.4 min',
      },
      {
        label: '3. Arrival window queued',
        detail: 'Wed 10:00 AM–12:00 PM locked for human dispatch.',
        status: 'Queued ✓',
      },
    ],
    outcomeLabel: 'Result',
    outcomeValue: '+30% higher booking density · 15-min route cap',
  },
}

const MINI_CONVERSATION_CARDS = [
  {
    title: 'HVAC Dispatch Agent',
    lines: [
      { dir: '>', text: 'Outdoor AC blowing warm air' },
      { dir: '<', text: 'What’s your Austin address?' },
      { dir: '>', text: '2410 South Congress Ave' },
      { dir: '<', text: 'Closest tech is 11.4 mins away' },
      { dir: '<', text: 'Wed 10:00 AM–12:00 PM open?' },
      { dir: '>', text: 'Booked, thank you!' },
    ],
  },
  {
    title: 'Restaurant Agent',
    lines: [
      { dir: '>', text: 'Hi, table for 4 tonight?' },
      { dir: '<', text: 'Sure — 7:30 PM or 8:00 PM?' },
      { dir: '>', text: '7:30 PM works' },
      { dir: '<', text: 'Got it. Parking is 2 mins away.' },
      { dir: '>', text: 'Perfect, thanks!' },
      { dir: '<', text: 'Booked, SMS confirmation sent' },
    ],
  },
  {
    title: 'Trade Dispatch',
    lines: [
      { dir: '>', text: 'Pipe burst under our sink!' },
      { dir: '<', text: 'Turn the main valve clockwise now' },
      { dir: '>', text: 'Okay, water stopped!' },
      { dir: '<', text: 'Great. $99 CAD diagnostic fee?' },
      { dir: '>', text: 'Yes, send the tech!' },
      { dir: '<', text: 'Dispatched · ETA 25 mins' },
    ],
  },
  {
    title: 'Dubai Real Estate',
    lines: [
      { dir: '>', text: 'Looking for 2BR in Dubai Marina' },
      { dir: '<', text: 'What budget range works best?' },
      { dir: '>', text: 'Around 2.8M AED' },
      { dir: '<', text: '3 waterfront units match. Tour?' },
      { dir: '>', text: 'Tomorrow at 4:00 PM' },
      { dir: '<', text: 'Viewing booked in Cal.com' },
    ],
  },
  {
    title: 'Medical Clinic',
    lines: [
      { dir: '>', text: 'Need a follow-up with Dr. Patel' },
      { dir: '<', text: 'Any urgent symptoms today?' },
      { dir: '>', text: 'Just a mild cough for 3 days' },
      { dir: '<', text: 'Tomorrow at 9:30 AM is open' },
      { dir: '>', text: 'Reserve that please' },
      { dir: '<', text: 'Confirmed · SMS reminder set' },
    ],
  },
  {
    title: 'Outbound Sales SDR',
    lines: [
      { dir: '>', text: 'Saw your demo request come in' },
      { dir: '<', text: 'Oh wow, that was fast!' },
      { dir: '>', text: 'Have 15 mins tomorrow at 2 PM?' },
      { dir: '<', text: 'Yes, 2:00 PM works great' },
      { dir: '>', text: 'Calendar invite sent + CRM synced' },
      { dir: '<', text: 'Talk tomorrow!' },
    ],
  },
]

export function VoiceUseCasesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [flowStep, setFlowStep] = useState<number>(0)

  // Auto-advance the live 3-step flow whenever viewing tabs 0, 1, or 2
  useEffect(() => {
    if (activeIndex === 3) return
    const timer = setInterval(() => {
      setFlowStep((s) => (s + 1) % 3)
    }, 2000)
    return () => clearInterval(timer)
  }, [activeIndex])

  const selectTab = (idx: number) => {
    setActiveIndex(idx)
    setFlowStep(0)
  }

  const prev = () => selectTab((activeIndex - 1 + TABS.length) % TABS.length)
  const next = () => selectTab((activeIndex + 1) % TABS.length)

  const currentFlow =
    activeIndex === 0 || activeIndex === 1 || activeIndex === 2
      ? FLOW_STAGES[activeIndex]
      : null

  return (
    <section id="use-cases" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            What our voice agents handle
          </h2>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        {/* 4-Column Horizontal Tab Bar matching agentphone.ai "How it works" */}
        <div
          role="tablist"
          aria-label="Voice agent use cases"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
        >
          {TABS.map((tab, idx) => {
            const active = activeIndex === idx
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => selectTab(idx)}
                className={`text-left rounded-2xl p-5 transition-all duration-300 cursor-pointer ${
                  active
                    ? 'bg-[#161616] border border-white/[0.12] shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
                    : 'bg-transparent border border-transparent hover:bg-white/[0.03]'
                }`}
              >
                <h3
                  className={`font-heading text-base font-bold tracking-tight transition-colors ${
                    active ? 'text-white' : 'text-white/80'
                  }`}
                >
                  {tab.title}
                </h3>
                <p
                  className={`mt-1.5 text-xs sm:text-[13px] leading-relaxed transition-colors ${
                    active ? 'text-white/70' : 'text-[#888888]'
                  }`}
                >
                  {tab.desc}
                </p>
              </button>
            )
          })}
        </div>

        {/* Full-Width Rounded Showcase Stage with < > Arrows */}
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0a0a0a] min-h-[430px] flex items-center justify-center p-6 sm:p-10">
          {/* Deep Centered Emerald Radial Glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(38,182,90,0.34) 0%, rgba(38,182,90,0.12) 34%, rgba(38,182,90,0.03) 58%, transparent 78%)',
            }}
          />

          {/* Left & Right Carousel Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous use case"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-9 h-14 rounded-full bg-black/70 hover:bg-black/90 border border-white/[0.1] flex items-center justify-center text-white/70 hover:text-white transition-all active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next use case"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-9 h-14 rounded-full bg-black/70 hover:bg-black/90 border border-white/[0.1] flex items-center justify-center text-white/70 hover:text-white transition-all active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Interactive Live Flow for Stages 0, 1, 2 */}
          {currentFlow && (
            <div
              key={`stage-${activeIndex}`}
              className="relative z-10 w-full max-w-2xl animate-enter-stagger space-y-4 px-6 sm:px-4"
            >
              {/* Flow Header */}
              <div className="flex items-center justify-between gap-3 text-xs font-mono">
                <span className="inline-flex items-center gap-2 text-[#26b65a]">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  {currentFlow.badge}
                </span>
                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline text-white/45">
                    {currentFlow.meta}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlowStep(0)}
                    className="inline-flex items-center gap-1 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] px-2.5 py-1 text-[11px] text-white/75 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>

              {/* 3 Interactive Animated Steps */}
              <div className="space-y-2.5">
                {currentFlow.steps.map((step, sIdx) => {
                  const isActive = flowStep === sIdx
                  const isPassed = sIdx < flowStep
                  const StageIcon = currentFlow.icon
                  return (
                    <button
                      key={step.label}
                      type="button"
                      onClick={() => setFlowStep(sIdx)}
                      className={`w-full text-left rounded-xl px-4 sm:px-5 py-3.5 border transition-all duration-300 flex items-center justify-between gap-4 cursor-pointer backdrop-blur-md ${
                        isActive
                          ? 'bg-[#131d16]/95 border-[#26b65a]/60 shadow-[0_0_28px_rgba(38,182,90,0.18)] scale-[1.01]'
                          : isPassed
                            ? 'bg-[#111512]/85 border-[#26b65a]/25'
                            : 'bg-[#101210]/75 border-white/[0.07] hover:border-white/[0.14]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isActive
                              ? 'bg-[#26b65a] text-white'
                              : isPassed
                                ? 'bg-[#26b65a]/20 text-[#26b65a]'
                                : 'bg-white/[0.05] text-white/45'
                          }`}
                        >
                          {sIdx === 0 ? (
                            <PhoneCall className="w-4 h-4" />
                          ) : sIdx === 2 ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <StageIcon className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-white">
                            {step.label}
                          </div>
                          <div className="text-xs text-white/60 mt-0.5 truncate">
                            {step.detail}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-mono shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[#26b65a] text-white font-semibold'
                            : isPassed
                              ? 'bg-[#26b65a]/15 text-[#26b65a]'
                              : 'bg-white/[0.05] text-white/45'
                        }`}
                      >
                        {step.status}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* Outcome Footer Bar */}
              <div className="rounded-xl bg-black/50 border border-white/[0.07] px-4 py-2.5 flex items-center justify-between text-xs font-mono">
                <span className="text-white/45">{currentFlow.outcomeLabel}</span>
                <span className="text-[#26b65a]">{currentFlow.outcomeValue}</span>
              </div>
            </div>
          )}

          {/* Stage 3: Live Across Industries — 6-card mini conversation grid */}
          {activeIndex === 3 && (
            <div
              key="stage-all"
              className="relative z-10 w-full animate-enter-stagger"
              style={{
                maskImage:
                  'radial-gradient(ellipse 92% 88% at 50% 50%, #000 62%, transparent 100%)',
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 px-4 sm:px-8">
                {MINI_CONVERSATION_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl bg-[#0e120f]/85 border border-white/[0.1] p-4 backdrop-blur-md hover:border-[#26b65a]/50 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="font-heading text-sm font-bold text-white">
                        {card.title}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    </div>
                    <div className="rounded-lg bg-black/45 border border-white/[0.06] p-3 space-y-1 font-mono text-[11px] leading-relaxed">
                      {card.lines.map((line, lIdx) => (
                        <div
                          key={lIdx}
                          className={
                            line.dir === '<'
                              ? 'text-[#7ce0a1]'
                              : 'text-white/65'
                          }
                        >
                          <span className="opacity-50 mr-1.5">{line.dir}</span>
                          {line.text}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  )
}
