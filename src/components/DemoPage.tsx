import React, { useEffect } from 'react'
import Cal, { getCalApi } from '@calcom/embed-react'
import { ExternalLink } from 'lucide-react'
import { AnnouncementAndHeader } from './AnnouncementAndHeader'
import { PromptSwitcher } from './PromptSwitcher'

const CAL_DIRECT_URL = 'https://cal.com/anas-dev26/30min?overlayCalendar=true'

export function DemoPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace: '30min' })
      cal('ui', {
        theme: 'dark',
        cssVarsPerTheme: {
          dark: {
            'cal-brand': '#26b65a',
          },
          light: {
            'cal-brand': '#26b65a',
          },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  return (
    <div className="min-h-screen bg-[#050505] text-[#e8e8e8] flex flex-col">
      <AnnouncementAndHeader onNavigate={onNavigate} isDemoPage />

      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 hero-grid-bg opacity-55" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] hero-radial-glow opacity-40" />

        <div className="section-container relative z-10 py-10 sm:py-16 flex flex-col items-center text-center">
          <h1
            className="font-heading font-bold text-white leading-[0.98] tracking-[-0.05em] max-w-3xl"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)' }}
          >
            Let’s talk about what you’re building.
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/70 max-w-lg">
            Pick a time to meet the Vox Lab team.
          </p>

          <div className="mt-8 w-full max-w-5xl rounded-2xl border border-white/[0.08] bg-[#101010] p-2 sm:p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <Cal
              namespace="30min"
              calLink="anas-dev26/30min"
              style={{ width: '100%', height: '100%', overflow: 'scroll' }}
              config={{ layout: 'month_view', theme: 'dark' }}
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CAL_DIRECT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-white/55 hover:text-[#26b65a] transition-colors"
            >
              <span>Prefer a direct link? Open Cal.com</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <PromptSwitcher />
          </div>
        </div>
      </main>
    </div>
  )
}
