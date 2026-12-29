import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, Pause, Play, UserPlus } from 'lucide-react'
import { Reveal } from './Reveal'

interface AgentCardData {
  id: string
  name: string
  role: string
  badge?: string
  sampleLine: string
  pitch: number
  rate: number
  features: [string, string, string]
  ctaLabel: string
  targetHref: string
}

const TEAM_AGENTS: AgentCardData[] = [
  {
    id: 'maya',
    name: 'Maya',
    role: 'AI Receptionist',
    sampleLine:
      "Hi, I'm Maya. When you're busy with guests or closed for the night, I answer every call, check live tables, and book the reservation straight to your calendar.",
    pitch: 1.12,
    rate: 1.02,
    features: ['Answer customer calls', 'Book appointments', 'Transfer urgent calls'],
    ctaLabel: 'See Maya in action',
    targetHref: '#walkthrough',
  },
  {
    id: 'alex',
    name: 'Alex',
    role: 'AI Dispatch Agent',
    sampleLine:
      "Hi, I'm Alex. I diagnose HVAC, plumbing, or electrical issues in under a second, check technician drive times, and lock arrival windows within 15 minutes.",
    pitch: 0.92,
    rate: 1.04,
    features: ['Diagnose trade issues', 'Check 15-min drive times', 'Queue verified slots'],
    ctaLabel: 'See Alex in action',
    targetHref: '#projects',
  },
  {
    id: 'zayd',
    name: 'Zayd',
    role: 'AI Property Advisor',
    sampleLine:
      "Hello, I'm Zayd. I qualify buyer budgets and timelines on the call, match them to your live property inventory, and schedule viewings in one step.",
    pitch: 0.98,
    rate: 1.0,
    features: ['Qualify buyer budgets', 'Match live listings', 'Schedule property tours'],
    ctaLabel: 'See Zayd in action',
    targetHref: '#use-cases',
  },
  {
    id: 'nora',
    name: 'Nora',
    role: 'AI Lead Qualifier',
    badge: 'Live <1s',
    sampleLine:
      "Hi, I'm Nora. The moment a new lead submits a form, I call them back in under a second, qualify their needs, and sync the summary straight to your CRM.",
    pitch: 1.16,
    rate: 1.05,
    features: ['Call leads in under 1s', 'Qualify buyer intent', 'Sync summaries to CRM'],
    ctaLabel: 'See Nora in action',
    targetHref: '#use-cases',
  },
]

