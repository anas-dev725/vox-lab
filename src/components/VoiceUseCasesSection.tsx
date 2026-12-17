import React, { useState } from 'react'
import { Check, ChevronLeft, ChevronRight } from 'lucide-react'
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
    id: 'emergency',
    title: 'Emergency Triage',
    desc: 'Spots urgent hazards, gives safety steps, and dispatches fast.',
  },
  {
    id: 'all-agents',
    title: 'Live Across Industries',
    desc: 'Your agents are live 24/7. Calls in, bookings and SMS out.',
  },
] as const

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
    title: 'Emergency Plumber',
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
  const [activeIndex, setActiveIndex] = useState<number>(3)

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TABS.length) % TABS.length)
  const next = () => setActiveIndex((i) => (i + 1) % TABS.length)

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
                onClick={() => setActiveIndex(idx)}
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
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0a0a0a] min-h-[420px] flex items-center justify-center p-6 sm:p-10">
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

          {/* Stage 0: Appointment Booking */}
          {activeIndex === 0 && (
            <div
              key="stage-booking"
              className="relative z-10 w-full max-w-2xl animate-enter-stagger space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono text-white/60 mb-2">
                <span className="inline-flex items-center gap-2 text-[#26b65a]">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  LIVE CALENDAR SYNC
                </span>
                <span>Cal.com · Google Calendar · Calendly</span>
              </div>
              {[
                {
                  slot: 'Wed · 10:00 AM – 12:00 PM',
                  sub: 'HVAC Diagnostic · Ufound Mechanical (Austin)',
                },
                {
                  slot: 'Tonight · 7:30 PM (Table for 4)',
                  sub: 'Bilingual DA/EN · Sonder Copenhagen',
                },
                {
                  slot: 'Tomorrow · 9:30 AM',
                  sub: 'Dr. Patel Follow-up · Northside Family Health',
                },
              ].map((row, rIdx) => (
                <div
                  key={row.slot}
                  className={`rounded-xl px-5 py-4 border flex items-center justify-between gap-4 backdrop-blur-md ${
                    rIdx === 0
                      ? 'bg-[#121914]/90 border-[#26b65a]/45'
                      : 'bg-[#111412]/80 border-white/[0.08]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-medium text-white">
                      {row.slot}
                    </div>
                    <div className="text-xs text-white/50 mt-0.5">{row.sub}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#26b65a]/15 border border-[#26b65a]/35 px-3 py-1 text-xs font-mono text-[#26b65a] shrink-0">
                    <Check className="w-3.5 h-3.5" /> Booked
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Stage 1: Lead Qualification */}
          {activeIndex === 1 && (
            <div
              key="stage-qualification"
              className="relative z-10 w-full max-w-2xl animate-enter-stagger space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-2 text-[#26b65a]">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  OUTBOUND SPEED-TO-LEAD
                </span>
                <span className="rounded-full bg-[#26b65a]/15 border border-[#26b65a]/30 px-3 py-0.5 text-[#26b65a]">
                  Triggered in &lt;1 second
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-[#111412]/90 border border-white/[0.08] p-4 space-y-2">
                  <div className="text-[11px] font-mono text-white/45">
                    QUALIFIED CRITERIA
                  </div>
                  <div className="text-sm font-medium text-white">
                    2-Bedroom · Dubai Marina
                  </div>
                  <div className="text-xs font-mono text-[#26b65a]">
                    Budget: 2.8M AED · Verified
                  </div>
                </div>
                <div className="rounded-xl bg-[#111412]/90 border border-white/[0.08] p-4 space-y-2">
                  <div className="text-[11px] font-mono text-white/45">
                    CRM & CALENDAR SYNC
                  </div>
                  <div className="text-sm font-medium text-white">
                    HubSpot + Cal.com Updated
                  </div>
                  <div className="text-xs font-mono text-[#26b65a]">
                    4.2x more viewings booked
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stage 2: Emergency Triage */}
          {activeIndex === 2 && (
            <div
              key="stage-emergency"
              className="relative z-10 w-full max-w-2xl animate-enter-stagger space-y-4"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="inline-flex items-center gap-2 text-amber-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  HAZARD TRIAGE · TORONTO, CA
                </span>
                <span className="text-white/50">Sub-2s Dispatch</span>
              </div>

              <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-5 text-sm text-amber-100 leading-relaxed">
                “Turn the main shutoff valve under the stairs clockwise until the
                water stops—our on-call plumber is locked in for 25 minutes out.”
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                <div className="rounded-xl bg-[#111412]/90 border border-white/[0.08] p-3 text-center">
                  <div className="text-white/45">Safety</div>
                  <div className="text-[#26b65a] mt-1">Valve Shutoff ✓</div>
                </div>
                <div className="rounded-xl bg-[#111412]/90 border border-white/[0.08] p-3 text-center">
                  <div className="text-white/45">Fee Agreed</div>
                  <div className="text-white mt-1">$99 CAD</div>
                </div>
                <div className="rounded-xl bg-[#111412]/90 border border-white/[0.08] p-3 text-center">
                  <div className="text-white/45">Cal.com</div>
                  <div className="text-[#26b65a] mt-1">Committed 1.4s</div>
                </div>
              </div>
            </div>
          )}

          {/* Stage 3: Live Across Industries — 6-card mini conversation grid matching screenshot */}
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
                    className="rounded-xl bg-[#0e120f]/85 border border-white/[0.1] p-4 backdrop-blur-md hover:border-[#26b65a]/45 transition-colors"
                  >
                    <div className="font-heading text-sm font-bold text-white mb-2.5">
                      {card.title}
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
