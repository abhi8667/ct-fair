'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, ArrowRight, X } from 'lucide-react'

export function TopNoticeBanner() {
  const [dismissed, setDismissed] = useState(false)

  // Allow users to dismiss if desired, but default to visible
  useEffect(() => {
    try {
      const isDismissed = sessionStorage.getItem('cf26_spot_notice_dismissed')
      if (isDismissed === 'true') {
        setDismissed(true)
      }
    } catch {
      // ignore
    }
  }, [])

  const handleDismiss = () => {
    setDismissed(true)
    try {
      sessionStorage.setItem('cf26_spot_notice_dismissed', 'true')
    } catch {
      // ignore
    }
  }

  if (dismissed) return null

  return (
    <div
      role="region"
      aria-label="Important Conclave Advisory"
      className="relative z-50 bg-[#801b3b] text-[#fff8ef] border-b border-[#a82b52] shadow-sm font-sans"
    >
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-10 py-2 sm:py-2.5 flex items-center justify-between gap-3 text-xs sm:text-[13px]">
        {/* Left: Animated Icon + Tag + Text */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="relative flex shrink-0 size-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f5d58f] opacity-80" />
            <span className="relative inline-flex rounded-full size-2.5 bg-[#f5d58f]" />
          </span>

          <span className="shrink-0 px-2 py-0.5 rounded bg-[#3b0924] text-[#f5d58f] text-[10px] font-mono font-extrabold tracking-wider uppercase border border-[#b88e3e]/40">
            IMPORTANT NOTICE
          </span>

          <p className="leading-snug truncate sm:text-clip">
            <strong className="text-white font-bold">On-Spot Registration &amp; Accommodation Advisory:</strong>{' '}
            <span className="text-[#f5d58f] font-semibold">
              Participants opting for on-the-spot registration will not be eligible to claim accommodation facilities.
            </span>{' '}
            <span className="text-[#eadfd4] hidden md:inline">
              Kindly register in advance to reserve hostel/dormitory stay.
            </span>
          </p>
        </div>

        {/* Right: Quick Link + Close Button */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/register"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#3b0924] hover:bg-[#521331] text-[#f5d58f] hover:text-white text-[11px] font-bold tracking-wide transition-colors border border-[#75435c]"
          >
            <span>Register in Advance</span>
            <ArrowRight className="size-3" />
          </Link>

          <button
            type="button"
            onClick={handleDismiss}
            className="p-1 rounded-md text-[#eadfd4]/70 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Dismiss banner"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
