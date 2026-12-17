import React, { useState } from 'react'
import {
  CalendarCheck,
  Check,
  Clock,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react'
import { Reveal } from './Reveal'

type UseCaseId =
  | 'booking'
  | 'qualification'
  | 'reception'
  | 'emergency'
  | 'followups'

const USE_CASES: {
  id: UseCaseId
  title: string
  desc: string
  icon: React.ComponentType<{ className?: string }>
}[] = [
  {
    id: 'booking',
    title: 'Appointment Booking',
    desc: 'Checks live calendars, locks slots, and texts confirmations.',
    icon: CalendarCheck,
  },
  {
    id: 'qualification',
    title: 'Lead Qualification',
    desc: 'Calls new leads in <1s, qualifies intent, and updates your CRM.',
    icon: TrendingUp,
  },
  {
    id: 'reception',
    title: '24/7 Front Desk Reception',
    desc: 'Answers unlimited parallel calls with zero hold time.',
    icon: PhoneCall,
  },
  {
    id: 'emergency',
    title: 'Emergency Triage & Dispatch',
    desc: 'Detects urgent hazards, gives safety steps, and dispatches fast.',
    icon: ShieldAlert,
  },
  {
    id: 'followups',
    title: 'Follow-ups & Reminders',
    desc: 'Sends post-call SMS confirmations, map links, and reminders.',
    icon: MessageSquare,
  },
]

export function VoiceUseCasesSection() {
  const [activeId, setActiveId] = useState<UseCaseId>('booking')

  return (
    <section id="use-cases" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="mb-10 sm:mb-12 max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
            Use Cases
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            What Vox Lab voice agents handle
          </h2>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Interactive Use Case Tabs */}
          <div
            role="tablist"
            aria-label="Voice agent use cases"
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {USE_CASES.map((item) => {
              const Icon = item.icon
              const active = activeId === item.id
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveId(item.id)}
                  className={`text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 active:scale-[0.98] cursor-pointer ${
                    active
                      ? 'bg-[#0f1210] border-[#26b65a]/50 shadow-[0_0_32px_rgba(38,182,90,0.12)]'
                      : 'bg-[#0a0a0a]/70 border-white/[0.06] hover:bg-[#0f0f0f] hover:border-white/[0.12]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                        active
                          ? 'bg-[#26b65a] text-white shadow-[0_0_16px_rgba(38,182,90,0.45)]'
                          : 'bg-white/[0.06] text-white/55'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-11 text-xs sm:text-sm text-[#888888] leading-relaxed">
                    {item.desc}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Right Column: Animated Visual Preview Card */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-center min-h-[420px]">
            {/* Ambient Emerald Glow */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 70% 75%, rgba(38,182,90,0.18) 0%, rgba(38,182,90,0.04) 45%, transparent 75%)',
              }}
            />

            {activeId === 'booking' && (
              <div key="booking" className="relative z-10 animate-enter-stagger space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#26b65a]">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    LIVE CALENDAR SYNC
                  </span>
                  <span className="text-xs font-mono text-white/45">
                    Cal.com · Google Calendar
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      slot: 'Wed · 10:00 AM – 12:00 PM',
                      detail: 'HVAC Diagnostic · Austin, TX',
                      active: true,
                    },
                    {
                      slot: 'Tonight · 7:30 PM',
                      detail: 'Table for 4 · Sonder Copenhagen',
                      active: false,
                    },
                    {
                      slot: 'Tomorrow · 9:30 AM',
                      detail: 'Dr. Patel Follow-up · Northside Health',
                      active: false,
                    },
                  ].map((row) => (
                    <div
                      key={row.slot}
                      className={`rounded-xl px-4 py-3.5 border flex items-center justify-between gap-3 ${
                        row.active
                          ? 'bg-[#26b65a]/10 border-[#26b65a]/45 shadow-[0_0_24px_rgba(38,182,90,0.1)]'
                          : 'bg-[#111111] border-white/[0.06]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-white">
                          {row.slot}
                        </div>
                        <div className="text-xs text-white/50 mt-0.5">
                          {row.detail}
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-mono ${
                          row.active
                            ? 'bg-[#26b65a] text-white font-semibold'
                            : 'bg-white/[0.05] text-white/60'
                        }`}
                      >
                        <Check className="w-3 h-3" /> Booked
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === 'qualification' && (
              <div key="qualification" className="relative z-10 animate-enter-stagger space-y-5">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#26b65a]">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    OUTBOUND SPEED-TO-LEAD
                  </span>
                  <span className="rounded-full bg-[#26b65a]/15 border border-[#26b65a]/30 px-2.5 py-0.5 text-[11px] font-mono text-[#26b65a]">
                    Dialed in 0.8s
                  </span>
                </div>

                <div className="rounded-xl bg-[#111111] border border-white/[0.07] p-4 space-y-3">
                  <div className="text-xs font-mono text-white/45">
                    QUALIFIED BUYER DOSSIER
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-3">
                      <div className="text-white/45">Interest</div>
                      <div className="font-medium text-white mt-0.5">
                        2BR · Dubai Marina
                      </div>
                    </div>
                    <div className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-3">
                      <div className="text-white/45">Budget</div>
                      <div className="font-medium text-white mt-0.5">
                        2.8M AED (Verified)
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-[#26b65a]/10 border border-[#26b65a]/35 px-4 py-3 flex items-center justify-between text-xs">
                  <span className="text-white font-medium">
                    HubSpot & Supabase Pipeline Updated
                  </span>
                  <span className="font-mono text-[#26b65a]">4.2x Viewings</span>
                </div>
              </div>
            )}

            {activeId === 'reception' && (
              <div key="reception" className="relative z-10 animate-enter-stagger space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#26b65a]">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    PARALLEL CALL CAPACITY
                  </span>
                  <span className="text-xs font-mono text-white/50">
                    0 Missed Calls · 24/7
                  </span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { line: 'Line 1 · Table for 4 (Danish)', status: 'Active' },
                    { line: 'Line 2 · Parking & Menu FAQ', status: 'Active' },
                    { line: 'Line 3 · Clinic Hours & Booking', status: 'Active' },
                  ].map((call, idx) => (
                    <div
                      key={call.line}
                      className="rounded-xl bg-[#111111] border border-white/[0.07] px-4 py-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                        <span className="text-xs sm:text-sm font-medium text-white">
                          {call.line}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 h-5">
                        {[45, 85, 60, 95, 50, 75].map((h, bIdx) => (
                          <span
                            key={bIdx}
                            className="w-[2.5px] rounded-full bg-[#26b65a] animate-waveform"
                            style={{
                              height: `${h}%`,
                              animationDelay: `${(idx * 0.15 + bIdx * 0.07).toFixed(2)}s`,
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeId === 'emergency' && (
              <div key="emergency" className="relative z-10 animate-enter-stagger space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-amber-400">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    HAZARD DETECTED · BURST PIPE
                  </span>
                  <span className="text-xs font-mono text-white/45">
                    Toronto, CA
                  </span>
                </div>

                <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-4 text-xs sm:text-sm text-amber-100 leading-relaxed">
                  “Turn the main shutoff valve under the stairs clockwise until
                  the water stops—I’m dispatching our on-call plumber now.”
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#111111] border border-white/[0.07] p-3.5 flex items-center justify-between">
                    <span className="text-white/70">Valve Shutoff</span>
                    <span className="font-mono text-[#26b65a]">Confirmed</span>
                  </div>
                  <div className="rounded-xl bg-[#26b65a]/10 border border-[#26b65a]/35 p-3.5 flex items-center justify-between">
                    <span className="text-white font-medium">Cal.com Dispatch</span>
                    <span className="font-mono text-[#26b65a]">1.4s · ETA 25m</span>
                  </div>
                </div>
              </div>
            )}

            {activeId === 'followups' && (
              <div key="followups" className="relative z-10 animate-enter-stagger space-y-3.5">
                <div className="flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <span className="inline-flex items-center gap-2 text-xs font-mono text-[#26b65a]">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    POST-CALL AUTOMATION
                  </span>
                  <span className="text-xs font-mono text-white/45">
                    SMS & Email
                  </span>
                </div>

                <div className="rounded-xl bg-[#26b65a] px-4 py-3 text-xs sm:text-sm text-white max-w-[88%] ml-auto rounded-br-sm">
                  Table for 4 confirmed tonight at 7:30 PM at Sonder Copenhagen.
                  Here’s your map pin & parking info!
                </div>

                <div className="rounded-xl bg-[#111111] border border-white/[0.07] p-3.5 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5 text-white/85">
                    <Clock className="w-4 h-4 text-[#26b65a]" />
                    <span>Automated 15-min arrival alert scheduled</span>
                  </div>
                  <span className="font-mono text-[#26b65a]">Delivered ✓</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
