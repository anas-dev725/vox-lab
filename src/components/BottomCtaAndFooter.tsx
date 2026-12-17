import React from 'react'
import { ArrowRight } from 'lucide-react'
import { RobotPhoneIcon, VoxLabLogo } from './IconsAndMascots'
import { PromptSwitcher } from './PromptSwitcher'

export function BottomCtaAndFooter() {
  return (
    <>
      {/* Bottom CTA Card */}
      <section id="cta" className="section-container py-16 sm:py-24">
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/[0.06] bg-white/[0.02] cta-card-glow min-h-[30rem] sm:min-h-[34rem] flex flex-col items-center justify-center text-center px-6 py-16"
          style={{ boxShadow: '0px 0px 12px 0px rgba(0,0,0,0.1)' }}
        >
          <h2
            className="font-heading font-bold text-white leading-[0.95] tracking-[-0.06em] max-w-3xl"
            style={{ fontSize: 'clamp(2.25rem, 5.5vw, 4.75rem)' }}
          >
            Ready to put an AI voice agent
            <br />
            on your front desk?
          </h2>

          <p className="mt-5 text-sm sm:text-base text-white/75 max-w-md">
            Book a free 30-minute walkthrough and hear a live voice agent
            tailored to your industry.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="https://calendly.com/anasmobin0/30min"
              target="_blank"
              rel="noreferrer"
              className="group btn-primary-glow inline-flex items-center gap-2 rounded-full min-h-12 px-6 py-3 font-heading text-[15px] font-bold tracking-[-0.01em]"
            >
              <span>Book a 30-Min Call</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>

            <PromptSwitcher />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative overflow-hidden border-t border-white/[0.06] pt-16 pb-20">
        <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[720px] h-[260px] bg-[#26b65a]/10 blur-[120px]" />

        <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <VoxLabLogo />

            <div className="text-xs text-white/70">
              AI Voice Engineering Studio by{' '}
              <span className="font-medium text-white">Muhammad Anas</span>
            </div>

            <div className="space-y-1 text-xs text-white/50">
              <div>
                <a
                  href="mailto:anasmobin0@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  anasmobin0@gmail.com
                </a>
              </div>
              <div>AI Automation & Voice Engineer</div>
            </div>

            <div className="pt-2 flex flex-col items-start gap-2.5">
              <a
                href="https://calendly.com/anasmobin0/30min"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] border border-white/[0.08] px-3 py-1 text-xs text-white/80 hover:bg-white/[0.07] transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-[#26b65a] animate-pulse-dot" />
                <span>Available for Voice AI Projects</span>
              </a>
            </div>
          </div>

          {/* 4 Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h4 className="font-heading font-bold text-white mb-3.5">Explore</h4>
              <ul className="space-y-2.5 text-white/50 text-xs sm:text-[13px]">
                <li><a href="#walkthrough" className="hover:text-white transition-colors">Live Walkthrough</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Capabilities</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Voice Agents</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-3.5">Social</h4>
              <ul className="space-y-2.5 text-white/50 text-xs sm:text-[13px]">
                <li>
                  <a
                    href="https://github.com/anas-dev725"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/muhammad-anas804/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/923202845350?text=Hey%20Anas,%20I%20want%20to%20discuss%20a%20voice%20agent%20project."
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-3.5">Industries</h4>
              <ul className="space-y-2.5 text-white/50 text-xs sm:text-[13px]">
                <li><a href="#projects" className="hover:text-white transition-colors">Home Services</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Hospitality</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Emergency Trades</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Real Estate</a></li>
                <li><a href="#projects" className="hover:text-white transition-colors">Healthcare</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white mb-3.5">Connect</h4>
              <ul className="space-y-2.5 text-white/50 text-xs sm:text-[13px]">
                <li>
                  <a
                    href="https://calendly.com/anasmobin0/30min"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Book a Call
                  </a>
                </li>
                <li>
                  <a
                    href="https://muhammad-anas-ai-engineer.vercel.app/#/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Full Portfolio
                  </a>
                </li>
                <li>
                  <a
                    href="https://muhammad-anas-ai-engineer.vercel.app/Muhammad-Anas-AI-Automation-Engineer.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Resume / CV
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:anasmobin0@gmail.com"
                    className="hover:text-white transition-colors"
                  >
                    Email Me
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Right Rotating Badge: BOOK A CALL • VOX LAB */}
      <a
        href="https://calendly.com/anasmobin0/30min"
        target="_blank"
        rel="noreferrer"
        aria-label="Book a call with Vox Lab"
        className="hidden sm:flex fixed bottom-5 right-5 z-50 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#0a0a0a]/90 border border-white/15 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.65)] items-center justify-center group hover:scale-105 transition-transform"
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full animate-spin-slow"
          aria-hidden="true"
        >
          <defs>
            <path
              id="talkTeamPath"
              d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
            />
          </defs>
          <text
            fill="rgba(255,255,255,0.72)"
            fontSize="8.2"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
            letterSpacing="2.4"
          >
            <textPath href="#talkTeamPath">
              BOOK A CALL • VOX LAB • BOOK A CALL •
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <RobotPhoneIcon className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:text-[#26b65a] transition-colors" />
        </div>
      </a>
    </>
  )
}
