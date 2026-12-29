import React, { useState } from 'react'
import { ExternalLink } from 'lucide-react'

type ConnectMode = 'CAL' | 'WA' | 'GH'

const CONNECT_TARGETS: Record<
  ConnectMode,
  { label: string; href: string }
> = {
  CAL: {
    label: 'Cal.com',
    href: 'https://cal.com/anas-dev26/30min?overlayCalendar=true',
  },
  WA: {
    label: 'WhatsApp',
    href: 'https://wa.me/923202845350?text=Hey%20Anas,%20I%20want%20to%20discuss%20a%20voice%20agent%20project.',
  },
  GH: {
    label: 'GitHub',
    href: 'https://github.com/anas-dev725',
  },
}

export function PromptSwitcher() {
  const [mode, setMode] = useState<ConnectMode>('CAL')

  return (
    <div
      role="group"
      aria-label="Quick contact links"
      className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.1] p-1.5 gap-1 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
    >
      {(['CAL', 'WA', 'GH'] as ConnectMode[]).map((item) => {
        const active = mode === item
        return (
          <a
            key={item}
            href={CONNECT_TARGETS[item].href}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => setMode(item)}
            title={CONNECT_TARGETS[item].label}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-mono font-semibold tracking-wide transition-all duration-200 ${
              active
                ? 'bg-white/[0.14] text-white shadow-sm'
                : 'text-white/55 hover:text-white/85'
            }`}
          >
            <span>{CONNECT_TARGETS[item].label}</span>
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        )
      })}
    </div>
  )
}
