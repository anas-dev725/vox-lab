import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Pause, Phone, Play, MessageSquare } from 'lucide-react'
import {
  MascotHappy,
  MascotLaptop,
  MascotTea,
  MascotUnsure,
} from './IconsAndMascots'
import { PromptSwitcher } from './PromptSwitcher'

type DemoMode = 'call' | 'message'
type IndustryKey = 'home' | 'restaurant' | 'emergency' | 'realestate' | 'healthcare'

const INDUSTRY_DEMOS: Record<
  IndustryKey,
  {
    label: string
    liveBadge: string
    callTranscript: string
    smsOutgoing1: string
    smsIncoming: string
    smsOutgoing2: string
    voiceDuration: string
    threadLayout: 'vn-then-text' | 'text-then-vn' | 'vn-only'
  }
> = {
  home: {
    label: 'Home Services',
    liveBadge: 'SUMMIT MECHANICAL · AUSTIN · <400MS',
    callTranscript:
      '“Our closest HVAC tech is 11 minutes away. Would 10:00 AM to 12:00 PM tomorrow work?”',
    smsOutgoing1:
      'Hi! Your HVAC diagnostic is booked for tomorrow, 10:00 AM - 12:00 PM at 2410 S Congress Ave.',
    smsIncoming: 'Also, will the tech text before arriving?',
    smsOutgoing2:
      "Yes, leaving the side gate unlocked works great. You'll also get an automated text 15 mins before arrival.",
    voiceDuration: '00:05',
    threadLayout: 'vn-then-text',
  },
  restaurant: {
    label: 'Restaurant',
    liveBadge: 'SONDER · COPENHAGEN · DA / EN',
    callTranscript:
      '“We have a quiet corner table for 4 at 7:30 PM tonight. Shall I confirm it for you?”',
    smsOutgoing1:
      'Table for 4 confirmed tonight at 7:30 PM at Sonder Copenhagen. Reply if you need directions!',
    smsIncoming: 'Is there any parking nearby?',
    smsOutgoing2:
      'Underground parking is 2 mins away on Bredgade 42, and we noted the gluten-free menu for tonight!',
    voiceDuration: '00:04',
    threadLayout: 'text-then-vn',
  },
  emergency: {
    label: 'Emergency',
    liveBadge: 'APEX DISPATCH · TORONTO · <2S BOOKING',
    callTranscript:
      '“Shut off the main water valve under the stairs first. Our emergency plumber is locked in.”',
    smsOutgoing1:
      'Emergency plumber dispatched to your address. Main valve shutoff confirmed. ETA: 25 mins.',
    smsIncoming: '',
    smsOutgoing2:
      "Glad the water stopped! Our technician is on the way and will call when he's 5 minutes out.",
    voiceDuration: '00:06',
    threadLayout: 'vn-only',
  },
  realestate: {
    label: 'Real Estate',
    liveBadge: 'NORDIC LIVING · DUBAI · EN / AR / HI',
    callTranscript:
      '“I’ve matched 3 waterfront 2-bedroom apartments in your budget. Want to view tomorrow at 4 PM?”',
    smsOutgoing1:
      'Your Marina viewing with Nordic Living is confirmed for tomorrow at 4:00 PM.',
    smsIncoming: 'Where should I meet the advisor?',
    smsOutgoing2:
      'Sent the building pin and advisor contact to your calendar, along with all 3 floor plans!',
    voiceDuration: '00:04',
    threadLayout: 'text-then-vn',
  },
  healthcare: {
    label: 'Medical Clinic',
    liveBadge: 'NORTHSIDE HEALTH · HIPAA LOGGED',
    callTranscript:
      '“Dr. Patel has an opening tomorrow at 9:30 AM. I can reserve that visit for you now.”',
    smsOutgoing1:
      'Appointment confirmed with Dr. Patel tomorrow at 9:30 AM at Northside Family Health.',
    smsIncoming: '',
    smsOutgoing2:
      'Yes, please bring your previous lab results along with your photo ID and insurance card 10 mins prior.',
    voiceDuration: '00:04',
    threadLayout: 'vn-only',
  },
}

const WAVE_BARS = Array.from({ length: 44 }, (_, i) => {
  const center = 21.5
  const dist = Math.abs(i - center) / center
  const baseHeight = Math.min(
    96,
    Math.max(16, Math.round((1 - dist * 0.72) * 78 + ((i * 19) % 18)))
  )
  const color =
    i % 5 === 0
      ? 'bg-emerald-400/90'
      : i % 2 === 0
        ? 'bg-[#26b65a]'
        : 'bg-white/85'
  const dur = `${(0.9 + ((i * 7) % 10) * 0.08).toFixed(2)}s`
  const delay = `${(((i * 3) % 12) * -0.11).toFixed(2)}s`
  return { baseHeight, color, dur, delay }
})

