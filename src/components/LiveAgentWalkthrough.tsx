import React, { useEffect, useRef, useState } from 'react'
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Phone,
  Play,
  RotateCcw,
  SkipForward,
} from 'lucide-react'

type WalkthroughKey = 'dispatch' | 'restaurant' | 'emergency' | 'realestate' | 'healthcare'

interface Turn {
  speaker: 'agent' | 'caller'
  text: string
  actionTitle: string
  actionDetail: string
  stage: 'listening' | 'intent' | 'lookup' | 'done'
}

interface WalkthroughScenario {
  id: WalkthroughKey
  tabLabel: string
  company: string
  agentName: string
  callerLabel: string
  stack: string
  turns: Turn[]
  summaryTitle: string
  summaryRows: { label: string; value: string }[]
  checks: string[]
  newLog: { title: string; subtitle: string; badge: string }
  pastLogs: { title: string; subtitle: string; badge: string; time: string }[]
}

const SCENARIOS: Record<WalkthroughKey, WalkthroughScenario> = {
  dispatch: {
    id: 'dispatch',
    tabLabel: 'Home Services',
    company: 'Ufound Mechanical · Austin',
    agentName: 'ALEX',
    callerLabel: 'HOMEOWNER',
    stack: 'Retell AI · Make.com · OSRM',
    turns: [
      {
        speaker: 'agent',
        text: 'Thanks for calling Ufound Mechanical in Austin! This is Alex. What can we help you with today?',
        actionTitle: 'Listening to the homeowner...',
        actionDetail: 'Streaming audio · Sub-400ms response ready',
        stage: 'listening',
      },
      {
        speaker: 'caller',
        text: 'Our outdoor AC unit is blowing warm air and making a rattling noise.',
        actionTitle: 'Intent: HVAC diagnostic triage',
        actionDetail: 'Detected unit: Outdoor Condenser · Priority: Standard',
        stage: 'intent',
      },
      {
        speaker: 'agent',
        text: 'Got it, we can inspect that condenser right away. What is your service address?',
        actionTitle: 'Intent: HVAC diagnostic triage',
        actionDetail: 'Collecting & normalizing Austin service address',
        stage: 'intent',
      },
      {
        speaker: 'caller',
        text: 'We’re at 2410 South Congress Avenue, Austin, Texas.',
        actionTitle: 'Geocoding address & checking OSRM transit...',
        actionDetail: 'Scanning 14-day technician horizon (<15 min drive cap)',
        stage: 'lookup',
      },
      {
        speaker: 'agent',
        text: 'Our closest HVAC tech is 11 minutes away tomorrow morning. We have 10:00 AM–12:00 PM or 1:00 PM–3:00 PM open. Which works best?',
        actionTitle: 'Route verified: 11.4 min drive time',
        actionDetail: '2-hour arrival window rule passed · Awaiting slot choice',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: '10:00 AM to 12:00 PM tomorrow would be great.',
        actionTitle: 'Dispatch handoff ready',
        actionDetail: 'Slot locked · Queuing structured ticket for dispatcher',
        stage: 'done',
      },
    ],
    summaryTitle: 'Dispatch handoff ready',
    summaryRows: [
      { label: 'Address', value: '2410 S Congress Ave, Austin' },
      { label: 'Trade & Unit', value: 'HVAC · Outdoor Condenser' },
      { label: 'Arrival Window', value: 'Wed · 10:00 AM – 12:00 PM' },
      { label: 'Drive Transit', value: '11.4 min (Under 15-min cap)' },
    ],
    checks: [
      'Road-network route verified (11.4 min)',
      '2-hour arrival window rule passed',
      'Structured ticket queued for dispatch',
    ],
    newLog: {
      title: '2410 S Congress Ave',
      subtitle: 'HVAC · Wed 10:00 AM–12:00 PM',
      badge: 'Queued',
    },
    pastLogs: [
      {
        title: '1104 Barton Springs Rd',
        subtitle: 'Plumbing · 1:00–3:00 PM',
        badge: 'Queued',
        time: '18m ago',
      },
      {
        title: '3820 Lamar Blvd',
        subtitle: 'Electrical · Thu 9:00 AM',
        badge: 'Queued',
        time: '51m ago',
      },
    ],
  },
  restaurant: {
    id: 'restaurant',
    tabLabel: 'Restaurant',
    company: 'Sonder · Copenhagen',
    agentName: 'SOPHIE',
    callerLabel: 'GUEST',
    stack: 'Retell AI · Deepgram · n8n',
    turns: [
      {
        speaker: 'agent',
        text: 'Velkommen til Sonder Copenhagen! Would you like to continue in Danish or English?',
        actionTitle: 'Listening for language & intent...',
        actionDetail: 'Bilingual DA/EN voice model active',
        stage: 'listening',
      },
      {
        speaker: 'caller',
        text: 'English is great! Do you have a table for 4 tonight around 7:30 PM?',
        actionTitle: 'Intent: Table reservation (4 guests)',
        actionDetail: 'Requested time: Tonight 19:30 · Checking Airtable',
        stage: 'intent',
      },
      {
        speaker: 'agent',
        text: 'Checking our dining room availability for 4 guests at 7:30 PM now...',
        actionTitle: 'Querying live table inventory...',
        actionDetail: 'Airtable & Google Calendar sync · Table #12 open',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: 'Perfect—also, is there parking nearby?',
        actionTitle: 'Answering FAQ + holding Table #12',
        actionDetail: 'Parking info retrieved · Sending SMS confirmation',
        stage: 'lookup',
      },
      {
        speaker: 'agent',
        text: 'Yes, underground parking is 2 minutes away on Bredgade 42. Your table for 4 at 7:30 PM is confirmed—I just texted your confirmation!',
        actionTitle: 'Reservation confirmed & SMS sent',
        actionDetail: '0 missed calls · Real-time table synced',
        stage: 'done',
      },
    ],
    summaryTitle: 'Table reservation confirmed',
    summaryRows: [
      { label: 'Party Size', value: '4 Guests · Table #12' },
      { label: 'Time', value: 'Tonight · 7:30 PM' },
      { label: 'Language', value: 'Bilingual (EN / DA)' },
      { label: 'Follow-up', value: 'SMS + Map Directions Sent' },
    ],
    checks: [
      'Airtable & Google Calendar synced',
      'Instant SMS confirmation delivered',
      'Parking & menu question answered',
    ],
    newLog: {
      title: 'Table for 4 · Tonight 7:30 PM',
      subtitle: 'Dining Room · SMS Sent',
      badge: 'Booked',
    },
    pastLogs: [
      {
        title: 'Table for 2 · Fri 8:00 PM',
        subtitle: 'Window Seating · DA',
        badge: 'Booked',
        time: '12m ago',
      },
      {
        title: 'Table for 6 · Sat 7:00 PM',
        subtitle: 'Main Hall · EN',
        badge: 'Booked',
        time: '39m ago',
      },
    ],
  },
  emergency: {
    id: 'emergency',
    tabLabel: 'Emergency Trade',
    company: 'Apex Dispatch · Toronto',
    agentName: 'APEX',
    callerLabel: 'CALLER',
    stack: 'Retell AI · Cal.com · Twilio',
    turns: [
      {
        speaker: 'agent',
        text: 'Apex Emergency Dispatch, 24/7 line. Is anyone in immediate danger, or do you have active flooding or a gas smell?',
        actionTitle: 'Safety hazard screening active...',
        actionDetail: 'Priority triage · Ready for instant containment',
        stage: 'listening',
      },
      {
        speaker: 'caller',
        text: 'A pipe burst under our basement sink and water is spraying everywhere!',
        actionTitle: 'HAZARD DETECTED: Active burst pipe',
        actionDetail: 'Pausing intake to deliver live shutoff steps',
        stage: 'intent',
      },
      {
        speaker: 'agent',
        text: 'Okay, stay calm—look under the sink or by your front basement wall for the round shutoff valve and turn it clockwise until it stops.',
        actionTitle: 'Live hazard containment in progress',
        actionDetail: 'Guiding homeowner to stop water flow',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: 'Got it, the water stopped! We’re at 418 Queen St West, callback 416-555-0192.',
        actionTitle: 'Normalized 10-digit GTA number & address',
        actionDetail: 'Checking Cal.com emergency plumber availability (<2s)',
        stage: 'lookup',
      },
      {
        speaker: 'agent',
        text: 'Great job. Our emergency diagnostic fee is $99 CAD, credited toward repair. Shall I lock in our on-call plumber for 25 minutes out?',
        actionTitle: 'Confirming $99 CAD diagnostic fee',
        actionDetail: 'Preventing uncollectible rollout before dispatch',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: 'Yes, please send them right away!',
        actionTitle: 'Emergency dispatch locked in',
        actionDetail: 'Cal.com booking committed in 1.4s',
        stage: 'done',
      },
    ],
    summaryTitle: 'Emergency dispatch committed',
    summaryRows: [
      { label: 'Address', value: '418 Queen St W, Toronto' },
      { label: 'Callback', value: '(416) 555-0192 (Verified)' },
      { label: 'Containment', value: 'Main valve shutoff confirmed' },
      { label: 'Diagnostic Fee', value: '$99 CAD agreed upfront' },
    ],
    checks: [
      'Live flood containment steps given',
      'Cal.com booking committed in <2s',
      '$99 CAD diagnostic fee confirmed',
    ],
    newLog: {
      title: '418 Queen St W · Burst Pipe',
      subtitle: 'Emergency Plumbing · ETA 25m',
      badge: 'Dispatched',
    },
    pastLogs: [
      {
        title: '92 Spadina Ave · No Heat',
        subtitle: 'HVAC Emergency · ETA 40m',
        badge: 'Dispatched',
        time: '24m ago',
      },
      {
        title: '150 King St E · Breaker Trip',
        subtitle: 'Electrical · Resolved',
        badge: 'Booked',
        time: '1h ago',
      },
    ],
  },
  realestate: {
    id: 'realestate',
    tabLabel: 'Real Estate',
    company: 'Nordic Living · Dubai',
    agentName: 'LAYLA',
    callerLabel: 'BUYER',
    stack: 'Retell AI · Supabase · Cal.com',
    turns: [
      {
        speaker: 'agent',
        text: 'Hello! Thank you for calling Nordic Living Dubai. Are you looking to buy or rent today?',
        actionTitle: 'Listening to buyer inquiry...',
        actionDetail: 'Trilingual EN / AR / HI auto-switching ready',
        stage: 'listening',
      },
      {
        speaker: 'caller',
        text: 'Looking to buy a 2-bedroom apartment in Dubai Marina, budget around 2.8M AED.',
        actionTitle: 'Qualified buyer profile extracted',
        actionDetail: '2BR · Dubai Marina · Budget: 2.8M AED',
        stage: 'intent',
      },
      {
        speaker: 'agent',
        text: 'We have three waterfront 2-bedroom residences in Dubai Marina matching 2.8M AED. Would you like to tour them tomorrow afternoon?',
        actionTitle: 'Matching inventory & checking Cal.com...',
        actionDetail: '3 listings matched · Logging buyer to Supabase',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: 'Yes, tomorrow at 4:00 PM works well.',
        actionTitle: 'Property viewing booked',
        actionDetail: 'Cal.com invite + WhatsApp location pin queued',
        stage: 'done',
      },
    ],
    summaryTitle: 'Property viewing booked',
    summaryRows: [
      { label: 'Community', value: 'Dubai Marina · 2-Bedroom' },
      { label: 'Budget', value: '2.8M AED (Qualified)' },
      { label: 'Viewing Time', value: 'Tomorrow · 4:00 PM GST' },
      { label: 'CRM Sync', value: 'Saved to Supabase + Cal.com' },
    ],
    checks: [
      'Buyer criteria extracted in <800ms',
      'Cal.com viewing invite sent',
      'Lead profile logged in Supabase',
    ],
    newLog: {
      title: 'Dubai Marina · 2BR (2.8M AED)',
      subtitle: 'Viewing Tomorrow 4:00 PM',
      badge: 'Booked',
    },
    pastLogs: [
      {
        title: 'Downtown Dubai · 1BR',
        subtitle: 'Viewing Fri 11:00 AM',
        badge: 'Booked',
        time: '15m ago',
      },
      {
        title: 'Palm Jumeirah · Villa',
        subtitle: 'Advisor Callback',
        badge: 'Qualified',
        time: '44m ago',
      },
    ],
  },
  healthcare: {
    id: 'healthcare',
    tabLabel: 'Medical Clinic',
    company: 'Northside Family Health',
    agentName: 'MAYA',
    callerLabel: 'PATIENT',
    stack: 'ElevenLabs · Twilio · Calendly',
    turns: [
      {
        speaker: 'agent',
        text: 'Northside Family Health, this is Maya. Are you calling to book an appointment or ask about clinic hours?',
        actionTitle: 'Listening to patient...',
        actionDetail: 'HIPAA-logged clinic line active',
        stage: 'listening',
      },
      {
        speaker: 'caller',
        text: 'I need a follow-up visit with Dr. Patel this week—I’ve had a mild cough for 3 days.',
        actionTitle: 'Intent: Follow-up visit + symptom check',
        actionDetail: 'No red-flag symptoms · Checking Dr. Patel slots',
        stage: 'intent',
      },
      {
        speaker: 'agent',
        text: 'Dr. Patel has an opening tomorrow morning at 9:30 AM. Shall I reserve that for you?',
        actionTitle: 'Checking Calendly availability...',
        actionDetail: 'Slot found: Tomorrow 9:30 AM · Dr. Patel',
        stage: 'lookup',
      },
      {
        speaker: 'caller',
        text: 'Yes please, 9:30 AM works!',
        actionTitle: 'Appointment confirmed',
        actionDetail: 'Booked in Calendly · SMS reminder scheduled',
        stage: 'done',
      },
    ],
    summaryTitle: 'Patient visit scheduled',
    summaryRows: [
      { label: 'Provider', value: 'Dr. Patel · Follow-up' },
      { label: 'Time', value: 'Tomorrow · 9:30 AM' },
      { label: 'Triage', value: 'Mild cough · Standard visit' },
      { label: 'Compliance', value: 'HIPAA-logged & confirmed' },
    ],
    checks: [
      'Symptom screening completed',
      'Calendly appointment locked',
      'SMS arrival reminder queued',
    ],
    newLog: {
      title: 'Dr. Patel · Follow-up Visit',
      subtitle: 'Tomorrow 9:30 AM · Confirmed',
      badge: 'Booked',
    },
    pastLogs: [
      {
        title: 'Annual Physical · Dr. Lin',
        subtitle: 'Thu 2:00 PM · Confirmed',
        badge: 'Booked',
        time: '21m ago',
      },
      {
        title: 'Lab Results Inquiry',
        subtitle: 'Routed to Nurse Desk',
        badge: 'Synced',
        time: '55m ago',
      },
    ],
  },
}

