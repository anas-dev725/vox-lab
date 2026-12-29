import React, { useRef, useState } from 'react'
import {
  AlertTriangle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  MessageSquare,
  RotateCcw,
  UserRound,
} from 'lucide-react'
import { Reveal } from './Reveal'

interface MomentItem {
  id: string
  label: string
  eyebrow: string
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  image: string
  asks: [string, string, string]
  icon: React.ComponentType<{ className?: string }>
}

const MOMENTS: MomentItem[] = [
  {
    id: 'first-question',
    label: 'First-time caller',
    eyebrow: 'Answer · Check · Book',
    title: 'Answered in under a second, in their language',
    description:
      'Your AI picks up 24/7, checks live calendar availability, and locks the booking before they call a competitor.',
    ctaLabel: 'Hear live voices',
    ctaHref: '#ai-team',
    image: '/images/moments/moment-1.jpg',
    asks: [
      'Do you have a table for 4 tonight?',
      'Can I book an AC check tomorrow?',
      'Are you open on Sunday?',
    ],
    icon: MessageSquare,
  },
  {
    id: 'urgent',
    label: 'Urgent or upset',
    eyebrow: 'Triage · Route · Dispatch',
    title: 'Calm triage when something goes wrong',
    description:
      'Detects urgency in real time, gives immediate safety guidance, and dispatches the closest available technician.',
    ctaLabel: 'See dispatch case study',
    ctaHref: '#projects',
    image: '/images/moments/moment-2.jpg',
    asks: [
      'Water is leaking under my sink!',
      'My AC blew warm air all night.',
      'I need someone here today.',
    ],
    icon: AlertTriangle,
  },
  {
    id: 'needs-person',
    label: 'Needs a person',
    eyebrow: 'Brief · Transfer · Resolve',
    title: 'Handed over with the full story',
    description:
      'When human judgment matters, Vox Lab transfers the call live with an instant summary so callers never repeat themselves.',
    ctaLabel: 'Book a walkthrough',
    ctaHref: '/demo',
    image: '/images/moments/moment-3.jpg',
    asks: [
      'Can I speak to the manager?',
      'I need a custom commercial quote.',
      "Transfer me to Dr. Patel's desk.",
    ],
    icon: UserRound,
  },
  {
    id: 'comes-back',
    label: 'Repeat caller',
    eyebrow: 'Recall · Update · Confirm',
    title: 'Recognised, never re-asked',
    description:
      'Weeks later on phone or WhatsApp, the agent pulls up their past job, address, and preferences automatically.',
    ctaLabel: 'See how it works',
    ctaHref: '#walkthrough',
    image: '/images/moments/moment-4.jpg',
    asks: [
      'Same address as last month.',
      'Did my technician confirm 2 PM?',
      'Can we move it to Friday?',
    ],
    icon: RotateCcw,
  },
  {
    id: 'reach-out',
    label: 'You reach out first',
    eyebrow: 'Call Back · Qualify · Sync',
    title: 'Outbound speed-to-lead in <1 second',
    description:
      'The moment a lead submits a form, your agent calls them back, qualifies intent, and syncs notes straight to your CRM.',
    ctaLabel: 'Hear Nora live',
    ctaHref: '#ai-team',
    image: '/images/moments/moment-5.jpg',
    asks: [
      'I just submitted your quote form!',
      'Can we move my slot to 11 AM?',
      'Send me the viewing details.',
    ],
    icon: Megaphone,
  },
]

