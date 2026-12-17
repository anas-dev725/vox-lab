import React, { useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { VoxLabLogo } from './IconsAndMascots'

export function AnnouncementAndHeader() {
  const [dismissed, setDismissed] = useState(false)

  return (
    <div className="relative z-50">
      {!dismissed && (
        <div className="relative w-full min-h-10 py-1.5 bg-[#0b0b0b] border-b border-white/[0.06] flex items-center justify-center pl-4 pr-10 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
            <span className="font-medium text-white/90 text-center">
              7 Live AI Voice Agents Built for Real Businesses
            </span>
            <a
              href="https://calendly.com/anasmobin0/30min"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white/85 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book a Call</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>
          <button
            type="button"
            aria-label="Dismiss announcement"
            onClick={() => setDismissed(true)}
            className="absolute right-3 sm:right-5 p-1 text-white/40 hover:text-white/80 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header className="w-full py-5 sm:py-6">
        <div className="section-container flex items-center justify-between">
          <a href="#" className="focus:outline-none">
            <VoxLabLogo />
          </a>

          <a
            href="https://calendly.com/anasmobin0/30min"
            target="_blank"
            rel="noreferrer"
            className="group btn-primary-glow inline-flex items-center gap-2 rounded-full min-h-11 px-5 py-2.5 font-heading text-[14px] font-bold tracking-[-0.01em]"
          >
            <span>Book a Call</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </header>
    </div>
  )
}
