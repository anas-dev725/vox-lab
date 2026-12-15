import React from 'react'
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, PhoneCall, Globe } from 'lucide-react'
import { Reveal } from './Reveal'

interface FeaturedCaseStudy {
  industry: string
  location: string
  title: string
  description: string
  metrics: string[]
  stack: string[]
  href: string
  diagonalOffset: string
  preview: React.ReactNode
}

const FEATURED_CASES: FeaturedCaseStudy[] = [
  {
    industry: 'Home Services',
    location: 'Austin, TX · Ufound Mechanical',
    title: 'Inbound Dispatch Voice Agent',
    description:
      'Picks up every service call in under 400ms, diagnoses HVAC, plumbing, or electrical issues, checks technician road drive times, and queues verified dispatch slots.',
    metrics: ['<400ms latency', '15-min route cap', '+30% booking density'],
    stack: ['Retell AI', 'Make.com', 'Google Calendar', 'OSRM'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/inbound-dispatch-voice-agent',
    diagonalOffset: 'lg:-translate-x-4',
    preview: (
      <div className="rounded-xl bg-[#111111] border border-white/[0.08] p-4 sm:p-5 space-y-3 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#26b65a]">
            <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
            LIVE DISPATCH TRIAGE
          </span>
          <span className="text-white/40">Austin, TX</span>
        </div>

        <div className="rounded-lg bg-black/50 border border-white/[0.06] p-3 space-y-2">
          <div className="flex items-center gap-2 text-xs text-white font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#26b65a]" />
            <span>2410 S Congress Ave · HVAC Condenser</span>
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono text-white/55">
            <span>Closest Tech: 11.4 min drive</span>
            <span className="text-[#26b65a]">Under 15m cap</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-[#26b65a]/10 border border-[#26b65a]/30 px-3 py-2 text-xs">
          <span className="text-white/90 font-medium">Wed · 10:00 AM – 12:00 PM</span>
          <span className="inline-flex items-center gap-1 font-mono text-[#26b65a]">
            <CheckCircle2 className="w-3.5 h-3.5" /> Queued
          </span>
        </div>
      </div>
    ),
  },
  {
    industry: 'Hospitality',
    location: 'Copenhagen, Denmark · Sonder',
    title: 'AI Booking Voice Receptionist',
    description:
      'Answers restaurant calls 24/7 in Danish and English, checks live table availability, answers menu & parking questions, and sends instant SMS confirmations.',
    metrics: ['0 missed calls', '93% CSAT', '14 hrs/wk saved'],
    stack: ['Retell AI', 'Deepgram', 'ElevenLabs', 'n8n', 'Airtable'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/ai-booking-voice-receptionist-for-restaurants',
    diagonalOffset: 'lg:translate-x-4',
    preview: (
      <div className="rounded-xl bg-[#111111] border border-white/[0.08] p-4 sm:p-5 space-y-3 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#26b65a]">
            <PhoneCall className="w-3.5 h-3.5" />
            BILINGUAL DA / EN
          </span>
          <span className="text-white/40">0 Missed Calls</span>
        </div>

        <div className="space-y-2 text-xs">
          <div className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-3 py-2 text-white/85">
            “Table for 4 tonight at 7:30 PM? Also, is parking nearby?”
          </div>
          <div className="rounded-lg bg-[#26b65a] px-3 py-2 text-white font-medium ml-4">
            Table #12 confirmed! Underground parking is 2 mins away—SMS sent.
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] font-mono text-white/50 pt-1">
          <span>Airtable + Calendar Synced</span>
          <span className="text-[#26b65a]">93% CSAT</span>
        </div>
      </div>
    ),
  },
  {
    industry: 'Real Estate',
    location: 'Dubai, UAE · Nordic Living',
    title: 'Multilingual Real Estate Voice Agent',
    description:
      'Qualifies property buyers across English, Arabic, and Hindi in under 800ms, extracts budget and community criteria, and books viewings straight to Cal.com.',
    metrics: ['<800ms response', '4.2x viewings booked', 'EN · AR · HI'],
    stack: ['Retell AI', 'ElevenLabs', 'Supabase', 'Cal.com', 'n8n'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/multilingual-real-estate-voice-agent',
    diagonalOffset: 'lg:-translate-x-4',
    preview: (
      <div className="rounded-xl bg-[#111111] border border-white/[0.08] p-4 sm:p-5 space-y-3 h-full flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#26b65a]">
            <Globe className="w-3.5 h-3.5" />
            TRILINGUAL EN · AR · HI
          </span>
          <span className="text-white/40">&lt;800ms</span>
        </div>

        <div className="rounded-lg bg-black/50 border border-white/[0.06] p-3 space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span className="text-white/45">Community</span>
            <span className="font-mono text-white">Dubai Marina · 2BR</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/45">Budget</span>
            <span className="font-mono text-white">2.8M AED</span>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-[#26b65a]/10 border border-[#26b65a]/30 px-3 py-2 text-xs">
          <span className="text-white/90 font-medium">Tomorrow · 4:00 PM GST</span>
          <span className="font-mono text-[#26b65a]">4.2x Viewings</span>
        </div>
      </div>
    ),
  },
]

export function UseCasesSection() {
  return (
    <section id="projects" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
            Featured Case Studies
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
            Real voice agents built for real industries
          </h2>
        </div>
      </Reveal>

      {/* 3 Diagonal Split Feature Cards: Left Preview + Right Content */}
      <div className="space-y-6">
        {FEATURED_CASES.map((project, idx) => (
          <Reveal key={project.title} delayMs={idx * 90}>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`group block rounded-2xl border border-white/[0.07] bg-[#0a0a0a] p-5 sm:p-7 hover:border-[#26b65a]/45 hover:bg-[#0f0f0f] transition-all duration-300 shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${project.diagonalOffset}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                {/* Left Side: Live UI Preview */}
                <div className="lg:col-span-5">{project.preview}</div>

                {/* Right Side: Story, Metrics & CTA */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center rounded-full bg-[#26b65a]/12 border border-[#26b65a]/30 px-3 py-1 text-[11px] font-mono font-semibold text-[#26b65a]">
                        {project.industry}
                      </span>
                      <span className="text-xs font-mono text-white/40">
                        {project.location}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[#26b65a] transition-colors flex items-center justify-between gap-3">
                      <span>{project.title}</span>
                      <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-[#26b65a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#888888] leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                    <div className="flex flex-wrap gap-2">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="rounded-md bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 text-xs font-mono text-white/90"
                        >
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between gap-3 text-xs font-mono text-white/45">
                      <span className="truncate">{project.stack.join(' · ')}</span>
                      <span className="text-white/80 group-hover:text-[#26b65a] shrink-0">
                        View Case Study →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Link to all 7 voice agents */}
      <Reveal delayMs={150}>
        <div className="mt-10 flex justify-center">
          <a
            href="https://muhammad-anas-ai-engineer.vercel.app/#/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.1] px-6 py-3 font-heading text-sm font-bold text-white transition-all active:scale-[0.97]"
          >
            <span>Explore all 7 voice agents on my portfolio</span>
            <ArrowRight className="w-4 h-4 text-[#26b65a] transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </section>
  )
}
