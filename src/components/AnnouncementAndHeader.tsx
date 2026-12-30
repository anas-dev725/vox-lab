import React from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { VoxLabLogo } from './IconsAndMascots'

export function AnnouncementAndHeader({
  onNavigate,
  isDemoPage = false,
}: {
  onNavigate?: (path: string) => void
  isDemoPage?: boolean
}) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="relative z-50">
      <header className="w-full py-5 sm:py-6">
        <div className="section-container flex items-center justify-between">
          <a href="/" onClick={(e) => handleNav(e, '/')} className="focus:outline-none">
            <VoxLabLogo />
          </a>

          {isDemoPage ? (
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] min-h-11 px-5 py-2.5 font-heading text-[14px] font-semibold text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to Vox Lab</span>
            </a>
          ) : (
            <a
              href="/demo"
              onClick={(e) => handleNav(e, '/demo')}
              className="group btn-primary-glow inline-flex items-center gap-2 rounded-full min-h-11 px-5 py-2.5 font-heading text-[14px] font-bold tracking-[-0.01em]"
            >
              <span>Book a Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </header>
    </div>
  )
}
