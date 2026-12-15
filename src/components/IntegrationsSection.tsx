import React, { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Play, RotateCcw, Zap } from 'lucide-react'
import { Reveal } from './Reveal'

type WorkflowTab =
  | 'Inbound Reception'
  | 'Outbound Sales'
  | 'Emergency Triage'
  | 'In-App Call Desk'

const WORKFLOWS: Record<
  WorkflowTab,
  {
    trigger: string
    summary: string
    outcome: string
    steps: { step: string; detail: string; eventTag: string }[]
  }
> = {
  'Inbound Reception': {
    trigger: 'Incoming Call → Voice AI → Live Calendar → SMS Sent',
    summary: 'Answers 100% of incoming calls 24/7 & books directly into your calendar.',
    outcome: '0 missed calls · Instant SMS confirmation',
    steps: [
      {
        step: '1. Picks up on first ring',
        detail: 'Greets callers naturally in English, Danish, Arabic, or Hindi.',
        eventTag: 'call.answered · <400ms',
      },
      {
        step: '2. Understands the request',
        detail: 'Captures party size, service type, or preferences without phone menus.',
        eventTag: 'intent.classified',
      },
      {
        step: '3. Checks live availability',
        detail: 'Queries Google Calendar, Cal.com, Calendly, or Airtable in real time.',
        eventTag: 'calendar.slot_locked',
      },
      {
        step: '4. Confirms & texts details',
        detail: 'Locks the booking and sends an automated SMS confirmation.',
        eventTag: 'sms.delivered ✓',
      },
    ],
  },
  'Outbound Sales': {
    trigger: 'New Lead → <1s Dial → Qualification → CRM Synced',
    summary: 'Calls new leads in under 1 second and updates your CRM automatically.',
    outcome: '98% faster follow-up · +168 hrs/week coverage',
    steps: [
      {
        step: '1. Instant lead trigger',
        detail: 'Dials new form submissions in under 1 second before competitors reply.',
        eventTag: 'lead.dialed · 0.8s',
      },
      {
        step: '2. Natural qualification',
        detail: 'Asks budget, timeline, and goals in a warm, human-paced call.',
        eventTag: 'buyer.qualified',
      },
      {
        step: '3. Books the demo',
        detail: 'Finds an open slot on your sales calendar while still on the call.',
        eventTag: 'meeting.scheduled',
      },
      {
        step: '4. Syncs your CRM',
        detail: 'Logs call notes, transcript, and stage in HubSpot or Salesforce.',
        eventTag: 'crm.updated ✓',
      },
    ],
  },
  'Emergency Triage': {
    trigger: 'Urgent Call → Safety Check → Shutoff Guide → <2s Dispatch',
    summary: 'Detects urgent safety hazards, gives live instructions, and dispatches fast.',
    outcome: '<2s emergency booking · Upfront diagnostic fee',
    steps: [
      {
        step: '1. Immediate safety check',
        detail: 'Spots burst pipes, gas leaks, or urgent outages in the first sentence.',
        eventTag: 'hazard.detected',
      },
      {
        step: '2. Live containment guide',
        detail: 'Walks callers through shutting off main valves or breakers safely.',
        eventTag: 'valve.shutoff_confirmed',
      },
      {
        step: '3. Address & fee check',
        detail: 'Normalizes callback number, checks drive time, and confirms fee.',
        eventTag: 'fee.agreed ($99)',
      },
      {
        step: '4. Direct on-call dispatch',
        detail: 'Commits the emergency job straight to Cal.com in under 2 seconds.',
        eventTag: 'tech.dispatched ✓',
      },
    ],
  },
  'In-App Call Desk': {
    trigger: 'Browser Call → Live Transcript → Dossier → Sentiment Log',
    summary: 'Make & receive calls right inside your own web dashboard with live transcripts.',
    outcome: 'Twilio Voice SDK · Sentiment & recording',
    steps: [
      {
        step: '1. Browser-based calling',
        detail: 'Call clients directly from your CRM without switching phones.',
        eventTag: 'webrtc.connected',
      },
      {
        step: '2. Live transcription',
        detail: 'Every spoken word streams onto your screen in real time.',
        eventTag: 'transcript.streaming',
      },
      {
        step: '3. Automated dossiers',
        detail: 'Extracts buyer preferences and next steps into client profiles.',
        eventTag: 'dossier.saved',
      },
      {
        step: '4. Sentiment & recordings',
        detail: 'Tracks call sentiment and saves searchable recordings.',
        eventTag: 'sentiment.positive ✓',
      },
    ],
  },
}

