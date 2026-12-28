import React, { useState } from 'react'
import {
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  MapPin,
  MessageSquare,
  PhoneCall,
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

const INDUSTRY_CARDS = [
  {
    industry: 'Home Services',
    metric: '<400ms',
    title: 'HVAC Dispatch Agent',
    caller: '“AC is blowing warm air at 2410 S Congress.”',
    agent: '“Tech is 11.4 mins away—locked Wed 10AM–12PM.”',
    outcome: 'Slot Queued',
  },
  {
    industry: 'Hospitality',
    metric: 'DA / EN',
    title: 'Restaurant Receptionist',
    caller: '“Do you have a table for 4 tonight at 7:30?”',
    agent: '“Table #12 confirmed! Sent parking map via SMS.”',
    outcome: 'Table Booked',
  },
  {
    industry: 'Emergency Trades',
    metric: '1.4s Commit',
    title: '24/7 Trade Dispatcher',
    caller: '“Pipe burst under our sink—water everywhere!”',
    agent: '“Shut off main valve clockwise. Plumber ETA 25m.”',
    outcome: 'Tech Dispatched',
  },
  {
    industry: 'Real Estate',
    metric: 'EN · AR · HI',
    title: 'Dubai Property Agent',
    caller: '“Looking for a 2BR in Dubai Marina, 2.8M AED.”',
    agent: '“3 waterfront units match—booked tour for 4 PM.”',
    outcome: 'Viewing Booked',
  },
  {
    industry: 'Healthcare',
    metric: 'HIPAA Logged',
    title: 'Medical Clinic Desk',
    caller: '“Need a follow-up with Dr. Patel this week.”',
    agent: '“Reserved tomorrow 9:30 AM + sent arrival note.”',
    outcome: 'Visit Scheduled',
  },
  {
    industry: 'Outbound Sales',
    metric: '0.8s Dial',
    title: 'Outbound Sales SDR',
    caller: '“I just submitted the demo form 1 second ago!”',
    agent: '“Have 15 mins tomorrow at 2 PM? Invite sent.”',
    outcome: 'CRM Synced',
  },
]

export function VoiceUseCasesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [selectedSlot, setSelectedSlot] = useState<number>(0)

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
        {/* 4-Column Horizontal Tab Bar */}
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
        <div className="relative overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0a0a0a] min-h-[430px] flex items-center justify-center px-10 py-8 sm:p-12">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(38,182,90,0.3) 0%, rgba(38,182,90,0.1) 36%, rgba(38,182,90,0.02) 60%, transparent 80%)',
            }}
          />

          <button
            type="button"
            onClick={prev}
            aria-label="Previous use case"
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-30 w-7 h-11 sm:w-9 sm:h-14 rounded-full bg-black/75 hover:bg-black/95 border border-white/[0.1] flex items-center justify-center text-white/70 hover:text-white transition-all active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next use case"
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-30 w-7 h-11 sm:w-9 sm:h-14 rounded-full bg-black/75 hover:bg-black/95 border border-white/[0.1] flex items-center justify-center text-white/70 hover:text-white transition-all active:scale-95 cursor-pointer backdrop-blur-md"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* STAGE 0: Appointment Booking — Interactive Calendar Slot Picker + Instant SMS Confirmation */}
          {activeIndex === 0 && (
            <div
              key="stage-booking"
              className="relative z-10 w-full max-w-3xl animate-enter-stagger grid grid-cols-1 md:grid-cols-2 gap-4 px-6 sm:px-4"
            >
              {/* Left: Live Calendar Slot Picker */}
              <div className="rounded-2xl bg-[#111412]/90 border border-white/[0.1] p-5 space-y-3.5 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-[#26b65a]">
                    <CalendarCheck className="w-3.5 h-3.5" />
                    CAL.COM · LIVE SLOTS
                  </span>
                  <span className="text-white/40">Click a slot</span>
                </div>

                <div className="space-y-2">
                  {[
                    { time: 'Tonight · 7:30 PM', label: 'Table for 4 · Sonder' },
                    { time: 'Tomorrow · 9:30 AM', label: 'Dr. Patel · Clinic' },
                    { time: 'Wed · 10:00 AM', label: 'HVAC Check · Austin' },
                  ].map((slot, sIdx) => {
                    const active = selectedSlot === sIdx
                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedSlot(sIdx)}
                        className={`w-full text-left rounded-xl px-3.5 py-2.5 border flex items-center justify-between text-xs transition-all cursor-pointer ${
                          active
                            ? 'bg-[#26b65a]/15 border-[#26b65a]/50 text-white'
                            : 'bg-white/[0.03] border-white/[0.06] text-white/65 hover:border-white/[0.15]'
                        }`}
                      >
                        <div>
                          <div className="font-medium text-white">
                            {slot.time}
                          </div>
                          <div className="text-[11px] text-white/50">
                            {slot.label}
                          </div>
                        </div>
                        {active && (
                          <span className="rounded-full bg-[#26b65a] px-2 py-0.5 text-[10px] font-mono font-bold text-white">
                            Selected
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Right: Instant SMS Confirmation Preview */}
              <div className="rounded-2xl bg-[#111412]/90 border border-white/[0.1] p-5 flex flex-col justify-between gap-4 backdrop-blur-md">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="inline-flex items-center gap-1.5 text-white/75">
                    <MessageSquare className="w-3.5 h-3.5 text-[#26b65a]" />
                    INSTANT CONFIRMATION
                  </span>
                  <span className="text-[#26b65a]">Sent in 1.2s</span>
                </div>

                <div className="rounded-xl bg-[#26b65a] p-4 text-xs sm:text-sm text-white leading-relaxed shadow-md">
                  {selectedSlot === 0 &&
                    'Confirmed! Your table for 4 at Sonder Copenhagen is locked for Tonight at 7:30 PM. Underground parking is 2 mins away on Bredgade 42.'}
                  {selectedSlot === 1 &&
                    'Appointment confirmed with Dr. Patel for Tomorrow at 9:30 AM at Northside Family Health. Please bring your photo ID.'}
                  {selectedSlot === 2 &&
                    'Your HVAC diagnostic with Ufound Mechanical is booked for Wed 10:00 AM–12:00 PM. You’ll get a text 15 mins before arrival.'}
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#26b65a]" />
                    Calendar Invite + Reminder Set
                  </span>
                  <span className="text-[#26b65a]">✓ Synced</span>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 1: Lead Qualification — Speed-to-Lead Waveform + Live CRM Scorecard */}
          {activeIndex === 1 && (
            <div
              key="stage-qualification"
              className="relative z-10 w-full max-w-3xl animate-enter-stagger space-y-4 px-6 sm:px-4"
            >
              {/* Top Speed-to-Lead Banner */}
              <div className="rounded-xl bg-[#111412]/90 border border-[#26b65a]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                <span className="inline-flex items-center gap-2 text-[#26b65a]">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  NEW WEB LEAD → OUTBOUND CALL TRIGGERED IN 0.8s
                </span>
                <span className="text-white/60">98% faster than manual follow-up</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Left: Live Qualifying Call */}
                <div className="md:col-span-5 rounded-2xl bg-[#111412]/90 border border-white/[0.1] p-5 flex flex-col justify-between gap-4">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-white">
                      <PhoneCall className="w-3.5 h-3.5 text-[#26b65a]" />
                      Layla · Sales AI
                    </span>
                    <span className="text-[#26b65a]">00:24</span>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 h-16">
                    {[35, 70, 50, 95, 65, 85, 45, 90, 60, 40, 75, 50].map(
                      (h, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-full bg-[#26b65a] animate-waveform"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${idx * 0.08}s`,
                          }}
                        />
                      ),
                    )}
                  </div>

                  <p className="text-xs text-white/70 italic">
                    “Got it—2 bedrooms in Dubai Marina around 2.8M AED. Let’s book
                    tomorrow at 4 PM.”
                  </p>
                </div>

                {/* Right: Live CRM Scorecard */}
                <div className="md:col-span-7 rounded-2xl bg-[#111412]/90 border border-white/[0.1] p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-white/50">HUBSPOT / SUPABASE LEAD CARD</span>
                    <span className="inline-flex items-center gap-1 text-[#26b65a]">
                      <Flame className="w-3.5 h-3.5" /> Hot Lead
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
                      <div className="text-white/40 text-[11px]">Property</div>
                      <div className="font-medium text-white mt-0.5">
                        2BR · Dubai Marina
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
                      <div className="text-white/40 text-[11px]">Budget</div>
                      <div className="font-medium text-white mt-0.5">
                        2.8M AED
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.06] p-2.5">
                      <div className="text-white/40 text-[11px]">Languages</div>
                      <div className="font-medium text-white mt-0.5">
                        EN · AR · HI
                      </div>
                    </div>
                    <div className="rounded-lg bg-[#26b65a]/10 border border-[#26b65a]/30 p-2.5">
                      <div className="text-[#26b65a] text-[11px]">Next Step</div>
                      <div className="font-medium text-white mt-0.5">
                        Viewing Booked ✓
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 2: Dispatch Agent — Address Geocoding + Technician Drive-Time Radar */}
          {activeIndex === 2 && (
            <div
              key="stage-dispatch"
              className="relative z-10 w-full max-w-3xl animate-enter-stagger space-y-4 px-6 sm:px-4"
            >
              <div className="rounded-xl bg-[#111412]/90 border border-white/[0.1] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-white">
                  <MapPin className="w-4 h-4 text-[#26b65a]" />
                  2410 S Congress Ave, Austin · Outdoor HVAC Rattle
                </span>
                <span className="font-mono text-[#26b65a]">
                  15-Min Drive Cap
                </span>
              </div>

              {/* Visual Technician Drive-Time Comparison Bars */}
              <div className="rounded-2xl bg-[#111412]/90 border border-white/[0.1] p-5 space-y-3.5">
                <div className="text-[11px] font-mono text-white/45">
                  OSRM ROAD TRANSIT CHECK (14-DAY TECHNICIAN HORIZON)
                </div>

                {[
                  {
                    tech: 'Tech #1 · South Austin',
                    mins: '11.4 min',
                    pct: '38%',
                    matched: true,
                  },
                  {
                    tech: 'Tech #2 · North Lamar',
                    mins: '24.8 min',
                    pct: '82%',
                    matched: false,
                  },
                  {
                    tech: 'Tech #3 · Round Rock',
                    mins: '31.0 min',
                    pct: '96%',
                    matched: false,
                  },
                ].map((t) => (
                  <div key={t.tech} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          t.matched
                            ? 'font-medium text-white'
                            : 'text-white/50'
                        }
                      >
                        {t.tech}
                      </span>
                      <span
                        className={`font-mono ${
                          t.matched ? 'text-[#26b65a] font-semibold' : 'text-white/40'
                        }`}
                      >
                        {t.mins} {t.matched ? '· ✓ Nearest Match' : '· Outside cap'}
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          t.matched ? 'bg-[#26b65a]' : 'bg-white/15'
                        }`}
                        style={{ width: t.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#26b65a]/10 border border-[#26b65a]/35 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs">
                <span className="text-white font-medium">
                  Arrival Window Queued: Wed · 10:00 AM – 12:00 PM
                </span>
                <span className="font-mono text-[#26b65a]">
                  +30% Booking Density
                </span>
              </div>
            </div>
          )}

          {/* STAGE 3: Live Across Industries — Upgraded 6-Card Grid with Clear Badges & Outcomes */}
          {activeIndex === 3 && (
            <div
              key="stage-all"
              className="relative z-10 w-full animate-enter-stagger px-4 sm:px-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {INDUSTRY_CARDS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl bg-[#0f1310]/90 border border-white/[0.1] p-4 backdrop-blur-md hover:border-[#26b65a]/50 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="rounded-full bg-[#26b65a]/15 border border-[#26b65a]/30 px-2.5 py-0.5 text-[10px] font-mono text-[#26b65a]">
                          {card.industry}
                        </span>
                        <span className="text-[10px] font-mono text-white/45">
                          {card.metric}
                        </span>
                      </div>
                      <div className="font-heading text-sm font-bold text-white">
                        {card.title}
                      </div>
                    </div>

                    <div className="space-y-1.5 text-[11px] leading-snug">
                      <div className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-white/70">
                        {card.caller}
                      </div>
                      <div className="rounded-lg bg-[#26b65a]/12 border border-[#26b65a]/25 px-2.5 py-1.5 text-emerald-200">
                        {card.agent}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] font-mono pt-1 border-t border-white/[0.06]">
                      <span className="inline-flex items-center gap-1.5 text-[#26b65a]">
                        <Check className="w-3 h-3" /> {card.outcome}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#26b65a] animate-pulse-dot" />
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
