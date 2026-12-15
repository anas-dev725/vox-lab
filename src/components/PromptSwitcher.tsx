import React, { useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'

type ConnectMode = 'CAL' | 'WA' | 'GH'

const CONNECT_TARGETS: Record<
  ConnectMode,
  { label: string; href: string }
> = {
  CAL: {
    label: 'Book on Calendly',
    href: 'https://calendly.com/anasmobin0/30min',
  },
  WA: {
    label: 'Chat on WhatsApp',
    href: 'https://wa.me/923202845350?text=Hey%20Anas,%20I%20want%20to%20discuss%20a%20voice%20agent%20project.',
  },
  GH: {
    label: 'View GitHub',
    href: 'https://github.com/anas-dev725',
  },
}

export function PromptSwitcher() {
  const [mode, setMode] = useState<ConnectMode>('CAL')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('anasmobin0@gmail.com')
    } catch {
      // ignore
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="inline-flex items-center rounded-full bg-white/[0.04] border border-white/[0.1] p-1.5 pl-4 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
      <button
        type="button"
        onClick={handleCopyEmail}
        className="inline-flex items-center gap-2 pr-3 text-[13px] sm:text-[14px] font-heading font-bold tracking-[-0.01em] text-white/90 hover:text-white transition-colors cursor-pointer"
        title="Copy anasmobin0@gmail.com"
      >
        <span>{copied ? 'Email Copied!' : 'Copy Email'}</span>
        {copied ? (
          <Check className="w-4 h-4 text-[#26b65a]" />
        ) : (
          <Copy className="w-4 h-4 text-white/60" />
        )}
      </button>

      <div
        role="group"
        aria-label="Quick contact links"
        className="inline-flex items-center rounded-full bg-black/50 border border-white/[0.06] p-0.5 gap-0.5"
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
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold tracking-wide transition-all duration-200 ${
                active
                  ? 'bg-white/[0.14] text-white shadow-sm'
                  : 'text-white/45 hover:text-white/75'
              }`}
            >
              <span>{item}</span>
              <ExternalLink className="w-2.5 h-2.5 opacity-60" />
            </a>
          )
        })}
      </div>
    </div>
  )
}
