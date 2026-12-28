import React, { useEffect, useState } from 'react'
import {
  CalendarCheck,
  Database,
  MessageSquare,
  PhoneCall,
  Workflow,
  Check,
  MapPin,
  Clock,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { RobotPhoneIcon } from './IconsAndMascots'

const STACKED_NOTIFICATIONS = [
  {
    tag: 'Summit Mechanical · Austin',
    title: 'Your HVAC diagnostic is locked for Wed 10:00 AM.',
    sub: 'Technician is 11.4 min away · SMS sent automatically.',
  },
  {
    tag: 'Sonder · Copenhagen',
    title: 'Table for 4 confirmed tonight at 7:30 PM.',
    sub: 'Bilingual DA/EN call · Map & parking SMS delivered.',
  },
  {
    tag: 'Northside Family Health',
    title: 'Dr. Patel appointment booked for Tomorrow 9:30 AM.',
    sub: 'HIPAA-logged triage · Patient reminder scheduled.',
  },
]

const STACK_TABS = [
  {
    id: 'calendar',
    label: 'Calendars',
    icon: CalendarCheck,
    headline: 'Real-time slot checks & instant booking',
    rows: [
      { name: 'Cal.com', detail: 'Emergency slots committed in <2s', badge: 'Connected' },
      { name: 'Google Calendar', detail: '14-day technician horizon synced', badge: 'Live' },
      { name: 'Calendly & Airtable', detail: 'Clinic & restaurant table sync', badge: 'Active' },
    ],
  },
  {
    id: 'voice',
    label: 'Voice AI',
    icon: PhoneCall,
    headline: 'Natural, human-paced voice conversations',
    rows: [
      { name: 'Retell AI & Vapi', detail: 'Sub-400ms call pickup & turn-taking', badge: '<400ms' },
      { name: 'ElevenLabs Neural', detail: 'Warm, studio-grade natural voices', badge: 'Studio' },
      { name: 'Deepgram Nova-2', detail: 'EN, Danish, Arabic & Hindi recognition', badge: '4 Langs' },
    ],
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Workflow,
    headline: 'Smart routing & zero manual handoffs',
    rows: [
      { name: 'n8n & Make.com', detail: 'End-to-end call-to-calendar workflows', badge: 'Automated' },
      { name: 'OSRM Road Routing', detail: '15-min technician drive radius check', badge: 'Verified' },
      { name: 'Hazard Guardrails', detail: 'Instant safety shutoff instructions', badge: '24/7' },
    ],
  },
  {
    id: 'sms',
    label: 'Messaging',
    icon: MessageSquare,
    headline: 'Instant post-call SMS & directions',
    rows: [
      { name: 'Twilio Voice & SMS', detail: '100% parallel call & text delivery', badge: 'Instant' },
      { name: 'Booking Confirmations', detail: 'Automated date, time & map pin', badge: 'Sent' },
      { name: 'Arrival Alerts', detail: 'Notifies customers 15 mins prior', badge: 'Active' },
    ],
  },
  {
    id: 'crm',
    label: 'CRM & DB',
    icon: Database,
    headline: 'Every lead, transcript & sentiment logged',
    rows: [
      { name: 'Supabase', detail: 'Buyer profiles & live call logs', badge: 'Synced' },
      { name: 'HubSpot & Salesforce', detail: 'Pipeline stages updated automatically', badge: 'CRM Ready' },
      { name: 'Keystone Call Desk', detail: 'In-app recordings & sentiment AI', badge: 'Live' },
    ],
  },
] as const

const SCANNER_ROWS = [
  {
    leftBars: [35, 75, 55, 95, 45, 80, 60, 40, 85, 50],
    rightText: '“Book table for 4”',
  },
  {
    leftBars: [50, 90, 40, 70, 95, 55, 85, 45, 75, 60],
    rightText: '“Shut off main valve”',
  },
  {
    leftBars: [40, 65, 85, 50, 90, 70, 45, 95, 60, 35],
    rightText: '“Tour Dubai Marina”',
  },
]

export function FeaturesBentoSection() {
  const [activeTab, setActiveTab] = useState<string>('calendar')
  const [notifIndex, setNotifIndex] = useState<number>(0)
  const [routingMode, setRoutingMode] = useState<'austin' | 'toronto'>('austin')

  const currentStack =
    STACK_TABS.find((t) => t.id === activeTab) ?? STACK_TABS[0]

  // Auto-cycle stacked notification cards smoothly every 3.2s
  useEffect(() => {
    const timer = setInterval(() => {
      setNotifIndex((prev) => (prev + 1) % STACKED_NOTIFICATIONS.length)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  // Helper to get relative layer position (0 = front, 1 = middle, 2 = back)
  const getCardLayer = (idx: number) =>
    (idx - notifIndex + STACKED_NOTIFICATIONS.length) %
    STACKED_NOTIFICATIONS.length

  return (
    <section id="features" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Everything your front desk needs
          </h2>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        {/* Masonry-style 2-column Bento Grid matching agentphone.ai */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-5 h-full">
            {/* Top-Left Card (Taller): Flowing Stacked 3D Notification Cards */}
            <div
              onClick={() =>
                setNotifIndex((prev) => (prev + 1) % STACKED_NOTIFICATIONS.length)
              }
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[340px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors cursor-pointer"
              title="Click to cycle notifications"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 62%, rgba(38,182,90,0.24) 0%, rgba(38,182,90,0.06) 45%, transparent 72%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-3">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Never miss a call or follow-up
                </h3>
                <div className="flex items-center gap-1.5">
                  {STACKED_NOTIFICATIONS.map((_, idx) => (
                    <span
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === notifIndex
                          ? 'w-4 bg-[#26b65a]'
                          : 'w-1.5 bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Flowing 3D Stacked Notification Cards */}
              <div className="relative z-10 h-[210px] sm:h-[195px] mt-6 flex items-end justify-center overflow-hidden">
                {STACKED_NOTIFICATIONS.map((item, idx) => {
                  const layer = getCardLayer(idx)
                  const layerStyles =
                    layer === 0
                      ? 'z-30 translate-y-0 scale-100 opacity-100 bg-[#1a1f1c] border-white/[0.16] shadow-[0_20px_50px_rgba(0,0,0,0.7)]'
                      : layer === 1
                        ? 'z-20 -translate-y-6 scale-[0.94] opacity-50 bg-[#151916] border-white/[0.08]'
                        : 'z-10 -translate-y-12 scale-[0.88] opacity-25 bg-[#111412] border-white/[0.05]'

                  return (
                    <div
                      key={item.tag}
                      className={`absolute inset-x-0 bottom-0 rounded-xl border p-4 sm:p-5 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${layerStyles}`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-[#26b65a] mb-1.5">
                        <span>{item.tag}</span>
                        <span className="text-white/40">Just now</span>
                      </div>
                      <p className={`text-sm font-medium text-white leading-snug ${layer === 0 ? '' : 'opacity-0'}`}>
                        {item.title}
                      </p>
                      <p className={`text-xs text-white/55 mt-1 ${layer === 0 ? '' : 'opacity-0'}`}>{item.sub}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bottom-Left Card: Smart Routing in One Call */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[295px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 80%, rgba(38,182,90,0.22) 0%, rgba(38,182,90,0.05) 45%, transparent 72%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-white tracking-tight">
                  Smart routing in one call
                </h3>
                <div className="inline-flex rounded-full bg-white/[0.04] border border-white/[0.08] p-0.5 text-[10px] font-mono">
                  <button
                    type="button"
                    onClick={() => setRoutingMode('austin')}
                    className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      routingMode === 'austin'
                        ? 'bg-[#26b65a] text-white font-semibold'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    Austin
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoutingMode('toronto')}
                    className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                      routingMode === 'toronto'
                        ? 'bg-[#26b65a] text-white font-semibold'
                        : 'text-white/50 hover:text-white'
                    }`}
                  >
                    Toronto
                  </button>
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#151816] border border-white/[0.12] px-4 py-1.5 font-mono text-xs text-white/90 shadow-md">
                  <MapPin className="w-3.5 h-3.5 text-[#26b65a]" />
                  <span>
                    {routingMode === 'austin'
                      ? '2410 S Congress · 15-Min Drive Check'
                      : '418 Queen St W · Emergency Triage'}
                  </span>
                </div>

                {/* Dashed emerald vertical line */}
                <div className="h-5 w-px border-l border-dashed border-[#26b65a]/65" />

                {/* 3-row live routing comparison */}
                <div className="w-full rounded-xl bg-[#111412]/95 border border-white/[0.09] divide-y divide-white/[0.05] text-xs shadow-lg">
                  {routingMode === 'austin' ? (
                    <>
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#26b65a]/10">
                        <span className="font-medium text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#26b65a] animate-pulse-dot" />
                          Tech #1 · HVAC
                        </span>
                        <span className="font-mono text-white/60">11.4 min</span>
                        <span className="font-mono text-[#26b65a] inline-flex items-center gap-1">
                          <Check className="w-3 h-3" /> Matched
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-white/45">
                        <span>Tech #2 · HVAC</span>
                        <span className="font-mono">24.8 min</span>
                        <span className="font-mono">Outside 15m</span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-white/75">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-[#26b65a]" />
                          Wed 10:00–12:00
                        </span>
                        <span className="font-mono text-[#26b65a]">Slot Locked</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#26b65a]/10">
                        <span className="font-medium text-white flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#26b65a] animate-pulse-dot" />
                          On-Call Plumber
                        </span>
                        <span className="font-mono text-white/60">ETA 25m</span>
                        <span className="font-mono text-[#26b65a] inline-flex items-center gap-1">
                          <Check className="w-3 h-3" /> Dispatched
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-white/60">
                        <span>Main Valve Shutoff</span>
                        <span className="font-mono text-[#26b65a]">Confirmed</span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-white/75">
                        <span>Cal.com Commit</span>
                        <span className="font-mono text-[#26b65a]">1.4s · $99 Fee</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5 h-full">
            {/* Top-Right Card (Shorter): Audio-to-Text Laser Scanner */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[260px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 58%, rgba(38,182,90,0.28) 0%, rgba(38,182,90,0.08) 45%, transparent 72%)',
                }}
              />

              <h3 className="relative z-10 font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                Real-time voice understanding
              </h3>

              {/* Center Scanner Beam + Audio-to-Text Rows */}
              <div className="relative z-10 mt-6 py-2 space-y-2.5">
                {/* Vertical glowing scanner line */}
                <div className="pointer-events-none absolute left-[38%] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#26b65a] to-transparent shadow-[0_0_16px_#26b65a]" />

                {/* Center Robot Badge on Scanner */}
                <div className="pointer-events-none absolute left-[38%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#153a24] border border-[#26b65a]/70 shadow-[0_0_24px_rgba(38,182,90,0.6)] flex items-center justify-center">
                  <RobotPhoneIcon className="w-6 h-6 text-white" />
                </div>

                {SCANNER_ROWS.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid grid-cols-[38%_1fr] items-center gap-5"
                  >
                    {/* Left: Audio waveform pill */}
                    <div className="justify-self-end rounded-full bg-[#131715]/90 border border-white/[0.08] px-3 py-1.5 flex items-center gap-[2px] h-8">
                      {row.leftBars.map((h, bIdx) => (
                        <span
                          key={bIdx}
                          className="w-[2.5px] rounded-full bg-[#26b65a] animate-waveform"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${(rIdx * 0.2 + bIdx * 0.06).toFixed(2)}s`,
                          }}
                        />
                      ))}
                    </div>

                    {/* Right: Full un-truncated transcribed text pill */}
                    <div className="justify-self-start rounded-full bg-[#131715]/90 border border-white/[0.08] px-3.5 py-1.5 text-[11px] sm:text-xs font-mono text-white/90 whitespace-nowrap">
                      {row.rightText}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom-Right Card (Taller): Icon-Tabbed Tool Integration */}
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[375px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 68%, rgba(38,182,90,0.22) 0%, rgba(38,182,90,0.05) 45%, transparent 72%)',
                }}
              />

              <h3 className="relative z-10 font-heading text-xl sm:text-2xl font-bold text-white tracking-tight mb-5">
                Plugs into your existing stack
              </h3>

              {/* Icon-Tabbed Container */}
              <div className="relative z-10 rounded-xl bg-[#111412]/95 border border-white/[0.1] overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                {/* Top Icon Bar */}
                <div className="grid grid-cols-5 border-b border-white/[0.07] bg-white/[0.02] p-1.5 gap-1.5">
                  {STACK_TABS.map((tab) => {
                    const Icon = tab.icon
                    const active = tab.id === activeTab
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        title={tab.label}
                        aria-label={tab.label}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg transition-all cursor-pointer ${
                          active
                            ? 'bg-white/[0.1] text-[#26b65a] border border-white/[0.12] shadow-sm'
                            : 'text-white/40 hover:text-white/75 hover:bg-white/[0.04]'
                        }`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        <span className="text-[10px] font-mono hidden sm:inline">
                          {tab.label}
                        </span>
                      </button>
                    )
                  })}
                </div>

                {/* Human-Readable Integration Rows */}
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="text-xs font-medium text-white/85">
                    {currentStack.headline}
                  </div>
                  <div className="space-y-2">
                    {currentStack.rows.map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.03] border border-white/[0.06] px-3.5 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-white">
                            {row.name}
                          </div>
                          <div className="text-[11px] text-white/50 truncate">
                            {row.detail}
                          </div>
                        </div>
                        <span className="rounded-full bg-[#26b65a]/15 border border-[#26b65a]/30 px-2.5 py-0.5 text-[10px] font-mono text-[#26b65a] shrink-0">
                          {row.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