const AUDIO_NOTE_BARS = [
  24, 42, 30, 58, 76, 44, 65, 88, 52, 70, 95, 60, 48, 82, 66, 38, 72, 90, 54,
  40, 62, 84, 50, 32, 46, 28,
]

const formatAudioTime = (secs: number) => {
  if (!Number.isFinite(secs) || secs < 0) return '00:00'
  const total = Math.max(1, Math.round(secs))
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function HeroSection() {
  const [demoMode, setDemoMode] = useState<DemoMode>('call')
  const [industry, setIndustry] = useState<IndustryKey>('home')
  const [playingVoiceNote, setPlayingVoiceNote] = useState(false)
  const [voiceNoteDuration, setVoiceNoteDuration] = useState<string | null>(null)
  const [voiceNoteElapsed, setVoiceNoteElapsed] = useState<number | null>(null)
  const [msgStep, setMsgStep] = useState(1)
  const voiceNoteRef = useRef<HTMLAudioElement | null>(null)

  const stopVoiceNote = () => {
    if (voiceNoteRef.current) {
      voiceNoteRef.current.pause()
      voiceNoteRef.current = null
    }
    setPlayingVoiceNote(false)
    setVoiceNoteElapsed(null)
  }

  useEffect(() => {
    stopVoiceNote()
    setVoiceNoteDuration(null)
    const probe = new Audio(`/audio/notes/${industry}.mp3`)
    probe.preload = 'metadata'
    const onMeta = () => {
      if (Number.isFinite(probe.duration) && probe.duration > 0) {
        setVoiceNoteDuration(formatAudioTime(probe.duration))
      }
    }
    probe.addEventListener('loadedmetadata', onMeta)
    return () => {
      probe.removeEventListener('loadedmetadata', onMeta)
    }
  }, [industry])

  useEffect(() => {
    stopVoiceNote()
  }, [demoMode])

  useEffect(() => {
    if (demoMode !== 'message') {
      setMsgStep(1)
      return
    }
    setMsgStep(1)
    const layout = INDUSTRY_DEMOS[industry].threadLayout
    const timers: ReturnType<typeof setTimeout>[] =
      layout === 'vn-only'
        ? [
            setTimeout(() => setMsgStep(2), 450),
            setTimeout(() => setMsgStep(3), 1050),
            setTimeout(() => setMsgStep(4), 1750),
          ]
        : [
            setTimeout(() => setMsgStep(2), 450),
            setTimeout(() => setMsgStep(3), 1050),
            setTimeout(() => setMsgStep(4), 1650),
            setTimeout(() => setMsgStep(5), 2300),
          ]
    return () => timers.forEach(clearTimeout)
  }, [industry, demoMode])

  useEffect(() => {
    return () => {
      if (voiceNoteRef.current) {
        voiceNoteRef.current.pause()
        voiceNoteRef.current = null
      }
    }
  }, [])

  const handleToggleVoiceNote = () => {
    if (playingVoiceNote) {
      stopVoiceNote()
      return
    }
    stopVoiceNote()
    setPlayingVoiceNote(true)
    setVoiceNoteElapsed(0)
    const audio = new Audio(`/audio/notes/${industry}.mp3`)
    voiceNoteRef.current = audio
    audio.onloadedmetadata = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setVoiceNoteDuration(formatAudioTime(audio.duration))
      }
    }
    audio.ontimeupdate = () => {
      setVoiceNoteElapsed(Math.floor(audio.currentTime))
    }
    audio.onended = () => {
      setPlayingVoiceNote(false)
      setVoiceNoteElapsed(null)
    }
    audio.onerror = () => {
      setPlayingVoiceNote(false)
      setVoiceNoteElapsed(null)
    }
    audio.play().catch(() => {
      setPlayingVoiceNote(false)
      setVoiceNoteElapsed(null)
    })
  }

  const current = INDUSTRY_DEMOS[industry]

  return (
    <>
      <section
        aria-label="Vox Lab hero"
        className="relative overflow-hidden pt-6 sm:pt-10 pb-16 sm:pb-24"
      >
        {/* Background Grid + Intense Emerald Radial Glow synced to live voice */}
        <style>{`
          @keyframes voxGlowSync {
            0%, 100% { opacity: 0.52; transform: scale(0.96); }
            50% { opacity: 0.9; transform: scale(1.03); }
          }
        `}</style>
        <div className="pointer-events-none absolute inset-0 hero-grid-bg" />
        <div
          className="pointer-events-none absolute inset-x-0 top-[140px] bottom-[-80px] hero-radial-glow"
          style={{
            animation: demoMode === 'call' ? 'voxGlowSync 2.6s ease-in-out infinite' : undefined,
            opacity: demoMode === 'call' ? undefined : 0.45,
          }}
        />

        {/* 4 Rotated Line-Art Mascots at opacity-[0.18] */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            className="hidden md:block absolute top-14 left-[7%] w-24 h-24 text-white opacity-[0.18] animate-float-slow"
            style={{ '--rot': '-14deg' } as React.CSSProperties}
          >
            <MascotUnsure className="w-full h-full" />
          </div>
          <div
            className="hidden md:block absolute top-20 right-[8%] w-24 h-24 text-white opacity-[0.18] animate-float-slow"
            style={{ '--rot': '12deg', animationDelay: '-2s' } as React.CSSProperties}
          >
            <MascotTea className="w-full h-full" />
          </div>
          <div
            className="hidden sm:block absolute bottom-28 left-[5%] w-24 h-24 text-white opacity-[0.18] animate-float-slow"
            style={{ '--rot': '10deg', animationDelay: '-3.5s' } as React.CSSProperties}
          >
            <MascotHappy className="w-full h-full" />
          </div>
          <div
            className="hidden sm:block absolute bottom-24 right-[6%] w-24 h-24 text-white opacity-[0.18] animate-float-slow"
            style={{ '--rot': '-12deg', animationDelay: '-1.2s' } as React.CSSProperties}
          >
            <MascotLaptop className="w-full h-full" />
          </div>
        </div>

        <div className="section-container relative z-10 flex flex-col items-center text-center">
          {/* Studio Badge */}
          <a
            href="#walkthrough"
            className="animate-enter-stagger inline-flex items-center gap-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] px-3.5 py-1.5 text-xs sm:text-[13px] text-white/85 transition-colors mb-7"
            style={{ filter: 'drop-shadow(rgba(4, 21, 10, 0.1) 0px 1px 12px)' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
            <span className="font-medium text-white">Vox Lab</span>
            <span className="text-white/55">· AI Voice Studio by Muhammad Anas</span>
          </a>

          {/* Display Headline */}
          <h1
            className="animate-enter-stagger font-heading font-bold text-white leading-[0.95] tracking-[-0.06em] max-w-4xl"
            style={{
              fontSize: 'clamp(2.5rem, 7.5vw, 5.25rem)',
              animationDelay: '60ms',
            }}
          >
            Voice Agents
            <br />
            That Book For You
          </h1>

          {/* Subheadline */}
          <p
            className="animate-enter-stagger mt-6 max-w-xl text-base sm:text-[17px] text-[#a1a1aa] leading-relaxed"
            style={{ animationDelay: '120ms' }}
          >
            Custom AI voice agents that answer every call, qualify leads, and
            book straight to your calendar 24/7.
          </p>

          {/* Primary CTA + Quick Connect Switcher */}
          <div
            className="animate-enter-stagger mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href="#walkthrough"
              className="group btn-primary-glow inline-flex items-center gap-2 rounded-full min-h-12 px-6 py-3 font-heading text-[15px] font-bold tracking-[-0.01em]"
            >
              <span>See Live Agents</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <PromptSwitcher />
          </div>

          {/* Interactive Industry Agent Demo Card */}
          <div
            className="animate-enter-stagger mt-11 w-full max-w-[700px]"
            style={{ animationDelay: '240ms' }}
          >
            {/* Industry Selector Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mb-3.5">
              {(Object.keys(INDUSTRY_DEMOS) as IndustryKey[]).map((key) => {
                const active = industry === key
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setIndustry(key)}
                    className={`px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      active
                        ? 'bg-[#26b65a]/20 text-[#26b65a] border border-[#26b65a]/45 font-semibold'
                        : 'bg-white/[0.03] text-white/55 border border-white/[0.06] hover:text-white'
                    }`}
                  >
                    {INDUSTRY_DEMOS[key].label}
                  </button>
                )
              })}
            </div>

            <div className="relative rounded-2xl border border-white/[0.1] bg-[#0a0a0a]/80 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.65)] overflow-hidden min-h-[340px] sm:min-h-[370px] flex flex-col justify-between p-5 sm:p-8">
              {demoMode === 'call' ? (
                <div className="relative flex-1 flex flex-col items-center justify-center gap-6">
                  {/* Voice-synced inner emerald aura */}
                  <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <div
                      className="w-72 h-28 rounded-full blur-2xl"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(38,182,90,0.34) 0%, rgba(38,182,90,0.12) 48%, transparent 75%)',
                        animation: 'voxGlowSync 2.6s ease-in-out infinite',
                      }}
                    />
                  </div>

                  {/* Live Call Pill */}
                  <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white/[0.05] border border-white/[0.08] px-3.5 py-1.5 text-xs font-mono text-white/80">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                    <span>{current.liveBadge}</span>
                  </div>

                  {/* Animated Multi-bar Waveform */}
                  <div
                    className="relative z-10 flex items-center justify-center gap-[3px] sm:gap-[5px] h-24 sm:h-28 w-full max-w-lg px-2"
                    aria-label="Animated voice call waveform"
                  >
                    {WAVE_BARS.map((bar, idx) => (
                      <span
                        key={idx}
                        className={`w-[3px] sm:w-[4px] rounded-full origin-center ${bar.color} ${
                          idx % 2 === 0 ? 'animate-hero-wave-fg' : 'animate-hero-wave-bg'
                        }`}
                        style={
                          {
                            height: `${bar.baseHeight}%`,
                            '--wave-dur': bar.dur,
                            '--wave-delay': bar.delay,
                          } as React.CSSProperties
                        }
                      />
                    ))}
                  </div>

                  {/* Live Transcript Caption */}
                  <p className="relative z-10 text-xs sm:text-sm text-white/70 font-mono max-w-lg">
                    {current.callTranscript}
                  </p>
                </div>
              ) : (
                <div
                  key={`thread-${industry}`}
                  className="flex-1 flex flex-col justify-start gap-3 text-left max-w-md mx-auto w-full"
                >
                  <div className="text-center text-[11px] font-mono text-white/40 mb-1">
                    Post-Call Follow-Up · {current.label}
                  </div>

                  {msgStep >= 1 && (
                    <div className="animate-enter-stagger self-end max-w-[85%] rounded-2xl rounded-br-sm bg-[#26b65a] px-4 py-2.5 text-[13px] sm:text-sm text-white leading-snug shadow-sm">
                      {current.smsOutgoing1}
                    </div>
                  )}

                  {current.threadLayout === 'text-then-vn' && msgStep === 2 && (
                    <div
                      aria-label="Customer typing"
                      className="animate-enter-stagger self-start inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-[#0b84fe]/85 px-4 py-3 text-white shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}

                  {current.threadLayout === 'text-then-vn' && current.smsIncoming && msgStep >= 3 && (
                    <div className="animate-enter-stagger self-start max-w-[80%] rounded-2xl rounded-bl-sm bg-[#0b84fe] px-4 py-2 text-[13px] sm:text-sm text-white">
                      {current.smsIncoming}
                    </div>
                  )}

                  {current.threadLayout === 'vn-only' && msgStep === 2 && (
                    <div
                      aria-label="Customer typing"
                      className="animate-enter-stagger self-start inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-[#0b84fe]/85 px-4 py-3 text-white shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}

                  {((current.threadLayout === 'text-then-vn' && msgStep >= 4) ||
                    (current.threadLayout === 'vn-then-text' && msgStep >= 2) ||
                    (current.threadLayout === 'vn-only' && msgStep >= 3)) && (
                    <div className="animate-enter-stagger self-start flex items-center gap-3 rounded-2xl rounded-bl-sm bg-[#0b84fe] px-3.5 py-2.5 text-white shadow-sm">
                      <button
                        type="button"
                        onClick={handleToggleVoiceNote}
                        aria-label={playingVoiceNote ? 'Pause voice note' : 'Play voice note'}
                        className="w-7 h-7 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                      >
                        {playingVoiceNote ? (
                          <Pause className="w-3.5 h-3.5 fill-white" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                        )}
                      </button>
                      <div className="flex items-center gap-[2px] h-7">
                        {AUDIO_NOTE_BARS.map((h, idx) => (
                          <span
                            key={idx}
                            className={`w-[2.5px] rounded-full bg-white/90 ${
                              playingVoiceNote ? 'animate-waveform' : ''
                            }`}
                            style={{
                              height: `${h}%`,
                              animationDelay: `${idx * 0.05}s`,
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-mono text-white/90 ml-1 tabular-nums">
                        {playingVoiceNote && voiceNoteElapsed !== null
                          ? `00:${String(voiceNoteElapsed).padStart(2, '0')}`
                          : voiceNoteDuration ?? current.voiceDuration}
                      </span>
                    </div>
                  )}

                  {current.threadLayout === 'vn-then-text' && msgStep === 3 && (
                    <div
                      aria-label="Customer typing"
                      className="animate-enter-stagger self-start inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-[#0b84fe]/85 px-4 py-3 text-white shadow-sm"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/90 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  )}

                  {current.threadLayout === 'vn-then-text' && current.smsIncoming && msgStep >= 4 && (
                    <div className="animate-enter-stagger self-start max-w-[80%] rounded-2xl rounded-bl-sm bg-[#0b84fe] px-4 py-2 text-[13px] sm:text-sm text-white">
                      {current.smsIncoming}
                    </div>
                  )}

                  {((current.threadLayout === 'vn-only' && msgStep >= 4) ||
                    (current.threadLayout !== 'vn-only' && msgStep >= 5)) && (
                    <div className="animate-enter-stagger self-end max-w-[82%] rounded-2xl rounded-br-sm bg-[#26b65a] px-4 py-2 text-[13px] sm:text-sm text-white shadow-sm">
                      {current.smsOutgoing2}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Floating Pill Toggle: Call | Message */}
            <div className="mt-5 flex justify-center">
              <div className="inline-flex items-center rounded-full bg-[#111111]/90 border border-white/[0.1] p-1 shadow-[0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setDemoMode('call')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-heading font-bold transition-all duration-200 cursor-pointer ${
                    demoMode === 'call'
                      ? 'bg-[#26b65a] text-white shadow-sm'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDemoMode('message')}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-heading font-bold transition-all duration-200 cursor-pointer ${
                    demoMode === 'message'
                      ? 'bg-[#26b65a] text-white shadow-sm'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Message</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-caption */}
      <div className="section-container pb-12 text-center">
        <p className="mx-auto max-w-[52rem] text-sm sm:text-base text-white/70 leading-relaxed">
          <span className="text-white font-medium">Zero missed calls.</span>{' '}
          Instant calendar & CRM booking. Available{' '}
          <span className="text-[#26b65a] font-medium">24/7</span> in English,
          Danish, Arabic & Hindi.
        </p>
      </div>

      {/* Tech Stack Strip */}
      <section
        id="ecosystem"
        aria-label="Powered by modern voice AI stack"
        className="section-container py-12 sm:py-14"
      >
        <p className="text-center text-xs font-mono uppercase tracking-[0.16em] text-white/40 mb-8">
          Powered by industry-leading voice & automation tech
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-nowrap items-center justify-center justify-items-center gap-x-6 xl:gap-x-9 gap-y-5">
          <div className="inline-flex items-center shrink-0 whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity select-none">
            <img
              src="/logos/retell.svg"
              alt="Retell AI"
              className="h-5 w-auto brightness-0 invert"
            />
          </div>

          {[
            { name: 'Vapi', src: '/logos/vapi.svg', iconClass: 'h-5 w-5 rounded-[5px]' },
            { name: 'ElevenLabs', src: '/logos/elevenlabs.svg', iconClass: 'h-4 w-4' },
            { name: 'Deepgram', src: '/logos/deepgram.svg', iconClass: 'h-4 w-4' },
            { name: 'Twilio', src: '/logos/twilio.svg', iconClass: 'h-4 w-4' },
            { name: 'n8n', src: '/logos/n8n.svg', iconClass: 'h-4 w-4' },
          ].map((tech) => (
            <div
              key={tech.name}
              className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap text-white opacity-60 hover:opacity-100 transition-opacity select-none"
            >
              <img src={tech.src} alt="" aria-hidden="true" className={tech.iconClass} />
              <span className="font-heading font-semibold text-sm sm:text-[15px] tracking-tight">
                {tech.name}
              </span>
            </div>
          ))}

          <div className="inline-flex items-center shrink-0 whitespace-nowrap opacity-60 hover:opacity-100 transition-opacity select-none">
            <img src="/logos/caldotcom.svg" alt="Cal.com" className="h-14 w-auto" />
          </div>

          <div className="inline-flex items-center gap-2 shrink-0 whitespace-nowrap text-white opacity-60 hover:opacity-100 transition-opacity select-none">
            <img src="/logos/supabase.svg" alt="" aria-hidden="true" className="h-4 w-4" />
            <span className="font-heading font-semibold text-sm sm:text-[15px] tracking-tight">
              Supabase
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
