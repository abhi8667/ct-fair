'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TopNoticeBanner } from '@/components/public/top-notice-banner'

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/events', label: 'Events' },
    { href: '/towers', label: 'Conclave' },
    { href: '/schedule', label: 'Schedule' },
    { href: '/faq', label: 'FAQs' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#fff8ef]/95 backdrop-blur-md border-b border-[#eadfd4]">
      <TopNoticeBanner />
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Brand Lockup & Institutional Crests */}
        <div className="flex items-center gap-2 sm:gap-5 shrink-0 min-w-0">
          {/* Official Concrete Fair & RVCE Brand Lockup */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3.5 group focus-visible:outline-2 focus-visible:outline-[#3b0924] min-w-0">
            <div className="size-9 sm:size-10 rounded-lg border border-[#eadfd4] bg-white grid place-items-center shadow-xs overflow-hidden group-hover:border-[#3b0924] transition-colors p-1 shrink-0">
              <img
                src="/theme/concrete-fair-logo.png"
                alt="Concrete Fair 2026 Official Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="size-9 sm:size-10 rounded-lg border border-[#eadfd4] bg-white grid place-items-center shadow-xs overflow-hidden group-hover:border-[#3b0924] transition-colors p-1 shrink-0 hidden sm:grid">
              <img
                src="/theme/rvce-logo.png"
                alt="RVCE Crest"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-tight min-w-0">
              <span className="font-sans font-black text-sm sm:text-base tracking-tight text-[#3b0924] uppercase group-hover:text-[#521331] transition-colors truncate">
                CONCRETE FAIR <span className="text-[#a98b78] font-bold">2026</span>
              </span>
              <span className="text-[10px] text-[#77666a] uppercase tracking-wider font-semibold truncate">
                RVCE Civil Engineering
              </span>
            </div>
          </Link>

          <span className="hidden md:inline-block h-6 w-px bg-[#eadfd4]" />

          {/* Department of Civil Engineering & ICI Chapter */}
          <div className="hidden md:flex items-center gap-3">
            <div className="size-7 rounded-md border border-[#eadfd4] overflow-hidden bg-white p-0.5 shrink-0 hidden lg:block">
              <img
                src="/theme/ici-logo.jpg"
                alt="ICI Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-xs font-bold tracking-tight text-[#34252b]">
                Department of Civil Engineering
              </span>
              <span className="text-[10px] text-[#77666a] tracking-normal">
                RVCE · In association with ICI Student Chapter
              </span>
            </div>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname === link.href
            return (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  'text-[13px] tracking-wide transition-colors py-1 relative font-medium',
                  active
                    ? 'text-[#3b0924] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#3b0924]'
                    : 'text-[#77666a] hover:text-[#3b0924]',
                )}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right Action: Register Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/register"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 bg-[#3b0924] hover:bg-[#521331] text-[#fff8ef] rounded-lg font-sans text-xs font-semibold tracking-wide transition-all shadow-sm hover:shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3b0924] whitespace-nowrap"
          >
            <span>Register Now</span>
            <ArrowUpRight className="size-3.5" />
          </Link>

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden shrink-0 flex items-center justify-center size-9 sm:size-10 rounded-lg bg-[#f4e9dc] text-[#3b0924] border border-[#d8c2ab] hover:bg-[#eadfd4] transition-all cursor-pointer shadow-2xs"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#fff8ef] border-b border-[#eadfd4] px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3 font-sans text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#34252b] hover:text-[#3b0924] font-medium py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#eadfd4]">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#3b0924] text-[#fff8ef] rounded-full text-xs font-semibold"
            >
              <span>Register Now (Google Form)</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
