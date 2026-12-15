import React from 'react'

/** Vox Lab logo: "vox [robot-phone] lab" */
export function VoxLabLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 select-none ${className}`}>
      <span className="font-heading text-[22px] sm:text-[24px] font-bold tracking-[-0.05em] text-white">
        vox
      </span>
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/[0.06] border border-white/15 shadow-inner">
        <RobotPhoneIcon className="w-5 h-5 text-white" />
      </span>
      <span className="font-heading text-[22px] sm:text-[24px] font-bold tracking-[-0.05em] text-white">
        lab
      </span>
    </div>
  )
}

/** Cute signature AgentPhone robot-head with phone receiver icon */
export function RobotPhoneIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {/* Antenna */}
      <path d="M18 4V8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="3.5" r="1.7" fill="currentColor" />
      {/* Robot head */}
      <rect
        x="6"
        y="8"
        width="24"
        height="20"
        rx="6"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="rgba(255,255,255,0.04)"
      />
      {/* Ear / phone receiver */}
      <path
        d="M3.5 14C3.5 12.8954 4.39543 12 5.5 12H6V23H5.5C4.39543 23 3.5 22.1046 3.5 21V14Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M30 12H30.5C31.6046 12 32.5 12.8954 32.5 14V21C32.5 22.1046 31.6046 23 30.5 23H30V12Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      {/* Eyes */}
      <circle cx="13.5" cy="16.5" r="2" fill="currentColor" />
      <circle cx="22.5" cy="16.5" r="2" fill="currentColor" />
      {/* Smile / handset curve */}
      <path
        d="M13 21.5C14.5 23.2 21.5 23.2 23 21.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Background line-art mascots matching the 4 rotated SVGs in agentphone.ai hero */
export function MascotUnsure({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 10V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48" cy="8" r="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="20" y="18" width="56" height="44" rx="14" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="37" cy="36" r="3.5" fill="currentColor" />
      <circle cx="59" cy="36" r="3.5" fill="currentColor" />
      <path d="M36 49C40 46 56 46 60 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 62L24 84M68 62L72 84" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 40C12 40 10 30 14 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <text x="72" y="22" fill="currentColor" fontSize="14" fontWeight="bold" fontFamily="monospace">?</text>
    </svg>
  )
}

export function MascotTea({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 12V20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48" cy="10" r="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="20" y="20" width="56" height="42" rx="14" stroke="currentColor" strokeWidth="2.5" />
      <path d="M33 37C35 34 39 34 41 37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M55 37C57 34 61 34 63 37" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M40 49C44 52 52 52 56 49" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* Tea cup */}
      <rect x="66" y="54" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="2.2" />
      <path d="M84 58H87C89 58 89 65 87 65H84" stroke="currentColor" strokeWidth="2.2" />
      <path d="M72 48C72 45 75 45 75 42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function MascotHappy({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 12V20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48" cy="10" r="3" fill="currentColor" />
      <rect x="20" y="20" width="56" height="44" rx="14" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="37" cy="38" r="3.8" fill="currentColor" />
      <circle cx="59" cy="38" r="3.8" fill="currentColor" />
      <path d="M35 49C41 56 55 56 61 49" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M16 32L8 24M80 32L88 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function MascotLaptop({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      <path d="M48 10V18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="48" cy="8" r="3" stroke="currentColor" strokeWidth="2.5" />
      <rect x="22" y="18" width="52" height="38" rx="12" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="38" cy="35" r="3" fill="currentColor" />
      <circle cx="58" cy="35" r="3" fill="currentColor" />
      <path d="M41 44C45 47 51 47 55 44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Laptop */}
      <rect x="24" y="60" width="48" height="24" rx="4" stroke="currentColor" strokeWidth="2.4" />
      <path d="M16 84H80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

/** Y Combinator orange square badge */
export function YCLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#F26522" />
      <path
        d="M12.02 13.45L7.6 5.5H9.85L12.75 11.15L15.65 5.5H17.85L13.43 13.45V18.5H12.02V13.45Z"
        fill="white"
      />
    </svg>
  )
}