export function LiveAgentWalkthrough() {
  const [scenarioKey, setScenarioKey] = useState<WalkthroughKey>('dispatch')
  const [turnIndex, setTurnIndex] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasAutoStarted, setHasAutoStarted] = useState(false)
  const [copied, setCopied] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const scrollBoxRef = useRef<HTMLDivElement | null>(null)

  const scenario = SCENARIOS[scenarioKey]
  const totalTurns = scenario.turns.length
  const visibleTurns = scenario.turns.slice(0, turnIndex)
  const currentTurn = scenario.turns[Math.min(turnIndex - 1, totalTurns - 1)]
  const isComplete = turnIndex >= totalTurns
  const progressPct = Math.round((turnIndex / totalTurns) * 100)

  // Auto-start playback once when scrolled into view
  useEffect(() => {
    const el = sectionRef.current
    if (!el || hasAutoStarted) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsPlaying(true)
          setHasAutoStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [hasAutoStarted])

  // Advance turns automatically while playing
  useEffect(() => {
    if (!isPlaying) return
    if (turnIndex >= totalTurns) {
      setIsPlaying(false)
      return
    }
    const timer = setTimeout(() => {
      setTurnIndex((prev) => Math.min(prev + 1, totalTurns))
    }, 2100)
    return () => clearTimeout(timer)
  }, [isPlaying, turnIndex, totalTurns])

  // Keep transcript scrolled to newest turn
  useEffect(() => {
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = scrollBoxRef.current.scrollHeight
    }
  }, [turnIndex, scenarioKey])

  const handleSelectScenario = (key: WalkthroughKey) => {
    setScenarioKey(key)
    setTurnIndex(1)
    setIsPlaying(true)
  }

  const handleTogglePlay = () => {
    if (isComplete) {
      setTurnIndex(1)
      setIsPlaying(true)
    } else {
      setIsPlaying((p) => !p)
    }
  }

  const handleReplay = () => {
    setTurnIndex(1)
    setIsPlaying(true)
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const nextTurn = Math.max(1, Math.min(totalTurns, Math.ceil(ratio * totalTurns)))
    setTurnIndex(nextTurn)
    setIsPlaying(false)
  }

  const handleCopyTranscript = async () => {
    const text = scenario.turns
      .map((t) => `${t.speaker === 'agent' ? scenario.agentName : scenario.callerLabel}: ${t.text}`)
      .join('\n')
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // ignore
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      className="section-container py-20 sm:py-28"
    >
      <div className="mb-8 max-w-3xl">
        <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#26b65a] mb-3">
          Live Agent Walkthrough
        </div>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-white">
          From Hello to Booked: Watch an Agent Work
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#888888] leading-relaxed">
          Follow the live conversation on the left while watching the agent
          understand intent, check real-time availability, confirm the booking,
          and update your call log on the right.
        </p>
      </div>

      {/* Industry Scenario Switcher */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {(Object.keys(SCENARIOS) as WalkthroughKey[]).map((key) => {
          const active = scenarioKey === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectScenario(key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold transition-all cursor-pointer ${
                active
                  ? 'bg-[#26b65a] text-white shadow-[0_0_20px_rgba(38,182,90,0.3)]'
                  : 'bg-[#0a0a0a] border border-white/[0.08] text-white/60 hover:text-white hover:border-white/[0.16]'
              }`}
            >
              {SCENARIOS[key].tabLabel}
            </button>
          )
        })}
      </div>

      {/* Split Two-Column Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Panel: Live Conversation */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] flex flex-col overflow-hidden">
          {/* Top Bar */}
          <div className="px-5 py-3.5 border-b border-white/[0.06] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white/80">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-heading font-bold text-white">
                  {scenario.company}
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/55">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isComplete
                        ? 'bg-[#26b65a]'
                        : isPlaying
                          ? 'bg-[#26b65a] animate-pulse-dot'
                          : 'bg-amber-400'
                    }`}
                  />
                  <span>
                    {isComplete
                      ? 'Call ended'
                      : isPlaying
                        ? 'Call in progress'
                        : 'Call paused'}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] px-3 py-1.5 text-xs font-mono text-white/75 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          </div>

          {/* Scrubbable Progress Bar */}
          <div
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Click to jump to any point in the call"
            title="Click to jump to any point in the call"
            onClick={handleProgressClick}
            className="w-full h-1.5 bg-white/[0.05] cursor-pointer group"
          >
            <div
              className="h-full bg-[#26b65a] transition-all duration-300 group-hover:bg-[#2bc664]"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Scrollable Transcript */}
          <div
            ref={scrollBoxRef}
            className="p-5 space-y-4 h-[310px] overflow-y-auto flex-1"
          >
            {visibleTurns.map((turn, idx) => (
              <div
                key={`${scenarioKey}-${idx}`}
                className={`animate-enter-stagger flex flex-col ${
                  turn.speaker === 'caller' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/35 mb-1">
                  {turn.speaker === 'agent'
                    ? scenario.agentName
                    : scenario.callerLabel}
                </span>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    turn.speaker === 'caller'
                      ? 'bg-white text-[#0a0a0a] font-medium rounded-br-sm'
                      : 'bg-[#131715] border border-white/[0.08] text-white/90 rounded-bl-sm'
                  }`}
                >
                  {turn.text}
                </div>
              </div>
            ))}

            {isPlaying && !isComplete && (
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/40 pt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#26b65a] animate-pulse" />
                <span>Next turn...</span>
              </div>
            )}

            {isComplete && (
              <div className="pt-2 text-center text-[11px] font-mono text-[#26b65a]">
                ✓ Call completed · Outcome synced
              </div>
            )}
          </div>

          {/* Bottom Control Bar */}
          <div className="px-4 py-3 border-t border-white/[0.06] bg-white/[0.02] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#26b65a] hover:bg-[#2bc664] px-3 py-1.5 text-xs font-heading font-bold text-white transition-colors cursor-pointer"
              >
                {isComplete ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Play Again</span>
                  </>
                ) : isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Resume</span>
                  </>
                )}
              </button>

              {!isComplete && (
                <button
                  type="button"
                  onClick={() => {
                    setTurnIndex(totalTurns)
                    setIsPlaying(false)
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] px-2.5 py-1.5 text-xs font-mono text-white/75 transition-colors cursor-pointer"
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  <span>Skip to result</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous turn"
                  disabled={turnIndex <= 1}
                  onClick={() => {
                    setIsPlaying(false)
                    setTurnIndex((t) => Math.max(1, t - 1))
                  }}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] disabled:opacity-30 text-white/70 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono text-white/55 px-1.5">
                  Turn {turnIndex} / {totalTurns}
                </span>
                <button
                  type="button"
                  aria-label="Next turn"
                  disabled={isComplete}
                  onClick={() => {
                    setIsPlaying(false)
                    setTurnIndex((t) => Math.min(totalTurns, t + 1))
                  }}
                  className="p-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] disabled:opacity-30 text-white/70 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleCopyTranscript}
                className="inline-flex items-center gap-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] px-2.5 py-1.5 text-xs font-mono text-white/70 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#26b65a]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Backend Execution & Live Call Log */}
        <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0a0a0a] p-5 flex flex-col justify-between gap-5">
          {/* Top: What the agent is doing */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                What {scenario.agentName} is doing
              </span>
              <span className="text-[11px] font-mono text-white/35">
                {scenario.stack}
              </span>
            </div>

            {!isComplete ? (
              <div className="rounded-xl bg-[#111111] border border-white/[0.07] p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-heading font-bold text-white">
                  <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                  <span>{currentTurn.actionTitle}</span>
                </div>
                <p className="text-xs font-mono text-white/55">
                  {currentTurn.actionDetail}
                </p>
              </div>
            ) : (
              <div className="animate-enter-stagger space-y-3">
                <div className="rounded-xl bg-[#26b65a]/[0.07] border border-[#26b65a]/40 p-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-heading font-bold text-[#26b65a]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{scenario.summaryTitle}</span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {scenario.summaryRows.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="text-white/45">{row.label}</span>
                        <span className="font-mono text-white/90 text-right">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  {scenario.checks.map((check) => (
                    <div
                      key={check}
                      className="flex items-center gap-2 text-xs text-white/75"
                    >
                      <Check className="w-3.5 h-3.5 text-[#26b65a] shrink-0" />
                      <span>{check}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom: Live Call Log */}
          <div className="border-t border-white/[0.06] pt-4 space-y-2.5">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="uppercase tracking-wider text-white/45">
                Call Log
              </span>
              <span
                className={
                  isComplete ? 'text-[#26b65a] font-semibold' : 'text-white/35'
                }
              >
                {isComplete ? 'Updated live' : 'Recent calls'}
              </span>
            </div>

            <div className="space-y-2">
              {isComplete && (
                <div className="animate-enter-stagger rounded-xl bg-[#26b65a]/10 border border-[#26b65a]/30 px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot shrink-0" />
                    <div className="truncate">
                      <div className="text-xs font-medium text-white truncate">
                        {scenario.newLog.title}
                      </div>
                      <div className="text-[11px] text-white/55 truncate">
                        {scenario.newLog.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-mono text-[#26b65a]">
                      {scenario.newLog.badge}
                    </div>
                    <div className="text-[10px] font-mono text-white/40">
                      Just now
                    </div>
                  </div>
                </div>
              )}

              {scenario.pastLogs.map((log) => (
                <div
                  key={log.title}
                  className="rounded-xl bg-[#111111] border border-white/[0.05] px-3.5 py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-white/80 truncate">
                      {log.title}
                    </div>
                    <div className="text-[11px] text-white/40 truncate">
                      {log.subtitle}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-mono text-white/55">
                      {log.badge}
                    </div>
                    <div className="text-[10px] font-mono text-white/30">
                      {log.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
