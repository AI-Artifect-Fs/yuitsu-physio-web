import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, MessageCircle } from 'lucide-react'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/content'
import {
  SectionHeader,
  APPLE_EASE,
} from './MotionPrimitives'
import { trackClinicEvent } from '../utils/analytics'

interface InsuranceFaqSectionProps {
  lang: Lang
}

export function InsuranceFaqSection({ lang }: InsuranceFaqSectionProps) {
  const t = COPY[lang].faq
  const bookingCopy = COPY[lang].booking
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const waInquireUrl = buildWhatsAppUrl(
    CLINIC_WHATSAPP_NUMBER,
    bookingCopy.directCard.inquireMsg,
  )

  return (
    <section
      id="faq"
      className="relative py-24 sm:py-32 bg-[#0A0A0E] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
          className="mb-12 sm:mb-14"
        />

        {/* Practical FAQ Accordion + Sidebar Quick Inquiry CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-8 border-t border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: APPLE_EASE }}
            className="lg:col-span-4 space-y-6"
          >
            <div className="surface-card rounded-[24px] p-6 space-y-4">
              <h3 className="text-[20px] font-bold text-[#F5F5F7]">
                {t.quickAskTitle}
              </h3>
              <p className="text-[14px] text-[#E4E4E7] leading-relaxed">
                {t.quickAskDesc}
              </p>
              <a
                href={waInquireUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_booking"
                onClick={() => trackClinicEvent('whatsapp_click', { location: 'faq' })}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[14px] px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.quickAskCta}</span>
              </a>
            </div>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {t.items.map((faq, idx) => {
              const isOpen = openIdx === idx
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: APPLE_EASE }}
                  className="py-4"
                >
                  <button
                    id={`faq-toggle-${idx}`}
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full min-h-[48px] flex items-center justify-between gap-4 text-left group cursor-pointer py-1"
                  >
                    <span
                      className={`text-[16px] sm:text-[18px] font-semibold transition-colors ${
                        isOpen
                          ? 'text-[#FDBB41]'
                          : 'text-[#F5F5F7] group-hover:text-[#FDBB41]'
                      }`}
                    >
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                      className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#FDBB41] text-[#060608]'
                          : 'bg-white/[0.05] group-hover:bg-white/[0.1] text-[#FDBB41]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.36, ease: APPLE_EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 pb-2 pr-10 text-[15px] text-[#E4E4E7] leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