export function VoiceUseCasesSection({
  onNavigate,
}: {
  onNavigate?: (path: string) => void
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobileIndex, setMobileIndex] = useState(0)
  const carouselRef = useRef<HTMLDivElement | null>(null)

  const scrollToMobileCard = (idx: number) => {
    const clamped = Math.max(0, Math.min(MOMENTS.length - 1, idx))
    setMobileIndex(clamped)
    const el = carouselRef.current
    if (!el) return
    const child = el.children[clamped] as HTMLElement | undefined
    if (child) {
      el.scrollTo({
        left: child.offsetLeft - 16,
        behavior: 'smooth',
      })
    }
  }

  const handleCarouselScroll = () => {
    const el = carouselRef.current
    if (!el) return
    const first = el.children[0] as HTMLElement | undefined
    if (!first) return
    const step = first.offsetWidth + 12
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step)
      setMobileIndex(Math.max(0, Math.min(MOMENTS.length - 1, idx)))
    }
  }

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith('/') && onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <section id="use-cases" className="section-container py-20 sm:py-28">
      <Reveal>
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
            Full Call Lifecycle
          </div>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white leading-[1.05]">
            Every call moment, handled.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed max-w-2xl">
            A customer relationship comes down to a handful of critical calls. Vox Lab
            makes sure every one ends with a booked job, a clear answer, or a warm handoff.
          </p>
        </div>
      </Reveal>

      {/* Desktop: 1+4 Expanding Accordion | Mobile: Horizontal Snap Carousel */}
      <Reveal delayMs={100}>
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          role="tablist"
          aria-label="Moments in a customer call lifecycle"
          className="flex md:gap-[10px] gap-3 md:h-[480px] overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {MOMENTS.map((item, idx) => {
            const isOn = idx === activeIndex
            const Icon = item.icon

            return (
              <div
                key={item.id}
                role="tab"
                tabIndex={0}
                aria-selected={isOn}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveIndex(idx)
                  }
                }}
                className={`group relative overflow-hidden rounded-[18px] bg-[#070c09] border border-white/[0.08] text-white select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#26b65a]
                  flex-[0_0_82vw] max-w-[330px] md:max-w-none h-[410px] md:h-full snap-start md:snap-align-none
                  transition-none md:transition-[flex] md:duration-[750ms] md:ease-[cubic-bezier(0.65,0,0.35,1)]
                  ${
                    isOn
                      ? 'md:flex-[4.6_1_0] md:cursor-default border-white/[0.14]'
                      : 'md:flex-[1_1_0] cursor-pointer hover:border-[#26b65a]/40'
                  }`}
              >
                {/* Background Photo */}
                <img
                  src={item.image}
                  alt={item.label}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-[750ms] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isOn
                      ? 'saturate-95 brightness-90 scale-100'
                      : 'saturate-95 brightness-90 md:saturate-50 md:brightness-[0.62] md:group-hover:brightness-[0.75]'
                  }`}
                />

                {/* Gradient Scrim */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isOn ? 'opacity-100' : 'opacity-100 md:opacity-75'
                  }`}
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(5,10,7,0.42) 0%, rgba(5,10,7,0.18) 38%, rgba(5,10,7,0.9) 100%)',
                  }}
                />

                {/* Top-Left Icon Badge + Active Label */}
                <div className="absolute top-[18px] left-[18px] right-[18px] flex items-center gap-2.5 z-10">
                  <span
                    className={`w-9 h-9 rounded-[10px] border backdrop-blur-md grid place-items-center shrink-0 transition-colors ${
                      isOn
                        ? 'bg-[#26b65a]/25 border-[#26b65a]/45 text-white'
                        : 'bg-white/15 border-white/25 text-white/90'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span
                    className={`text-[13.5px] font-semibold whitespace-nowrap transition-opacity duration-300 ${
                      isOn
                        ? 'opacity-100 md:delay-300'
                        : 'opacity-100 md:opacity-0 md:pointer-events-none'
                    }`}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Top-Right Floating Question Pills (Desktop Expanded Only) */}
                <div
                  aria-hidden="true"
                  className={`hidden lg:flex flex-col items-end gap-2 absolute top-6 right-6 w-[290px] max-w-[46%] z-10 transition-all duration-500 ${
                    isOn
                      ? 'opacity-100 translate-y-0 delay-350'
                      : 'opacity-0 -translate-y-2 pointer-events-none'
                  }`}
                >
                  {item.asks.map((ask) => (
                    <span
                      key={ask}
                      className="rounded-[14px_14px_4px_14px] bg-white/95 text-[#0a0f0c] px-3.5 py-2 text-[13px] font-medium leading-snug shadow-[0_10px_24px_-10px_rgba(0,0,0,0.65)]"
                    >
                      {ask}
                    </span>
                  ))}
                </div>

                {/* Collapsed Vertical Rotated Label (Desktop Collapsed Only) */}
                <span
                  aria-hidden="true"
                  className={`hidden md:block absolute bottom-[22px] left-1/2 -translate-x-1/2 rotate-180 [writing-mode:vertical-rl] whitespace-nowrap text-[14px] font-semibold tracking-[0.02em] text-white/90 z-10 transition-opacity duration-300 ${
                    isOn ? 'opacity-0 pointer-events-none' : 'opacity-100 delay-300'
                  }`}
                >
                  {item.label}
                </span>

                {/* Bottom-Left Copy Block */}
                <div
                  className={`absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6 md:w-[min(480px,calc(100%-48px))] flex flex-col gap-2 z-10 transition-all duration-500 ${
                    isOn
                      ? 'opacity-100 translate-y-0 md:delay-300'
                      : 'opacity-100 translate-y-0 md:opacity-0 md:translate-y-2.5 md:pointer-events-none'
                  }`}
                >
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#26b65a]">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-heading text-xl sm:text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white drop-shadow-sm">
                    {item.title}
                  </h3>
                  <p className="text-[13.5px] sm:text-[15px] leading-relaxed text-white/85">
                    {item.description}
                  </p>
                  <div className="pt-1">
                    <a
                      href={item.ctaHref}
                      onClick={(e) => {
                        e.stopPropagation()
                        handleLinkClick(e, item.ctaHref)
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/60 hover:border-[#26b65a] hover:text-[#26b65a] pb-0.5 transition-colors"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile-only Swipe Controls: < • • • • • > */}
        <div className="flex md:hidden items-center justify-center gap-4 mt-2">
          <button
            type="button"
            onClick={() => scrollToMobileCard(mobileIndex - 1)}
            disabled={mobileIndex === 0}
            aria-label="Previous moment"
            className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-30 flex items-center justify-center text-white/80 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {MOMENTS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => scrollToMobileCard(idx)}
                aria-label={`Go to ${m.label}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === mobileIndex
                    ? 'w-6 bg-[#26b65a]'
                    : 'w-2 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToMobileCard(mobileIndex + 1)}
            disabled={mobileIndex === MOMENTS.length - 1}
            aria-label="Next moment"
            className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] disabled:opacity-30 flex items-center justify-center text-white/80 transition-colors cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </Reveal>
    </section>
  )
}