export function IntegrationsSection() {
  const [tab, setTab] = useState<WorkflowTab>('Inbound Reception')
  const [activeNode, setActiveNode] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const current = WORKFLOWS[tab]

  useEffect(() => {
    if (!isRunning) return
    if (activeNode >= 3) {
      const endTimer = setTimeout(() => setIsRunning(false), 900)
      return () => clearTimeout(endTimer)
    }
    const timer = setTimeout(() => {
      setActiveNode((n) => Math.min(3, n + 1))
    }, 850)
    return () => clearTimeout(timer)
  }, [isRunning, activeNode])

  const handleSelectTab = (item: WorkflowTab) => {
    setTab(item)
    setActiveNode(0)
    setIsRunning(true)
  }

  const handleRunFlow = () => {
    setActiveNode(0)
    setIsRunning(true)
  }

  return (
    <section id="integration" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="max-w-2xl mb-10">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
            Interactive Workflow
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Built around your existing workflow
          </h2>
          <p className="mt-4 text-base text-[#888888] leading-relaxed">
            Pick a workflow below and run the live flow to see how each call
            moves from first ring to calendar, CRM, and SMS confirmation.
          </p>
        </div>
      </Reveal>

      <Reveal delayMs={80}>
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
                onClick={() => handleSelectTab(item)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-heading font-bold transition-all active:scale-[0.96] cursor-pointer ${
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

        {/* Live Trigger Bar */}
        <div className="rounded-xl bg-[#0a0a0a] border border-white/[0.08] px-4 sm:px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono text-white/85 overflow-x-auto">
            <Zap className="w-4 h-4 text-[#26b65a] shrink-0" />
            <span className="whitespace-nowrap">{current.trigger}</span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-mono text-[#26b65a]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {current.outcome}
            </span>
            <button
              type="button"
              onClick={handleRunFlow}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#26b65a]/15 hover:bg-[#26b65a]/25 border border-[#26b65a]/40 px-3.5 py-1.5 text-xs font-heading font-bold text-[#26b65a] transition-all active:scale-[0.96] cursor-pointer"
            >
              {isRunning ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                  <span>Running...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Run Flow</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 4-Node Animated Pipeline */}
        <div className="rounded-2xl bg-[#0a0a0a] border border-white/[0.08] p-5 sm:p-7">
          <p className="text-xs sm:text-sm text-white/75 mb-5">{current.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {current.steps.map((s, idx) => {
              const isActive = idx === activeNode
              const isPassed = idx < activeNode
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => {
                    setIsRunning(false)
                    setActiveNode(idx)
                  }}
                  className={`text-left rounded-xl p-4 border transition-all duration-300 flex flex-col justify-between gap-4 cursor-pointer ${
                    isActive
                      ? 'bg-[#26b65a]/[0.09] border-[#26b65a]/60 shadow-[0_0_28px_rgba(38,182,90,0.16)] scale-[1.01]'
                      : isPassed
                        ? 'bg-[#111111] border-[#26b65a]/25'
                        : 'bg-[#111111] border-white/[0.06] hover:border-white/[0.14]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm font-bold text-white">
                        {s.step}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isActive
                            ? 'bg-[#26b65a] animate-pulse-dot'
                            : isPassed
                              ? 'bg-[#26b65a]'
                              : 'bg-white/15'
                        }`}
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#888888] leading-relaxed">
                      {s.detail}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.05]">
                    <span
                      className={`text-[11px] font-mono ${
                        isActive || isPassed ? 'text-[#26b65a]' : 'text-white/40'
                      }`}
                    >
                      {s.eventTag}
                    </span>
                    <ArrowRight
                      className={`w-3 h-3 transition-transform ${
                        isActive ? 'text-[#26b65a] translate-x-0.5' : 'text-white/25'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
