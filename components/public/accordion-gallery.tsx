'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Trophy, MapPin, Calendar, Clock } from 'lucide-react'

export interface AccordionGalleryItem {
  image: string
  label: string
  link?: string
  category?: string
  code?: string
  description?: string
  date?: string
  time?: string
  venue?: string
  prizes?: string
  fee?: number | string
  badge?: string
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[]
  defaultIndex?: number
  expandRatio?: number
  trigger?: 'hover' | 'click'
  className?: string
  height?: string
}

export default function AccordionGallery({
  items,
  defaultIndex = 2,
  expandRatio = 0.52,
  trigger = 'hover',
  className = '',
  height = 'h-[640px] sm:h-[560px] lg:h-[620px]',
}: AccordionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    if (defaultIndex >= 0 && defaultIndex < items.length) {
      return defaultIndex
    }
    return 0
  })

  const count = items.length
  // When one item is expanded, the remaining items share the rest of the flex proportion evenly
  const collapsedRatio = count > 1 ? (1 - expandRatio) / (count - 1) : 1

  const handleInteraction = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <div
      className={`w-full relative select-none rounded-2xl sm:rounded-3xl overflow-hidden border border-[#d8c2ab]/40 bg-[#1d0411] shadow-[0_25px_60px_-15px_rgba(42,5,25,0.3)] ${height} ${className}`}
      role="region"
      aria-label="Events Accordion Gallery"
    >
      {/* Background blueprint grid watermark */}
      <div className="absolute inset-0 blueprint-grid-dark opacity-20 pointer-events-none z-0" />

      {/* Accordion Panels Container */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row">
        {items.map((item, index) => {
          const isExpanded = activeIndex === index
          const flexValue = isExpanded ? expandRatio : collapsedRatio

          return (
            <article
              key={`${item.label}-${index}`}
              id={`accordion-panel-${index}`}
              aria-labelledby={`accordion-heading-${index}`}
              onMouseEnter={trigger === 'hover' ? () => handleInteraction(index) : undefined}
              style={{
                flex: `${flexValue} ${flexValue} 0%`,
                transition: 'flex 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="relative overflow-hidden group outline-none border-b md:border-b-0 md:border-r border-[#75435c]/40 last:border-b-0 last:border-r-0 will-change-[flex]"
            >
              {/* Background Image with smooth zoom */}
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  priority={index === defaultIndex}
                  className={`object-cover object-center transition-transform duration-700 ease-out ${
                    isExpanded
                      ? 'scale-105 filter-none brightness-100'
                      : 'scale-100 filter grayscale contrast-125 brightness-75 group-hover:brightness-90 group-hover:filter-none'
                  }`}
                />

                {/* Layered cinematic gradient overlays with deep wine undertone */}
                <div
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    isExpanded
                      ? 'bg-gradient-to-t from-[#1d0411]/95 via-[#2a0519]/55 to-black/25'
                      : 'bg-[#1d0411]/65 group-hover:bg-[#1d0411]/45'
                  }`}
                />

                {/* Subtle sand/gold accent border on expanded panel */}
                {isExpanded && (
                  <div className="absolute inset-0 border-2 border-[#d8c2ab]/50 pointer-events-none z-20" />
                )}
              </div>

              {/* Watermark Index Number (e.g. 01, 02) */}
              <div
                className={`absolute top-4 left-4 z-20 font-serif font-light transition-all duration-500 pointer-events-none tabular-nums ${
                  isExpanded
                    ? 'text-4xl sm:text-5xl text-[#d8c2ab] opacity-90'
                    : 'text-2xl sm:text-3xl text-white/50 group-hover:text-white/80'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Top Right Floating Badge */}
              {item.category && (
                <div
                  className={`absolute top-4 right-4 z-20 transition-all duration-500 ${
                    isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 md:opacity-0'
                  }`}
                >
                  <span className="bg-[#3b0924]/90 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[9px] text-[#d8c2ab] uppercase tracking-widest border border-[#75435c] shadow-md">
                    {item.code ? `${item.code} · ` : ''}
                    {item.category}
                  </span>
                </div>
              )}

              {/* COLLAPSED STATE: Native Button Trigger with ARIA & Keyboard support */}
              <button
                type="button"
                onClick={() => handleInteraction(index)}
                onFocus={() => handleInteraction(index)}
                aria-expanded={isExpanded}
                aria-controls={`accordion-content-${index}`}
                aria-label={`Expand ${item.label} specifications`}
                className={`absolute inset-0 z-20 w-full h-full text-left bg-transparent border-none p-0 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#d8c2ab] focus-visible:ring-inset transition-opacity duration-300 ${
                  isExpanded ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'
                }`}
              >
                {/* Desktop: Vertical rotated text */}
                <div className="hidden md:flex flex-col justify-end p-5 h-full">
                  <div className="flex items-center gap-3 [writing-mode:vertical-rl] rotate-180 origin-center text-white/90">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-[#d8c2ab] uppercase font-semibold">
                      {item.category || 'EVENT'}
                    </span>
                    <span className="font-serif text-lg font-medium tracking-tight whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#d8c2ab] mt-4 self-center" />
                </div>

                {/* Mobile: Horizontal bar */}
                <div className="md:hidden flex items-center justify-between px-3 sm:px-4 h-full bg-[#1d0411]/85 backdrop-blur-xs">
                  <div className="flex items-center gap-2 pl-7 min-w-0">
                    <span className="font-serif text-sm sm:text-base text-white font-medium truncate">
                      {item.label}
                    </span>
                    {item.category && (
                      <span className="shrink-0 font-mono text-[8px] sm:text-[9px] text-[#d8c2ab] uppercase px-1.5 py-0.5 rounded bg-white/10">
                        {item.category}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-[8px] sm:text-[9px] text-[#f5d58f] font-semibold tracking-wider bg-[#3b0924] px-2 py-0.5 rounded border border-[#75435c]">
                    TAP TO VIEW
                  </span>
                </div>
              </button>

              {/* EXPANDED STATE: Rich Cinematic Details */}
              <div
                id={`accordion-content-${index}`}
                className={`relative z-20 h-full flex flex-col justify-end p-4 sm:p-8 lg:p-10 text-white transition-all duration-500 ease-out overflow-y-auto md:overflow-hidden ${
                  isExpanded
                    ? 'opacity-100 translate-y-0 pointer-events-auto delay-100'
                    : 'opacity-0 translate-y-6 pointer-events-none'
                }`}
              >
                <div className="space-y-2.5 sm:space-y-4 max-w-xl">
                  {/* Category & Tag row */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] text-[#d8c2ab] uppercase font-semibold">
                      {item.code ? item.code : 'FLAGSHIP EVENT'}
                    </span>
                    {item.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-[#521331] text-[#eadfd4] border border-[#75435c] font-mono text-[8px] sm:text-[9px] uppercase tracking-wider">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Main Event Headline */}
                  <h3
                    id={`accordion-heading-${index}`}
                    className="font-serif text-xl sm:text-3xl lg:text-4xl text-white font-medium tracking-tight leading-tight text-balance"
                  >
                    {item.label}
                  </h3>

                  {/* Description */}
                  {item.description && (
                    <p className="text-[11px] sm:text-sm text-[#eadfd4] leading-relaxed font-sans line-clamp-2 sm:line-clamp-3 text-pretty">
                      {item.description}
                    </p>
                  )}

                  {/* Specifications & Highlights Row */}
                  <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-1.5 sm:gap-y-2 pt-1 sm:pt-2 text-[11px] sm:text-xs font-mono text-[#eadfd4]">
                    {item.prizes && (
                      <div className="flex items-center gap-1.5 text-[#d8c2ab]">
                        <Trophy className="size-3 sm:size-3.5 shrink-0" aria-hidden="true" />
                        <span className="font-semibold tabular-nums">{item.prizes}</span>
                      </div>
                    )}
                    {item.venue && (
                      <div className="flex items-center gap-1.5 text-[#eadfd4]">
                        <MapPin className="size-3 sm:size-3.5 text-[#d8c2ab] shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-[170px] sm:max-w-[200px]">{item.venue}</span>
                      </div>
                    )}
                    {(item.date || item.time) && (
                      <div className="flex items-center gap-1.5 text-[#eadfd4]/90">
                        <Clock className="size-3 sm:size-3.5 text-[#d8c2ab] shrink-0" aria-hidden="true" />
                        <span className="tabular-nums">{[item.date, item.time].filter(Boolean).join(' · ')}</span>
                      </div>
                    )}
                  </div>

                  {/* Action Link & Registration Button (Wine Burgundy Theme) */}
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-2 sm:pt-3">
                    <Link
                      href={item.link || '/register'}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-full bg-[#521331] hover:bg-[#75435c] text-[#fff8ef] hover:text-white border border-[#d8c2ab]/40 font-sans text-[11px] sm:text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c2ab]"
                    >
                      <span>Register For Event</span>
                      <ArrowUpRight className="size-3 sm:size-3.5 text-[#d8c2ab]" aria-hidden="true" />
                    </Link>

                    {item.link && (
                      <Link
                        href={item.link}
                        className="inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 sm:py-3 rounded-full bg-[#2a0519]/80 hover:bg-[#3b0924] text-white font-sans text-[11px] sm:text-xs font-medium tracking-wide transition-colors border border-[#75435c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d8c2ab]"
                      >
                        <span>Specifications</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
export { AccordionGallery }
