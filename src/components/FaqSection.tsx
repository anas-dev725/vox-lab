import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    q: 'Will the AI voice sound robotic to my customers?',
    a: 'No. Every Vox Lab agent uses natural neural voices (ElevenLabs / Retell / Vapi) with sub-second response times, natural turn-taking, and custom pacing so callers feel like they are speaking with a helpful front-desk coordinator.',
  },
  {
    q: 'What happens if a caller has an emergency or a complex request?',
    a: 'Agents are built with strict safety guardrails. For urgent situations (like burst pipes or gas leaks), they immediately pause standard intake to give containment steps and dispatch fast—or cleanly hand off to a human team member when needed.',
  },
  {
    q: 'Can it connect to my existing calendar or CRM?',
    a: 'Yes. Agents sync directly with Google Calendar, Cal.com, Calendly, Airtable, HubSpot, Salesforce, and Supabase—so bookings, lead notes, and call summaries appear automatically.',
  },
  {
    q: 'What languages can the voice agents speak?',
    a: 'Agents can run in English as well as bilingual or trilingual setups—including Danish & English (hospitality) and English, Arabic & Hindi (real estate), with automatic language switching.',
  },
  {
    q: 'How fast can a custom voice agent go live?',
    a: 'Most single-industry reception or lead-qualification agents can be scoped, tested with real call scenarios, and connected to your phone line and calendar within 1 to 2 weeks.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="section-container py-20 sm:py-28">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white mb-10">
          Common questions, clear answers
        </h2>

        <div className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-heading text-base sm:text-lg font-semibold text-white group-hover:text-white/90 transition-colors">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-white/45 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#26b65a]' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 pb-5'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm sm:text-[15px] text-[#888888] leading-relaxed pr-8">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
