import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import { COPY, type Lang } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  APPLE_EASE,
} from './MotionPrimitives'

interface InsuranceFaqSectionProps {
  lang: Lang
}

export function InsuranceFaqSection({ lang }: InsuranceFaqSectionProps) {
  const t = COPY[lang].insuranceFaq
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section
      id="insurance-faq"
      className="relative py-24 sm:py-32 bg-[#0A0A0E] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
          className="mb-14"
        />

        {/* Unified For Patients Value Card with two balanced clinical pillars */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: APPLE_EASE }}
          className="mb-20"
        >
          <SpotlightCard className="surface-card rounded-[28px] p-7 sm:p-10 lg:p-11">
            <div className="relative z-20">
              <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#FDBB41] mb-6">
                {t.patientValue.label}
              </p>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
                {t.patientValue.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className={
                      idx === 1
                        ? 'pt-8 border-t border-white/[0.08] lg:pt-0 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:pl-12'
                        : ''
                    }
                  >
                    <h3 className="text-[22px] sm:text-[26px] font-bold text-[#F5F5F7] leading-snug mb-6">
                      {pillar.title}
                    </h3>
                    <ul className="space-y-4">
                      {pillar.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-[15px] text-[#F4F4F6] leading-relaxed"
                        >
                          <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#FDBB41]/15 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-[#FDBB41]" strokeWidth={3} />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Practical FAQ Accordion with smooth rotating icon & spring reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-14 border-t border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: APPLE_EASE }}
            className="lg:col-span-4"
          >
            <h3 className="text-[28px] sm:text-[32px] font-bold text-[#F5F5F7] leading-tight">
              {t.faqTitle}
            </h3>
            <p className="mt-3 text-[14px] sm:text-[15px] text-[#C8C8D0] leading-relaxed">
              {lang === 'zh'
                ? '涵蓋香港醫生轉介信要求、醫療保險收據、透明收費原則及首次評估安排。'
                : 'Covering Hong Kong referral guidelines, insurance receipts, fee transparency, and your first consultation.'}
            </p>
          </motion.div>

          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
            {t.faqs.map((faq, idx) => {
              const isOpen = openIdx === idx
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: APPLE_EASE }}
                  className="py-5"
                >
                  <button
                    id={`faq-toggle-${idx}`}
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left group cursor-pointer"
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
                      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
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
                        <p className="pt-4 pr-10 text-[15px] text-[#E4E4E7] leading-relaxed">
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
