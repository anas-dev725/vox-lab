import React, { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

type WorkflowTab =
  | 'Inbound Reception'
  | 'Outbound Sales'
  | 'Emergency Triage'
  | 'In-App Call Desk'

const WORKFLOWS: Record<
  WorkflowTab,
  {
    summary: string
    outcome: string
    steps: { step: string; detail: string }[]
  }
> = {
  'Inbound Reception': {
    summary: 'Answers 100% of incoming calls 24/7 & books directly into your calendar.',
    outcome: '0 missed calls · Instant SMS confirmation',
    steps: [
      {
        step: '1. Picks up on the first ring',
        detail: 'Greets callers naturally in their preferred language (EN, DA, AR, HI).',
      },
      {
        step: '2. Understands what they need',
        detail: 'Captures party size, appointment type, or property criteria without rigid phone menus.',
      },
      {
        step: '3. Checks live availability',
        detail: 'Queries Google Calendar, Cal.com, Calendly, or Airtable in real time.',
      },
      {
        step: '4. Confirms & texts details',
        detail: 'Locks the slot and sends an automated SMS confirmation with directions.',
      },
    ],
  },
  'Outbound Sales': {
    summary: 'Calls new leads in under 1 second and updates your CRM automatically.',
    outcome: '98% faster follow-up · +168 hrs/week coverage',
    steps: [
      {
        step: '1. Instant lead trigger',
        detail: 'Dials new form submissions in under 1 second—before competitors even see the email.',
      },
      {
        step: '2. Natural qualification',
        detail: 'Asks budget, timeline, and goals in a warm, human-paced conversation.',
      },
      {
        step: '3. Books the demo or viewing',
        detail: 'Finds an open slot on your sales team’s calendar while still on the call.',
      },
      {
        step: '4. Syncs HubSpot / Salesforce',
        detail: 'Logs call notes, transcript, and pipeline stage with zero manual data entry.',
      },
    ],
  },
  'Emergency Triage': {
    summary: 'Detects urgent safety hazards, gives live instructions, and dispatches fast.',
    outcome: '<2s emergency booking · Upfront diagnostic fee',
    steps: [
      {
        step: '1. Immediate safety check',
        detail: 'Spots burst pipes, gas leaks, or urgent outages in the very first sentence.',
      },
      {
        step: '2. Live containment guidance',
        detail: 'Walks callers through shutting off main valves or breakers to prevent damage.',
      },
      {
        step: '3. Address & fee verification',
        detail: 'Normalizes callback numbers, checks drive time, and confirms the dispatch fee.',
      },
      {
        step: '4. Direct on-call dispatch',
        detail: 'Commits the emergency job straight to Cal.com in under 2 seconds.',
      },
    ],
  },
  'In-App Call Desk': {
    summary: 'Make & receive calls right inside your own web dashboard with live transcripts.',
    outcome: 'Built with Twilio Voice SDK · Sentiment & recording',
    steps: [
      {
        step: '1. Browser-based calling',
        detail: 'Agents call clients directly from the CRM without switching phones or tabs.',
      },
      {
        step: '2. Live transcription',
        detail: 'Every spoken word streams onto the screen in real time during the call.',
      },
      {
        step: '3. Automated buyer dossiers',
        detail: 'Extracts preferences and next steps into structured client profiles.',
      },
      {
        step: '4. Sentiment & recordings',
        detail: 'Tracks call sentiment and saves searchable recordings for your team.',
      },
    ],
  },
}

export function IntegrationsSection() {
  const [tab, setTab] = useState<WorkflowTab>('Inbound Reception')
  const current = WORKFLOWS[tab]

  return (
    <section id="integration" className="section-container py-20 sm:py-28">
      <div className="max-w-2xl mb-10">
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
          Built around your existing workflow
        </h2>
        <p className="mt-4 text-base text-[#888888] leading-relaxed">
          Whether you need an inbound receptionist, an outbound sales caller,
          24/7 emergency triage, or an in-app call desk—every agent is tailored
          to how your team already works.
        </p>
      </div>

      {/* 4-Pill Tab Bar */}
      <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#0a0a0a] border border-white/[0.08] p-1.5 mb-5">
        {(
          [
            'Inbound Reception',
            'Outbound Sales',
            'Emergency Triage',
            'In-App Call Desk',
          ] as WorkflowTab[]
        ).map((item) => {
          const active = tab === item
          return (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-heading font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#26b65a] text-white shadow-sm'
                  : 'text-white/55 hover:text-white'
              }`}
            >
              {item}
            </button>
          )
        })}
      </div>

      {/* Summary Banner */}
      <div className="rounded-xl bg-[#0a0a0a] border border-white/[0.08] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
        <span className="text-sm text-white/90 font-medium">
          {current.summary}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#26b65a] shrink-0">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {current.outcome}
        </span>
      </div>

      {/* 4-Step Visual Workflow Grid */}
      <div className="rounded-2xl bg-[#0a0a0a] border border-white/[0.08] p-5 sm:p-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {current.steps.map((s) => (
            <div
              key={s.step}
              className="rounded-xl bg-[#111111] border border-white/[0.06] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="font-heading text-sm font-bold text-white">
                  {s.step}
                </div>
                <p className="mt-2 text-xs text-[#888888] leading-relaxed">
                  {s.detail}
                </p>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-mono text-[#26b65a]/80">
                <span>Automated</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
