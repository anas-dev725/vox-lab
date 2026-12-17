import React, { useState } from 'react'
import {
  CalendarCheck,
  Database,
  MessageSquare,
  PhoneCall,
  Workflow,
  Check,
  MapPin,
} from 'lucide-react'
import { Reveal } from './Reveal'
import { RobotPhoneIcon } from './IconsAndMascots'

const STACK_TABS = [
  {
    id: 'calendar',
    label: 'Calendars',
    icon: CalendarCheck,
    title: 'Cal.com · Google Calendar · Calendly',
    code: `{
  "action": "book_appointment",
  "provider": "Cal.com",
  "slot": "Wed 10:00 AM - 12:00 PM",
  "status": "confirmed"
}`,
  },
  {
    id: 'voice',
    label: 'Voice AI',
    icon: PhoneCall,
    title: 'Retell AI · Vapi · ElevenLabs · Deepgram',
    code: `{
  "engine": "Retell AI + Deepgram Nova-2",
  "voice": "ElevenLabs Neural",
  "latency_ms": 380,
  "languages": ["en", "da", "ar", "hi"]
}`,
  },
  {
    id: 'automation',
    label: 'Automation',
    icon: Workflow,
    title: 'n8n · Make.com · OSRM Routing',
    code: `{
  "workflow": "inbound_dispatch_triage",
  "drive_time_min": 11.4,
  "within_geofence": true,
  "handoff": "dispatcher_queue"
}`,
  },
  {
    id: 'sms',
    label: 'Messaging',
    icon: MessageSquare,
    title: 'Twilio Voice & Instant SMS',
    code: `{
  "channel": "SMS",
  "to": "+1 (512) 555-0194",
  "message": "Confirmed! Tech arrives 10AM.",
  "delivered": true
}`,
  },
  {
    id: 'crm',
    label: 'CRM & DB',
    icon: Database,
    title: 'Supabase · Airtable · HubSpot',
    code: `{
  "table": "qualified_leads",
  "budget": "2.8M AED",
  "community": "Dubai Marina",
  "synced_at": "just_now"
}`,
  },
] as const

const SCANNER_ROWS = [
  {
    leftBars: [35, 75, 55, 95, 45, 80, 60, 40, 85, 50],
    rightText: '“Table for 4 at 7:30 PM?”',
  },
  {
    leftBars: [50, 90, 40, 70, 95, 55, 85, 45, 75, 60],
    rightText: '“Main shutoff valve closed.”',
  },
  {
    leftBars: [40, 65, 85, 50, 90, 70, 45, 95, 60, 35],
    rightText: '“Book Dubai Marina viewing.”',
  },
]

export function FeaturesBentoSection() {
  const [activeTab, setActiveTab] = useState<string>('calendar')
  const currentStack =
    STACK_TABS.find((t) => t.id === activeTab) ?? STACK_TABS[0]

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
          <div className="flex flex-col gap-5">
            {/* Top-Left Card (Taller): Stacked 3D Notification Cards */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[340px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
              {/* Emerald radial glow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 62%, rgba(38,182,90,0.24) 0%, rgba(38,182,90,0.06) 45%, transparent 72%)',
                }}
              />

              <h3 className="relative z-10 font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                Never miss a call or follow-up
              </h3>

              {/* Stacked 3D Notification Cards */}
              <div className="relative z-10 mt-8 mb-2 flex flex-col items-center justify-center">
                {/* Back Card 2 */}
                <div className="w-[82%] rounded-xl bg-[#141715]/80 border border-white/[0.06] px-4 py-3 text-xs text-white/30 -mb-6 scale-90">
                  Booking · Northside Clinic
                </div>
                {/* Back Card 1 */}
                <div className="w-[90%] rounded-xl bg-[#161a17]/90 border border-white/[0.08] px-4 py-3.5 text-xs text-white/50 -mb-5 scale-95 shadow-lg">
                  Sonder Copenhagen · Table #12 Confirmed
                </div>
                {/* Front Hero Card */}
                <div className="w-full rounded-xl bg-[#1a1f1c]/95 backdrop-blur-md border border-white/[0.14] p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] group-hover:-translate-y-1 transition-transform duration-300">
                  <div className="text-xs font-mono text-white/60 mb-2">
                    Instant SMS & Dispatch
                  </div>
                  <p className="text-sm font-medium text-white leading-snug">
                    Your HVAC diagnostic is locked for Wed 10:00 AM.
                  </p>
                  <p className="text-xs text-white/55 mt-1">
                    Technician is 11.4 min away · SMS sent automatically.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom-Left Card: Dashed Connector Flow */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[270px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 80%, rgba(38,182,90,0.22) 0%, rgba(38,182,90,0.05) 45%, transparent 72%)',
                }}
              />

              <h3 className="relative z-10 font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                Smart routing in one call
              </h3>

              <div className="relative z-10 mt-6 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#151816] border border-white/[0.12] px-4 py-2 font-mono text-xs text-white/90 shadow-md">
                  <MapPin className="w-3.5 h-3.5 text-[#26b65a]" />
                  <span>2410 S Congress · 15m Radius Check</span>
                </div>

                {/* Dashed emerald vertical line */}
                <div className="h-8 w-px border-l border-dashed border-[#26b65a]/60" />

                <div className="w-full rounded-xl bg-[#141715]/95 border border-[#26b65a]/35 px-4 py-3 flex items-center justify-between text-xs shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    <span className="font-mono text-white">
                      Tech #1 · 11.4 min away
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[#26b65a]">
                    <Check className="w-3.5 h-3.5" /> Slot Locked
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5">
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
              <div className="relative z-10 mt-6 py-2 space-y-2.5 overflow-hidden">
                {/* Vertical glowing scanner line */}
                <div className="pointer-events-none absolute left-[46%] top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[#26b65a] to-transparent shadow-[0_0_16px_#26b65a]" />

                {/* Center Robot Badge on Scanner */}
                <div className="pointer-events-none absolute left-[46%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#153a24] border border-[#26b65a]/70 shadow-[0_0_24px_rgba(38,182,90,0.6)] flex items-center justify-center">
                  <RobotPhoneIcon className="w-6 h-6 text-white" />
                </div>

                {SCANNER_ROWS.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className="grid grid-cols-2 items-center gap-6"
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

                    {/* Right: Transcribed text pill */}
                    <div className="justify-self-start rounded-full bg-[#131715]/90 border border-white/[0.08] px-3.5 py-1.5 text-[11px] sm:text-xs font-mono text-white/85 whitespace-nowrap truncate max-w-full">
                      {row.rightText}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom-Right Card (Taller): Icon-Tabbed Tool Integration */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-6 sm:p-8 min-h-[350px] flex flex-col justify-between group hover:border-[#26b65a]/35 transition-colors">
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

                {/* Sync Preview Body */}
                <div className="p-4 sm:p-5">
                  <div className="text-[11px] font-mono text-white/45 mb-2.5">
                    {currentStack.title}
                  </div>
                  <pre className="font-mono text-xs leading-relaxed text-emerald-300/90 overflow-x-auto">
                    {currentStack.code}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
