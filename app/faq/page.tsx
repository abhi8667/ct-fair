'use client'

import Link from 'next/link'
import { Mail, Phone, MapPin, Info, ArrowUpRight } from 'lucide-react'
import { PublicHeader } from '@/components/public/public-header'
import { PublicFooter } from '@/components/public/public-footer'
import { FAQAccordion } from '@/components/public/faq-accordion'
import { conclaveInfo } from '@/lib/data'

export default function PublicFAQPage() {
  return (
    <div className="min-h-[100dvh] bg-[#fff8ef] text-[#34252b] flex flex-col font-sans selection:bg-[#3b0924] selection:text-[#fff8ef]">
      <PublicHeader />

      <main className="flex-1 w-full pt-32 pb-24 px-4 sm:px-6 lg:px-12">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="border-b border-[#eadfd4] pb-8 space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-5 h-0.5 bg-[#3b0924]" aria-hidden="true" />
              <span className="text-xs uppercase tracking-widest text-[#a98b78] font-bold">
                CONCRETE FAIR 2026 — FREQUENTLY ASKED QUESTIONS
              </span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#34252b] font-normal tracking-tight uppercase text-balance">
              Frequently Asked Questions
            </h1>
            <p className="font-serif text-xl sm:text-2xl italic text-[#77666a] mt-2 max-w-2xl font-light text-pretty">
              Find answers regarding event schedules, team compositions, coordinator contacts, and registration via Google Form.
            </p>
          </div>

          {/* Quick Notice Banner */}
          <div className="bg-white border-l-4 border-[#801b3b] p-6 rounded-r-2xl border-y border-r border-[#eadfd4] flex items-start gap-4 shadow-2xs">
            <Info className="size-5 text-[#801b3b] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-serif text-lg text-[#34252b] font-medium flex items-center gap-2">
                <span>Official Registration &amp; Accommodation Advisory</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#801b3b] text-white uppercase font-bold">Important</span>
              </h4>
              <p className="text-xs text-[#77666a] leading-relaxed">
                Online registration for all 8 events is ₹ 150 per person via Google Form (Closes today at 11:59 AM, 29 November 2026). On-spot registration is available at the venue desk for ₹ 150 per person. <strong>Crucial Notice:</strong> Participants opting for on-the-spot registration will <strong>not be eligible to claim accommodation facilities</strong>. Outstation accommodation (~₹ 350) is reserved exclusively for delegates who register in advance.
              </p>
            </div>
          </div>

          {/* FAQ Accordion */}
          <FAQAccordion />

          {/* Contact Directory */}
          <div className="bg-white border border-[#eadfd4] p-8 rounded-3xl space-y-6 shadow-2xs">
            <h3 className="font-serif text-2xl text-[#34252b] font-medium">
              Conclave Secretariat &amp; WhatsApp Contacts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
              <div className="space-y-2 border-l-2 border-[#3b0924] pl-4">
                <span className="text-[10px] uppercase text-[#a98b78] font-bold block">EVENTS &amp; REGISTRATION</span>
                <div className="space-y-2">
                  {conclaveInfo.contactsCategorized.eventsAndRegistration.map((c) => (
                    <div key={c.name} className="space-y-0.5">
                      <p className="text-[#34252b] font-bold text-xs">{c.name}</p>
                      <a
                        href={`https://wa.me/${c.rawPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#3b0924] hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <span>WhatsApp:</span> {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-l-2 border-[#3b0924] pl-4">
                <span className="text-[10px] uppercase text-[#a98b78] font-bold block">GENERAL ENQUIRIES</span>
                <div className="space-y-2">
                  {conclaveInfo.contactsCategorized.general.map((c) => (
                    <div key={c.name} className="space-y-0.5">
                      <p className="text-[#34252b] font-bold text-xs">{c.name}</p>
                      <a
                        href={`https://wa.me/${c.rawPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#3b0924] hover:underline flex items-center gap-1 text-[11px]"
                      >
                        <span>WhatsApp:</span> {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-l-2 border-[#3b0924] pl-4">
                <span className="text-[10px] uppercase text-[#a98b78] font-bold block">INSTITUTION &amp; SOCIAL</span>
                <p className="text-[#34252b] font-bold text-sm">ICI Student Chapter RVCE</p>
                <p className="text-[#77666a]">Dept. of Civil Engineering, RVCE</p>
                <a href={`mailto:${conclaveInfo.email}`} className="text-[#3b0924] hover:underline block">{conclaveInfo.email}</a>
                <a href={conclaveInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-[#77666a] hover:underline block">{conclaveInfo.instagram}</a>
              </div>
            </div>

            <div className="pt-4 border-t border-[#eadfd4] flex items-center justify-between">
              <span className="text-xs text-[#77666a]">Ready to participate in Concrete Fair 2026?</span>
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#3b0924] hover:bg-[#521331] text-white rounded-full font-sans text-xs font-semibold"
              >
                <span>Go to Registration Form</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  )
}
