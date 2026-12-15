import React, { useState } from 'react'
import { CalendarCheck, Check, MapPin, ShieldAlert } from 'lucide-react'
import { Reveal } from './Reveal'

const TOOL_CATEGORIES = [
  'Calendars',
  'CRMs',
  'Phone Lines',
  'Databases',
  'Automations',
] as const

type ToolCat = (typeof TOOL_CATEGORIES)[number]

const TOOL_DETAILS: Record<ToolCat, { headline: string; items: string[] }> = {
  Calendars: {
    headline: 'Real-time booking & technician availability',
    items: ['Cal.com', 'Google Calendar', 'Calendly', 'Airtable Tables'],
  },
  CRMs: {
    headline: 'Instant lead qualification & pipeline updates',
    items: ['HubSpot', 'Salesforce', 'Keystone AI CRM', 'Custom Webhooks'],
  },
  'Phone Lines': {
    headline: 'Sub-second voice & instant SMS follow-ups',
    items: ['Retell AI', 'Vapi', 'Twilio Voice & SMS', 'ElevenLabs + Deepgram'],
  },
  Databases: {
    headline: 'Structured call logs, transcripts & dossiers',
    items: ['Supabase', 'Airtable', 'PostgreSQL', 'Live Sentiment Logs'],
  },
  Automations: {
    headline: 'End-to-end routing, geofencing & notifications',
    items: ['n8n Workflows', 'Make.com', 'OSRM Road Routing', 'Gmail & WhatsApp'],
  },
}

export function FeaturesBentoSection() {
  const [activeTool, setActiveTool] = useState<ToolCat>('Calendars')

  return (
    <section id="features" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="mb-12">
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Everything your front desk needs, automated
          </h2>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Card 1: Never miss a call again */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] hover:border-white/[0.12] transition-colors">
          <div className="space-y-3 mb-8">
            <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#26b65a]/15 border border-[#26b65a]/30 flex items-center justify-center text-[#26b65a] shrink-0">
                <CalendarCheck className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">Sonder Copenhagen</span>
                  <span className="font-mono text-white/40">now</span>
                </div>
                <p className="text-xs text-white/65 mt-1">
                  Table for 4 confirmed tonight at 7:30 PM. Directions & map
                  sent via SMS.
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4 flex items-start gap-3 ml-4">
              <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-white">Apex Emergency</span>
                  <span className="font-mono text-white/40">2m ago</span>
                </div>
                <p className="text-xs text-white/65 mt-1">
                  Plumber dispatched to Queen St W · Main shutoff confirmed ·{' '}
                  <span className="font-mono font-bold text-white">ETA 25m</span>
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-white tracking-tight">
              Never miss a call again
            </h3>
            <p className="mt-1.5 text-sm text-[#888888]">
              Answers unlimited parallel calls 24/7 and sends instant SMS
              confirmations to every caller.
            </p>
          </div>
        </div>

        {/* Card 2: Smart scheduling & routing */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] hover:border-white/[0.12] transition-colors">
          <div className="space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#111111] border border-white/[0.08] px-3 py-1 font-mono text-xs text-[#26b65a]">
              <MapPin className="w-3.5 h-3.5" />
              <span>15-MIN DRIVE RADIUS CHECK</span>
            </div>
            <div className="rounded-xl bg-[#111111] border border-white/[0.06] divide-y divide-white/[0.05]">
              {[
                { tech: 'Tech #1 · HVAC', eta: '11.4 min away', status: 'Matched' },
                { tech: 'Tech #2 · Plumbing', eta: '28.0 min away', status: 'Too far' },
                { tech: '14-Day Horizon', eta: '2-hr window', status: 'Verified' },
              ].map((row) => (
                <div
                  key={row.tech}
                  className="flex items-center justify-between px-4 py-2.5 text-xs"
                >
                  <span className="font-medium text-white/90">{row.tech}</span>
                  <span className="text-white/45 font-mono">{row.eta}</span>
                  <span className="text-[#26b65a] font-mono">{row.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-white tracking-tight">
              Smart scheduling & routing
            </h3>
            <p className="mt-1.5 text-sm text-[#888888]">
              Matches the right technician, table, or advisor based on real-time
              location and calendar availability.
            </p>
          </div>
        </div>

        {/* Card 3: Handles real-world complexity */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] hover:border-white/[0.12] transition-colors">
          <div className="space-y-3 mb-8 flex flex-col justify-center">
            <div className="self-start rounded-2xl rounded-bl-sm bg-[#111111] border border-white/[0.07] px-4 py-2.5 text-xs sm:text-sm text-white/85 max-w-[88%] animate-float">
              “Vil du helst fortsætte på dansk eller engelsk?” (Bilingual DA/EN)
            </div>
            <div
              className="self-end rounded-2xl rounded-br-sm bg-[#26b65a]/15 border border-[#26b65a]/30 px-4 py-2.5 text-xs sm:text-sm text-emerald-200 max-w-[88%] animate-float"
              style={{ animationDelay: '-1.8s' }}
            >
              “Turn the main shutoff valve clockwise first—our tech is on the way.”
            </div>
            <div
              className="self-start rounded-2xl rounded-bl-sm bg-[#111111] border border-white/[0.07] px-4 py-2.5 text-xs sm:text-sm text-white/85 max-w-[82%] animate-float"
              style={{ animationDelay: '-3.1s' }}
            >
              “Marhaba! Let’s book your Dubai Marina viewing.” (EN / AR / HI)
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-white tracking-tight">
              Handles real-world complexity
            </h3>
            <p className="mt-1.5 text-sm text-[#888888]">
              From emergency safety steps to multilingual callers, agents stay
              calm, natural, and accurate.
            </p>
          </div>
        </div>

        {/* Card 4: Plugs into the tools you already use */}
        <div className="rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] hover:border-white/[0.12] transition-colors">
          <div className="mb-6">
            <div className="flex flex-wrap gap-1.5 mb-3">
              {TOOL_CATEGORIES.map((cat) => {
                const active = activeTool === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveTool(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#26b65a] text-white font-semibold'
                        : 'bg-white/[0.05] text-white/55 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4 space-y-3">
              <div className="text-xs font-medium text-white/85">
                {TOOL_DETAILS[activeTool].headline}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {TOOL_DETAILS[activeTool].items.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-lg bg-white/[0.03] border border-white/[0.05] px-2.5 py-1.5 text-xs font-mono text-emerald-300/90"
                  >
                    <Check className="w-3 h-3 text-[#26b65a] shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xl font-bold text-white tracking-tight">
              Plugs into the tools you already use
            </h3>
            <p className="mt-1.5 text-sm text-[#888888]">
              Seamlessly connects with your calendar, CRM, database, and
              messaging workflows.
            </p>
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  )
}
