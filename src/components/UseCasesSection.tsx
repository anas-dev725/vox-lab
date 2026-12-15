import React from 'react'
import { ArrowUpRight } from 'lucide-react'

interface ProjectCard {
  industry: string
  location: string
  title: string
  description: string
  metrics: string[]
  stack: string[]
  href: string
  ctaLabel: string
}

const PROJECTS: ProjectCard[] = [
  {
    industry: 'Home Services',
    location: 'Austin, TX · Ufound Mechanical',
    title: 'Inbound Dispatch Voice Agent',
    description:
      'Picks up every service call, diagnoses HVAC, plumbing, or electrical issues, checks technician drive times, and queues verified dispatch slots.',
    metrics: ['<400ms latency', '15-min route cap', '+30% booking density'],
    stack: ['Retell AI', 'Make.com', 'Google Calendar', 'OSRM'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/inbound-dispatch-voice-agent',
    ctaLabel: 'View Case Study',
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
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Emergency Trades',
    location: 'Toronto, Canada · Apex Dispatch',
    title: '24/7 Emergency Trade Dispatcher',
    description:
      'Detects urgent hazards like burst pipes immediately, guides callers through safety shutoff steps, confirms the diagnostic fee, and books a tech.',
    metrics: ['<2s booking', 'Live hazard triage', '$99 CAD fee agreed'],
    stack: ['Retell AI', 'Cal.com', 'Twilio', 'Deepgram', 'n8n'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/247-emergency-trade-dispatcher-agent',
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Real Estate',
    location: 'Dubai, UAE · Nordic Living',
    title: 'Multilingual Real Estate Voice Agent',
    description:
      'Qualifies property buyers across English, Arabic, and Hindi, captures preferences, and books property viewings straight into the team calendar.',
    metrics: ['<800ms response', '4.2x viewings booked', 'EN · AR · HI'],
    stack: ['Retell AI', 'ElevenLabs', 'Supabase', 'Cal.com', 'n8n'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/multilingual-real-estate-voice-agent',
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Healthcare',
    location: 'Northside Family Health',
    title: 'Healthcare Voice Agent (MediVoice)',
    description:
      'HIPAA-logged clinic receptionist that answers patient questions, screens symptoms, and schedules doctor appointments 24/7.',
    metrics: ['<1s pickup', '24/7 clinic coverage', '15+ hrs/wk saved'],
    stack: ['ElevenLabs', 'Twilio', 'n8n', 'Calendly'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/healthcare-voice-agent',
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Outbound Sales',
    location: 'Apex Outbound SDR',
    title: 'Lead-Generation Voice Agent',
    description:
      'Calls new inbound leads in under a second, qualifies prospects naturally, and updates pipeline stages and call logs inside your CRM.',
    metrics: ['<1s trigger', '98% faster follow-up', 'CRM auto-sync'],
    stack: ['Vapi', 'ElevenLabs', 'HubSpot', 'Salesforce'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/leadgeneration-voice-agent',
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Real Estate Inbound',
    location: 'Downtown Dubai Advisory',
    title: 'Property Inbound Voice Agent',
    description:
      'Answers incoming buyer inquiries, captures location and budget requirements, matches available apartments, and schedules viewings.',
    metrics: ['24/7 inbound', 'Instant lead profile', '15+ hrs/wk saved'],
    stack: ['Vapi', 'Twilio', 'n8n', 'Supabase'],
    href: 'https://muhammad-anas-ai-engineer.vercel.app/#/project/property-inbound-voice-agent',
    ctaLabel: 'View Case Study',
  },
  {
    industry: 'Voice SaaS',
    location: 'Live Web App · Real Estate CRM',
    title: 'Keystone AI Call Desk',
    description:
      'Full-stack brokerage CRM with a built-in browser call desk—supporting inbound/outbound calling, live transcription, recording, and sentiment tracking.',
    metrics: ['In-app calling', 'Live transcripts', 'Sentiment AI'],
    stack: ['React', 'TypeScript', 'Supabase', 'Twilio Voice SDK'],
    href: 'https://keystone-ai-beta.vercel.app/',
    ctaLabel: 'Open Live App',
  },
]

export function UseCasesSection() {
  return (
    <section id="projects" className="section-container py-20 sm:py-28">
      <div className="max-w-2xl mb-12">
        <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
          Featured Voice Agents
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
          Real voice agents built for real industries
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PROJECTS.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="group rounded-2xl border border-white/[0.06] bg-[#0a0a0a] p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-[#26b65a]/40 hover:bg-[#0f0f0f] transition-all duration-200"
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center rounded-full bg-[#26b65a]/12 border border-[#26b65a]/30 px-3 py-1 text-[11px] font-mono font-semibold text-[#26b65a]">
                  {project.industry}
                </span>
                <span className="text-[11px] font-mono text-white/40 truncate">
                  {project.location}
                </span>
              </div>

              <h3 className="font-heading text-xl font-bold text-white tracking-tight group-hover:text-[#26b65a] transition-colors flex items-center justify-between gap-2">
                <span>{project.title}</span>
                <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#26b65a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
              </h3>

              <p className="mt-2.5 text-sm text-[#888888] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.05]">
              {/* Metrics */}
              <div className="flex flex-wrap gap-1.5">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-md bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 text-[11px] font-mono text-white/85"
                  >
                    {m}
                  </span>
                ))}
              </div>

              {/* Stack + CTA */}
              <div className="flex items-center justify-between gap-3 text-[11px] font-mono text-white/40">
                <span className="truncate">{project.stack.join(' · ')}</span>
                <span className="text-white/70 group-hover:text-white shrink-0">
                  {project.ctaLabel} →
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