function MascotAvatar({ id, isSpeaking }: { id: string; isSpeaking: boolean }) {
  return (
    <div className="relative h-14 w-14 shrink-0">
      {/* Pulsing emerald ring while speaking */}
      {isSpeaking && (
        <span className="absolute -inset-1.5 rounded-full border-2 border-[#26b65a] animate-ping opacity-60" />
      )}
      <div
        className={`relative h-14 w-14 rounded-full overflow-hidden shadow-lg transition-transform duration-300 ${
          isSpeaking ? 'scale-105 ring-2 ring-[#26b65a]' : 'group-hover:scale-105'
        }`}
        style={{
          animation: isSpeaking ? 'voxTalkBob 0.55s ease-in-out infinite' : 'voxIdleBob 3.6s ease-in-out infinite',
        }}
      >
        {id === 'maya' && (
          <svg viewBox="0 0 80 80" className="h-full w-full">
            <defs>
              <radialGradient id="bg-maya" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#ffd1dc" />
                <stop offset="65%" stopColor="#f9a8d4" />
                <stop offset="100%" stopColor="#db2777" />
              </radialGradient>
              <radialGradient id="face-maya" cx="38%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#ff9ebb" />
                <stop offset="65%" stopColor="#f472b6" />
                <stop offset="100%" stopColor="#be185d" />
              </radialGradient>
            </defs>
            <circle cx="40" cy="40" r="40" fill="url(#bg-maya)" />
            {/* Ears */}
            <ellipse cx="26" cy="20" rx="5.5" ry="11" fill="#f472b6" />
            <ellipse cx="54" cy="20" rx="5.5" ry="11" fill="#f472b6" />
            <ellipse cx="26" cy="20" rx="3" ry="7" fill="#fbcfe8" />
            <ellipse cx="54" cy="20" rx="3" ry="7" fill="#fbcfe8" />
            {/* Head */}
            <ellipse cx="40" cy="47" rx="22" ry="20" fill="url(#face-maya)" />
            <ellipse cx="33" cy="36" rx="9" ry="4" fill="#ffffff" opacity="0.22" />
            {/* Headset */}
            <path d="M17 45 C17 26, 63 26, 63 45" fill="none" stroke="#18181b" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="13" y="40" width="6" height="12" rx="3" fill="#27272a" />
            <rect x="61" y="40" width="6" height="12" rx="3" fill="#27272a" />
            <path d="M63 48 Q58 58 46 57" fill="none" stroke="#18181b" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="45" cy="57" r="2.5" fill="#26b65a" />
            {/* Cheeks */}
            <ellipse cx="26" cy="50" rx="4" ry="2.4" fill="#fb7185" opacity="0.65" />
            <ellipse cx="54" cy="50" rx="4" ry="2.4" fill="#fb7185" opacity="0.65" />
            {/* Eyes with blink */}
            <g className="vox-eye">
              <circle cx="32" cy="45" r="3.4" fill="#18181b" />
              <circle cx="33.2" cy="43.8" r="1.2" fill="#ffffff" />
              <circle cx="48" cy="45" r="3.4" fill="#18181b" />
              <circle cx="49.2" cy="43.8" r="1.2" fill="#ffffff" />
            </g>
            {/* Mouth */}
            {isSpeaking ? (
              <ellipse cx="40" cy="53" rx="4.5" ry="3.6" fill="#831843" />
            ) : (
              <path d="M35.5 52 Q40 56 44.5 52" fill="none" stroke="#831843" strokeWidth="2.4" strokeLinecap="round" />
            )}
          </svg>
        )}

        {id === 'alex' && (
          <svg viewBox="0 0 80 80" className="h-full w-full">
            <defs>
              <radialGradient id="bg-alex" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#fef08a" />
                <stop offset="65%" stopColor="#fde047" />
                <stop offset="100%" stopColor="#ca8a04" />
              </radialGradient>
              <radialGradient id="face-alex" cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#fdba74" />
                <stop offset="65%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#c2410c" />
              </radialGradient>
            </defs>
            <circle cx="40" cy="40" r="40" fill="url(#bg-alex)" />
            {/* Body/Head */}
            <ellipse cx="40" cy="48" rx="22" ry="21" fill="url(#face-alex)" />
            <ellipse cx="32" cy="37" rx="8" ry="4" fill="#ffffff" opacity="0.24" />
            {/* Service Cap */}
            <path d="M20 35 C21 20, 59 20, 60 35 Z" fill="#1e293b" />
            <path d="M18 35 Q40 31 64 36 Q40 39 18 35 Z" fill="#0f172a" />
            <circle cx="40" cy="27" r="3" fill="#26b65a" />
            {/* Cheeks */}
            <ellipse cx="26" cy="51" rx="3.8" ry="2.2" fill="#ea580c" opacity="0.55" />
            <ellipse cx="54" cy="51" rx="3.8" ry="2.2" fill="#ea580c" opacity="0.55" />
            {/* Eyes */}
            <g className="vox-eye">
              <circle cx="32" cy="46" r="3.4" fill="#18181b" />
              <circle cx="33.2" cy="44.8" r="1.2" fill="#ffffff" />
              <circle cx="48" cy="46" r="3.4" fill="#18181b" />
              <circle cx="49.2" cy="44.8" r="1.2" fill="#ffffff" />
            </g>
            {/* Mouth */}
            {isSpeaking ? (
              <ellipse cx="40" cy="54" rx="4.5" ry="3.5" fill="#7c2d12" />
            ) : (
              <path d="M35.5 53 Q40 57 44.5 53" fill="none" stroke="#7c2d12" strokeWidth="2.4" strokeLinecap="round" />
            )}
          </svg>
        )}

        {id === 'zayd' && (
          <svg viewBox="0 0 80 80" className="h-full w-full">
            <defs>
              <radialGradient id="bg-zayd" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#d1fae5" />
                <stop offset="65%" stopColor="#a7f3d0" />
                <stop offset="100%" stopColor="#059669" />
              </radialGradient>
              <radialGradient id="face-zayd" cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#5eead4" />
                <stop offset="65%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#0f766e" />
              </radialGradient>
            </defs>
            <circle cx="40" cy="40" r="40" fill="url(#bg-zayd)" />
            {/* Head */}
            <ellipse cx="40" cy="47" rx="22" ry="21" fill="url(#face-zayd)" />
            <ellipse cx="33" cy="34" rx="8" ry="3.5" fill="#ffffff" opacity="0.22" />
            {/* Glasses */}
            <circle cx="32" cy="44" r="7.5" fill="rgba(255,255,255,0.16)" stroke="#0f172a" strokeWidth="2.3" />
            <circle cx="48" cy="44" r="7.5" fill="rgba(255,255,255,0.16)" stroke="#0f172a" strokeWidth="2.3" />
            <line x1="39.5" y1="44" x2="40.5" y2="44" stroke="#0f172a" strokeWidth="2.3" />
            {/* Eyes */}
            <g className="vox-eye">
              <circle cx="32" cy="44" r="2.8" fill="#0f172a" />
              <circle cx="33" cy="43" r="1" fill="#ffffff" />
              <circle cx="48" cy="44" r="2.8" fill="#0f172a" />
              <circle cx="49" cy="43" r="1" fill="#ffffff" />
            </g>
            {/* Bowtie */}
            <path d="M33 64 L40 67 L33 70 Z M47 64 L40 67 L47 70 Z" fill="#0f172a" />
            <circle cx="40" cy="67" r="2" fill="#26b65a" />
            {/* Mouth */}
            {isSpeaking ? (
              <ellipse cx="40" cy="54" rx="4.2" ry="3.2" fill="#134e4a" />
            ) : (
              <path d="M36 53.5 Q40 57 44 53.5" fill="none" stroke="#134e4a" strokeWidth="2.3" strokeLinecap="round" />
            )}
          </svg>
        )}

        {id === 'nora' && (
          <svg viewBox="0 0 80 80" className="h-full w-full">
            <defs>
              <radialGradient id="bg-nora" cx="35%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#dbeafe" />
                <stop offset="65%" stopColor="#bfdbfe" />
                <stop offset="100%" stopColor="#2563eb" />
              </radialGradient>
              <radialGradient id="face-nora" cx="38%" cy="30%" r="72%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="65%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </radialGradient>
            </defs>
            <circle cx="40" cy="40" r="40" fill="url(#bg-nora)" />
            {/* Head */}
            <ellipse cx="40" cy="47" rx="22" ry="21" fill="url(#face-nora)" />
            <ellipse cx="33" cy="34" rx="8" ry="3.5" fill="#ffffff" opacity="0.24" />
            {/* Visor / Accent */}
            <path d="M22 33 C25 22, 55 22, 58 33 Z" fill="#dc2626" />
            <path d="M20 33 Q40 29 60 33" fill="none" stroke="#991b1b" strokeWidth="3" strokeLinecap="round" />
            {/* Cheeks */}
            <ellipse cx="26" cy="51" rx="3.8" ry="2.2" fill="#3b82f6" opacity="0.45" />
            <ellipse cx="54" cy="51" rx="3.8" ry="2.2" fill="#3b82f6" opacity="0.45" />
            {/* Eyes */}
            <g className="vox-eye">
              <circle cx="32" cy="46" r="3.4" fill="#0f172a" />
              <circle cx="33.2" cy="44.8" r="1.2" fill="#ffffff" />
              <circle cx="48" cy="46" r="3.4" fill="#0f172a" />
              <circle cx="49.2" cy="44.8" r="1.2" fill="#ffffff" />
            </g>
            {/* Mouth */}
            {isSpeaking ? (
              <ellipse cx="40" cy="54" rx="4.2" ry="3.4" fill="#1e3a8a" />
            ) : (
              <path d="M35.5 53 Q40 57 44.5 53" fill="none" stroke="#1e3a8a" strokeWidth="2.4" strokeLinecap="round" />
            )}
          </svg>
        )}
      </div>
      {/* Live green status dot */}
      <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full bg-[#26b65a] ring-2 ring-[#0b0b0b]" />
    </div>
  )
}

export function VoiceTeamSection({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [playingId, setPlayingId] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setPlayingId(null)
  }

  useEffect(() => {
    return () => {
      stopPlayback()
    }
  }, [])

  const handleToggleHear = (agent: AgentCardData) => {
    if (playingId === agent.id) {
      stopPlayback()
      return
    }
    stopPlayback()
    setPlayingId(agent.id)

    // Try real MP3 clip first (/audio/<id>.mp3), fallback to Web Speech API
    const audio = new Audio(`/audio/${agent.id}.mp3`)
    audioRef.current = audio

    audio.onended = () => setPlayingId(null)
    audio.onerror = () => {
      audioRef.current = null
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(agent.sampleLine)
        utter.pitch = agent.pitch
        utter.rate = agent.rate
        utter.onend = () => setPlayingId(null)
        utter.onerror = () => setPlayingId(null)
        window.speechSynthesis.speak(utter)
      } else {
        setTimeout(() => setPlayingId(null), 2500)
      }
    }

    audio.play().catch(() => {
      if (audio.onerror) audio.onerror(new Event('error'))
    })
  }

  return (
    <section id="ai-team" className="relative py-20 px-4 sm:px-6 lg:px-8">
      <style>{`
        @keyframes voxIdleBob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        @keyframes voxTalkBob {
          0%, 100% { transform: translateY(0px) scale(1.04); }
          50% { transform: translateY(-2px) scale(1.07); }
        }
        @keyframes voxEqBar {
          0%, 100% { transform: scaleY(0.35); }
          50% { transform: scaleY(1); }
        }
      `}</style>

      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="mb-10">
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#26b65a] mb-3">
              Live Voice Samples
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Hear How Your Agents Sound.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TEAM_AGENTS.map((agent, idx) => {
            const isSpeaking = playingId === agent.id
            return (
              <Reveal key={agent.id} delayMs={idx * 70}>
                <div className="group relative h-full rounded-2xl bg-[#0b0b0b] border border-white/[0.09] hover:border-[#26b65a]/45 p-6 flex flex-col transition-all duration-300 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
                  {agent.badge && (
                    <span className="absolute top-3.5 right-3.5 rounded-full bg-white/[0.06] border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-neutral-300">
                      {agent.badge}
                    </span>
                  )}

                  {/* Mascot + Name/Role */}
                  <div className="flex items-center gap-4 mb-5">
                    <MascotAvatar id={agent.id} isSpeaking={isSpeaking} />
                    <div>
                      <h3 className="text-xl font-semibold text-white leading-tight">{agent.name}</h3>
                      <p className="text-sm text-neutral-400 mt-0.5">{agent.role}</p>
                    </div>
                  </div>

                  {/* Hear Agent / Pause + Live Equalizer */}
                  <button
                    type="button"
                    onClick={() => handleToggleHear(agent)}
                    className={`flex items-center gap-3 w-full py-2.5 px-3 rounded-xl border text-sm font-medium transition-colors ${
                      isSpeaking
                        ? 'bg-[#26b65a]/12 border-[#26b65a]/45 text-white mb-3'
                        : 'bg-white/[0.03] border-white/[0.08] text-neutral-200 hover:bg-white/[0.07] mb-5'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full shrink-0 transition-colors ${
                        isSpeaking
                          ? 'bg-white text-black'
                          : 'border border-white/20 bg-black/40 text-white'
                      }`}
                    >
                      {isSpeaking ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3 w-3 fill-current ml-0.5" />}
                    </span>
                    <span>{isSpeaking ? 'Pause' : `Hear ${agent.name}`}</span>
                    {isSpeaking && (
                      <span className="ml-1 inline-flex items-end gap-0.5 h-4" aria-hidden="true">
                        {[0, 0.15, 0.3, 0.1].map((delay, i) => (
                          <span
                            key={i}
                            className="w-0.5 h-4 rounded-full bg-[#26b65a] origin-bottom"
                            style={{ animation: `voxEqBar 0.65s ease-in-out ${delay}s infinite` }}
                          />
                        ))}
                      </span>
                    )}
                  </button>

                  {/* Live Transcript Box while playing */}
                  {isSpeaking && (
                    <div className="mb-5 rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-sm leading-relaxed text-neutral-200">
                      {agent.sampleLine}
                    </div>
                  )}

                  {/* 3 Checkmarks */}
                  <ul className="space-y-2.5 text-sm text-neutral-300 mb-6">
                    {agent.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-[#26b65a] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Bottom Try Link */}
                  <a
                    href={agent.targetHref}
                    className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#26b65a] transition-colors underline underline-offset-4 decoration-white/25 hover:decoration-[#26b65a]"
                  >
                    <span>{agent.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Dashed Build Your Own AI Agent Banner */}
        <Reveal delayMs={220}>
          <div className="mt-6 rounded-2xl border border-dashed border-white/15 bg-[#0b0b0b]/80 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-11 w-11 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-neutral-300 shrink-0">
                <UserPlus className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Need a Custom Voice Agent Built for Your Business?</h3>
                <p className="text-sm text-neutral-400 mt-0.5">
                  We design, connect, and launch a 24/7 voice agent around your exact calendar, CRM, and call flows.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {['Customer support', 'Appointment booking', 'Dispatch triage', 'After-hours calls'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-neutral-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="/demo"
              onClick={(e) => {
                if (!onNavigate) return
                e.preventDefault()
                onNavigate('/demo')
              }}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26b65a] hover:bg-[#22a350] text-black font-semibold text-sm px-6 py-3 transition-colors shrink-0"
            >
              <span>Get a Custom Agent</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
