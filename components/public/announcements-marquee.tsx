'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export interface MarqueeAnnouncement {
  id: string
  badge: string
  badgeVariant?: 'wine' | 'sand' | 'gold' | 'urgent'
  title: string
  detail: string
  linkText?: string
  href?: string
}

const DEFAULT_ANNOUNCEMENTS: MarqueeAnnouncement[] = [
  {
    id: 'spot-reg-no-stay-alert',
    badge: 'IMPORTANT ADVISORY',
    badgeVariant: 'urgent',
    title: 'On-Spot Registrations Not Eligible For Accommodation',
    detail: 'Participants opting for on-the-spot registration will not be eligible to claim accommodation facilities. Please register in advance.',
    linkText: 'Register in Advance',
    href: '/register',
  },
  {
    id: 'registration-deadline',
    badge: 'CLOSING TODAY · 29 NOV',
    badgeVariant: 'urgent',
    title: 'Online Registration Closes Today at 11:59 AM (29 Nov)',
    detail: 'Final opportunity to register online for all 8 national challenges at ₹ 150 / person (On-Spot Registration at Venue: ₹ 150 / person).',
    linkText: 'Register Now',
    href: '/register',
  },
  {
    id: 'spot-registration',
    badge: 'ON-SPOT ADMISSION',
    badgeVariant: 'gold',
    title: 'On-Spot Registration Available at ₹ 150 / person',
    detail: 'Direct walk-in registration available at venue desk (Note: Accommodation NOT available for on-spot registrants).',
    linkText: 'Fee Details',
    href: '/register',
  },
  {
    id: 'fees-stay',
    badge: 'FEES & STAY',
    badgeVariant: 'gold',
    title: 'Registration ₹ 150 / person · Outstation Stay ~₹ 350',
    detail: 'Official delegate access to all 8 events with student accommodation arranged for advance online registrants upon request.',
    linkText: 'Fee Details',
    href: '/register',
  },
  {
    id: 'prize-pool',
    badge: 'PRIZE POOL',
    badgeVariant: 'sand',
    title: '₹ 1,30,000 Total Prize Pool',
    detail: 'National-level competitive prizes across 6 Technical Challenges & 2 Non-Technical Events.',
    linkText: 'Competitions',
    href: '/events',
  },
  {
    id: 'schedule-dates',
    badge: 'DATES & VENUE',
    badgeVariant: 'wine',
    title: '30 Nov & 01 Dec 2026',
    detail: 'Hosted at the Department of Civil Engineering, RV College of Engineering, Bengaluru.',
    linkText: 'Full Schedule',
    href: '/schedule',
  },
  {
    id: 'conarch-specs',
    badge: 'EVENT UPDATE · CONARCH',
    badgeVariant: 'sand',
    title: 'CONarch Format Confirmed',
    detail: '4 participants per team · 20-min Arch & Truss Quiz · Top 5 qualifying teams build physical arch.',
    linkText: 'Event Brief',
    href: '/events',
  },
  {
    id: 'delegates-legacy',
    badge: 'NATIONAL CONCLAVE',
    badgeVariant: 'wine',
    title: '13th Edition · 600+ Delegates',
    detail: 'Premier symposium organized in association with the Indian Concrete Institute (ICI) Student Chapter.',
    linkText: 'About Fest',
    href: '/about',
  },
  {
    id: 'whatsapp-secretariat',
    badge: 'HELPDESK · WHATSAPP',
    badgeVariant: 'gold',
    title: 'Instant Coordinator Support Available',
    detail: 'Registration & event queries: Prateek (+91 95907 93555), Swathi (+91 83102 76278), Vishal (+91 93800 86451).',
    linkText: 'Chat on WhatsApp',
    href: 'https://wa.me/919590793555',
  },
]

export function AnnouncementsMarquee({ items = DEFAULT_ANNOUNCEMENTS }: { items?: MarqueeAnnouncement[] }) {
  // Duplicate list to achieve a seamless, continuous infinite scroll loop
  const displayItems = [...items, ...items]

  return (
    <div
      aria-label="Important Event Announcements, Deadlines, and Conclave Information"
      className="relative w-full overflow-hidden bg-[#1f0412] text-[#fff8ef] border-y-2 border-[#b88e3e]/40 select-none shadow-md"
    >
      {/* Subtle edge fades to blend smoothly into surrounding layout */}
      <div className="pointer-events-none absolute left-0 inset-y-0 w-8 sm:w-20 bg-gradient-to-r from-[#1f0412] via-[#1f0412]/90 to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 inset-y-0 w-8 sm:w-20 bg-gradient-to-l from-[#1f0412] via-[#1f0412]/90 to-transparent z-10" />

      {/* Marquee ticker track */}
      <div className="py-2.5 sm:py-3.5 flex items-center">
        {/* Left persistent label badge (visible on desktop and mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2 pl-3 sm:pl-6 pr-3 sm:pr-4 shrink-0 border-r border-[#75435c]/70 z-20 bg-[#1f0412] shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f5d58f] opacity-80" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f5d58f]" />
          </span>
          <span className="text-[10px] sm:text-[11px] tracking-[0.2em] uppercase font-black text-[#f5d58f] whitespace-nowrap">
            <span className="hidden sm:inline">CONCLAVE </span>BULLETIN
          </span>
        </div>

        {/* Continuous ticker track with pause on hover/active */}
        <div className="animate-marquee group flex items-center gap-8 sm:gap-12 pl-4">
          {displayItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="inline-flex items-center gap-2.5 sm:gap-3 text-xs sm:text-[13px] whitespace-nowrap shrink-0 group/item"
            >
              {/* Category / Urgency Tag */}
              <span
                className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border transition-colors ${
                  item.badgeVariant === 'urgent'
                    ? 'bg-[#801b3b] text-[#fff8ef] border-[#a82b52]'
                    : item.badgeVariant === 'gold'
                    ? 'bg-[#b88e3e]/20 text-[#f5d58f] border-[#b88e3e]/50'
                    : item.badgeVariant === 'sand'
                    ? 'bg-[#d8c2ab]/20 text-[#d8c2ab] border-[#d8c2ab]/40'
                    : 'bg-[#3b0924] text-[#eadfd4] border-[#75435c]'
                }`}
              >
                {item.badge}
              </span>

              {/* Title / Bold Hook */}
              <span className="font-semibold text-white tracking-wide">
                {item.title}
              </span>

              {/* Supporting Detail */}
              <span className="text-[#eadfd4]/75 hidden sm:inline">
                — {item.detail}
              </span>

              {/* Action Link (if provided) */}
              {item.href && item.linkText && (
                <Link
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1 text-[#d8c2ab] hover:text-white font-semibold underline underline-offset-2 transition-colors ml-1"
                >
                  <span>{item.linkText}</span>
                  <ArrowUpRight className="size-3" />
                </Link>
              )}

              {/* Separator between announcements */}
              <span className="text-[#75435c] pl-3" aria-hidden="true">
                ■
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
