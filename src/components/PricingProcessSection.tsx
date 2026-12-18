import { motion } from 'framer-motion'
import { Check, Clock, ArrowRight } from 'lucide-react'
import { COPY, type Lang } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  MaskedReveal,
  APPLE_EASE,
} from './MotionPrimitives'

interface PricingProcessSectionProps {
  lang: Lang
}

export function PricingProcessSection({ lang }: PricingProcessSectionProps) {
  const pricing = COPY[lang].pricing
  const firstVisit = COPY[lang].firstVisit

  return (
    <section
      id="pricing"
      className="relative py-24 sm:py-32 bg-[#09090C] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20">
        {/* SUB-BLOCK A: 單次收費標準 */}
        <div>
          <SectionHeader
            chapter={pricing.chapter}
            heading={pricing.heading}
            subheading={pricing.subheading}
            lang={lang}
            className="mb-12"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {pricing.plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: APPLE_EASE }}
                className="h-full"
              >
                <SpotlightCard
                  className={`surface-card rounded-[28px] p-7 sm:p-9 h-full flex flex-col justify-between gap-6 ${
                    idx === 0 ? 'border-[#FDBB41]/35' : ''
                  }`}
                >
                  <div className="relative z-20 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#FDBB41]/15 text-[#FDBB41] border border-[#FDBB41]/30">
                        {plan.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E4E4E7]">
                        <Clock className="w-3.5 h-3.5 text-[#FDBB41]" />
                        <span>{plan.duration}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="text-[24px] sm:text-[28px] font-bold text-[#F5F5F7]">
                        {plan.name}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-2.5">
                        <span className="text-[40px] sm:text-[48px] font-bold tracking-tight text-[#FDBB41] leading-none">
                          {plan.price}
                        </span>
                        <span className="text-[13.5px] font-mono-tech text-[#C8C8D0]">
                          {plan.unit}
                        </span>
                      </div>
                    </div>

                    <p className="text-[14.5px] sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                      {plan.summary}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                      {plan.highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-[14px] text-[#F4F4F6] leading-relaxed"
                        >
                          <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#FDBB41]/15 flex items-center justify-center">
                            <Check className="w-2.5 h-2.5 text-[#FDBB41]" strokeWidth={3} />
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="relative z-20 text-[12.5px] text-[#C8C8D0] pt-4 border-t border-white/[0.08] leading-relaxed">
                    {plan.note}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* 4-Item Transparent Fee Overview Strip */}
          <div className="mt-7 surface-card rounded-[24px] p-6 sm:p-7">
            <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#FDBB41] mb-4">
              {pricing.feeGuaranteesTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {pricing.feeGuarantees.map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl bg-[#0B0B10] border border-white/[0.07] p-4"
                >
                  <p className="text-[12px] text-[#B8B8C2] mb-1">{row.label}</p>
                  <p className="text-[14px] font-semibold text-[#F5F5F7]">
                    {row.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SUB-BLOCK B: 首次就診 7 步流程 */}
        <div id="first-visit" data-scroll-anchor="true" className="pt-14 border-t border-white/[0.08]">
          <div className="max-w-3xl mb-10">
            <MaskedReveal>
              <p className="font-mono-tech text-[11.5px] tracking-[0.18em] uppercase text-[#FDBB41] mb-2">
                {firstVisit.eyebrow}
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.06}>
              <h3 className="text-[26px] sm:text-[34px] font-bold text-[#F5F5F7] leading-tight">
                {firstVisit.title}
              </h3>
            </MaskedReveal>
            <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-[#E4E4E7] leading-relaxed">
              {firstVisit.sub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {firstVisit.steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: APPLE_EASE }}
                className="surface-card rounded-2xl p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono-tech text-[12px] font-bold text-[#060608] bg-[#FDBB41] rounded-full px-2.5 py-0.5">
                      {step.num}
                    </span>
                    {idx < firstVisit.steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#B8B8C2]/60 hidden lg:block" />
                    )}
                  </div>
                  <h4 className="text-[16px] font-bold text-[#F5F5F7] mb-1.5">
                    {step.title}
                  </h4>
                  <p className="text-[13.5px] text-[#E4E4E7] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
