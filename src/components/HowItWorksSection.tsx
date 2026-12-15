import React, { useState } from 'react'
import { Check, PhoneCall, MessageSquare, Sparkles, Volume2 } from 'lucide-react'

type StepId = 0 | 1 | 2 | 3

const STEPS = [
  {
    id: 0 as StepId,
    title: 'Get a number',
    desc: 'One API call. US and Canadian numbers, instant.',
  },
  {
    id: 1 as StepId,
    title: 'One webhook',
    desc: 'Voice and messages, same format. One handler.',
  },
  {
    id: 2 as StepId,
    title: 'Respond with text',
    desc: 'Reply with text. We handle the speech.',
  },
  {
    id: 3 as StepId,
    title: 'Ship it',
    desc: 'Your agent is live. Calls in, messages out.',
  },
]

const AGENT_CARDS = [
  { name: 'Reservation Agent', status: 'Table confirmed · 7:30 PM', type: 'Call' },
  { name: 'Pharmacy Agent', status: 'Refill ready for pickup', type: 'SMS' },
  { name: 'Dental Agent', status: 'Appointment moved to Tue', type: 'Call' },
  { name: 'Concierge Agent', status: 'Driver arriving in 4m', type: 'SMS' },
  { name: 'Vet Clinic Agent', status: 'Vaccination record sent', type: 'SMS' },
  { name: 'Tech Support', status: 'Ticket #4091 resolved', type: 'Call' },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState<StepId>(0)

  return (
    <section id="how-it-works" className="section-container py-20 sm:py-28">
      <div className="mb-12">
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
          How it works
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left Interactive Step Tabs */}
        <div role="tablist" aria-label="How it works steps" className="lg:col-span-5 flex flex-col gap-3">
          {STEPS.map((step) => {
            const active = activeStep === step.id
            return (
              <button
                key={step.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveStep(step.id)}
                className={`text-left rounded-2xl p-5 border transition-all duration-200 cursor-pointer ${
                  active
                    ? 'bg-[#0f0f0f] border-[#26b65a]/45 shadow-[0_0_30px_rgba(38,182,90,0.08)]'
                    : 'bg-[#0a0a0a]/60 border-white/[0.06] hover:bg-[#0f0f0f] hover:border-white/[0.12]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center transition-colors ${
                      active
                        ? 'bg-[#26b65a] text-white'
                        : 'bg-white/[0.06] text-white/50'
                    }`}
                  >
                    {step.id + 1}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 pl-9 text-sm text-[#888888] leading-relaxed">
                  {step.desc}
                </p>
              </button>
            )
          })}
        </div>

        {/* Right Visual Preview Card */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.07] bg-[#0a0a0a] p-6 sm:p-8 flex flex-col justify-center min-h-[380px] relative overflow-hidden">
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#26b65a]/10 blur-3xl" />

          {activeStep === 0 && (
            <div className="animate-enter-stagger space-y-4">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <span className="font-mono text-xs text-[#26b65a]">
                  POST /v1/numbers
                </span>
                <span className="rounded-full bg-[#26b65a]/15 border border-[#26b65a]/30 px-2.5 py-0.5 text-[11px] font-mono text-[#26b65a]">
                  200 OK · 142ms
                </span>
              </div>
              <div className="space-y-2.5">
                {[
                  { num: '+1 (415) 555-0142', region: 'San Francisco, CA', selected: true },
                  { num: '+1 (212) 555-0198', region: 'New York, NY', selected: false },
                  { num: '+1 (416) 555-0174', region: 'Toronto, ON', selected: false },
                ].map((item) => (
                  <div
                    key={item.num}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 border ${
                      item.selected
                        ? 'bg-[#26b65a]/10 border-[#26b65a]/40'
                        : 'bg-white/[0.02] border-white/[0.06]'
                    }`}
                  >
                    <div>
                      <div className="font-mono text-sm font-semibold text-white">
                        {item.num}
                      </div>
                      <div className="text-xs text-white/45">{item.region}</div>
                    </div>
                    {item.selected ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#26b65a] px-2.5 py-1 text-[11px] font-mono font-bold text-white">
                        <Check className="w-3 h-3" /> Active
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-white/35">
                        Available
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeStep === 1 && (
            <div className="animate-enter-stagger space-y-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/[0.1] px-3 py-1 font-mono text-xs text-white/90">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  POST /webhook
                </span>
                <span className="text-xs font-mono text-white/40">
                  Unified payload schema
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#26b65a] mb-2">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Voice event</span>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-white/75 overflow-x-auto">
{`{
  "type": "voice.turn",
  "from": "+14155550199",
  "text": "Can we move it to 3pm?",
  "call_id": "call_8f92a"
}`}
                  </pre>
                </div>

                <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-sky-400 mb-2">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Message event</span>
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-white/75 overflow-x-auto">
{`{
  "type": "message.received",
  "from": "+14155550199",
  "text": "Can we move it to 3pm?",
  "msg_id": "msg_3c10b"
}`}
                  </pre>
                </div>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="animate-enter-stagger space-y-5">
              <div className="rounded-xl bg-[#111111] border border-white/[0.06] p-4">
                <div className="flex items-center gap-2 text-xs font-mono text-white/45 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#26b65a]" />
                  <span>Your webhook returns plain JSON</span>
                </div>
                <pre className="font-mono text-xs text-emerald-300">
{`return { "reply": "3pm works! I've updated your calendar." }`}
                </pre>
              </div>

              <div className="flex items-center justify-center gap-3 text-xs font-mono text-white/40">
                <span className="h-px flex-1 bg-white/[0.08]" />
                <span>LOW-LATENCY NEURAL VOICE</span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <div className="rounded-xl bg-[#26b65a]/10 border border-[#26b65a]/30 p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#26b65a] flex items-center justify-center text-white">
                    <Volume2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">
                      Natural speech synthesized
                    </div>
                    <div className="text-xs font-mono text-white/60">
                      Streamed over PSTN · 180ms TTFA
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 h-7">
                  {[40, 75, 55, 95, 65, 85, 45].map((h, idx) => (
                    <span
                      key={idx}
                      className="w-1 rounded-full bg-[#26b65a] animate-waveform"
                      style={{ height: `${h}%`, animationDelay: `${idx * 0.09}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="animate-enter-stagger space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {AGENT_CARDS.map((card) => (
                  <div
                    key={card.name}
                    className="rounded-xl bg-[#111111] border border-white/[0.06] p-3.5 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-xs font-heading font-bold text-white">
                        {card.name}
                      </div>
                      <div className="text-[11px] text-white/50 mt-0.5">
                        {card.status}
                      </div>
                    </div>
                    <span className="rounded-full bg-[#26b65a]/15 px-2 py-0.5 text-[10px] font-mono text-[#26b65a]">
                      {card.type}
                    </span>
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-full border border-white/[0.06] bg-white/[0.02] py-2">
                <div className="flex whitespace-nowrap animate-ticker gap-8 text-[11px] font-mono text-white/45">
                  <span>● Sales Agent · +1 (415) 555-0142</span>
                  <span>● Reservation Agent · +1 (212) 555-0198</span>
                  <span>● Concierge Agent · +1 (310) 555-0114</span>
                  <span>● Dental Agent · +1 (416) 555-0174</span>
                  <span>● Sales Agent · +1 (415) 555-0142</span>
                  <span>● Reservation Agent · +1 (212) 555-0198</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
