import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { COPY, type Lang } from '../data/content'
import {
  ScrollLitText,
  MaskedReveal,
  SpotlightCard,
  APPLE_EASE,
} from './MotionPrimitives'

interface PhilosophySectionProps {
  lang: Lang
}

interface StageData {
  readonly index: string
  readonly eyebrow: string
  readonly title: string
  readonly body: string
  readonly highlights: readonly string[]
  readonly image: string
  readonly imageCaption: string
}

interface StackingStageCardProps {
  stage: StageData
  idx: number
  total: number
  lang: Lang
}

const STAGE_IMAGE_DIMS = [
  { width: 1400, height: 1055 },
  { width: 840, height: 1120 },
  { width: 1000, height: 1211 },
]

function StackingStageCard({ stage, idx, total, lang }: StackingStageCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isLast = idx === total - 1
  const dims = STAGE_IMAGE_DIMS[idx] ?? { width: 1200, height: 900 }

  const { scrollYProgress: coverProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  })
  const smoothCover = useSpring(coverProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  })

  const { scrollYProgress: enterProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 0.2'],
  })
  const smoothEnter = useSpring(enterProgress, {
    stiffness: 140,
    damping: 28,
  })

  const scale = useTransform(smoothCover, [0, 1], [1, isLast ? 1 : 0.92])
  const rotateX = useTransform(smoothCover, [0, 1], [0, isLast ? 0 : -4.2])
  const dimOpacity = useTransform(smoothCover, [0, 1], [0, isLast ? 0 : 0.46])
  const imageScale = useTransform(smoothEnter, [0, 1], [1.12, 1.0])

  const stickyTopPx = 92 + idx * 24

  return (
    <div
      id={`philosophy-card-${stage.index}`}
      ref={cardRef}
      className="lg:sticky will-change-transform"
      style={{
        top: `${stickyTopPx}px`,
        zIndex: 10 + idx,
        perspective: '1200px',
      }}
    >
      <motion.article
        style={{
          scale,
          rotateX,
          transformStyle: 'preserve-3d',
        }}
        className="relative max-w-[640px] mx-auto lg:max-w-none rounded-[28px] overflow-hidden border border-white/[0.1] bg-[#121217] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.92)] origin-top will-change-transform"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6 order-2 lg:order-1">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[13px] font-semibold text-[#FDBB41]">
                    {stage.index}
                  </span>
                  <span className="h-px w-8 bg-[#FDBB41]/60" />
                  <span className="text-[12px] sm:text-[13px] tracking-[0.08em] uppercase text-[#E4E4E7]">
                    {stage.eyebrow}
                  </span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#B8B8C2]">
                  {stage.index} / 0{total}
                </span>
              </div>

              <h3
                className={`text-[26px] sm:text-[32px] lg:text-[36px] font-bold text-[#F5F5F7] mb-4 ${
                  lang === 'zh' ? 'display-zh' : 'display-tight'
                }`}
              >
                {stage.title}
              </h3>

              <p className="text-[15px] sm:text-[16px] text-[#E4E4E7] leading-relaxed mb-7">
                {stage.body}
              </p>

              <ul className="space-y-3">
                {stage.highlights.map((point, pIdx) => (
                  <motion.li
                    key={point}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: 0.08 * pIdx, ease: APPLE_EASE }}
                    className="flex items-start gap-3 text-[14.5px] sm:text-[15px] text-[#E4E4E7]"
                  >
                    <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#FDBB41]/15 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-[#FDBB41]" strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-white/[0.07] flex items-center gap-2">
              {Array.from({ length: total }).map((_, dotIdx) => (
                <div
                  key={dotIdx}
                  className={`h-[3px] rounded-full transition-all duration-300 ${
                    dotIdx === idx
                      ? 'w-12 bg-[#FDBB41]'
                      : dotIdx < idx
                        ? 'w-6 bg-[#FDBB41]/40'
                        : 'w-6 bg-white/[0.12]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[440px] overflow-hidden bg-[#0A0A0D] order-1 lg:order-2">
            <motion.img
              style={{ scale: imageScale }}
              src={stage.image}
              alt={stage.imageCaption}
              width={dims.width}
              height={dims.height}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover will-change-transform ${
                idx === 1 ? 'object-[50%_26%]' : 'object-center'
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#121217]/90 via-[#121217]/15 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-[#121217]/10 lg:to-[#121217]/55" />
            <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FDBB41] mb-1">
                  STAGE {stage.index}
                </p>
                <p className="text-[14px] sm:text-[15px] font-medium text-[#F5F5F7]">
                  {stage.imageCaption}
                </p>
              </div>
              <span className="font-mono-tech text-[34px] font-bold text-white/15 leading-none select-none">
                {stage.index}
              </span>
            </div>
          </div>
        </div>

        {!isLast && (
          <motion.div
            style={{ opacity: dimOpacity }}
            className="hidden lg:block absolute inset-0 bg-[#060608] pointer-events-none"
          />
        )}
      </motion.article>
    </div>
  )
}

export function PhilosophySection({ lang }: PhilosophySectionProps) {
  const t = COPY[lang].philosophy

  const scrollToCard = (indexStr: string) => {
    const el = document.getElementById(`philosophy-card-${indexStr}`)
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - 96
    window.scrollTo({ top: y, behavior: 'smooth' })
  }

  return (
    <section
      id="philosophy"
      className="relative py-24 sm:py-32 bg-[#09090C] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Chapter header with Apple Scroll-Lit manifesto reveal rendered as semantic <h2> */}
        <div className="mb-14 sm:mb-20">
          <MaskedReveal>
            <p className="font-mono-tech text-[12px] tracking-[0.18em] uppercase text-[#FDBB41] mb-5">
              {t.chapter}
            </p>
          </MaskedReveal>

          <ScrollLitText
            as="h2"
            text={t.manifesto}
            highlightSubstrings={[...t.manifestoHighlight]}
            splitByWord={lang === 'en'}
            className={`text-[28px] sm:text-[42px] xl:text-[50px] font-bold max-w-5xl leading-[1.24] ${
              lang === 'zh' ? 'display-zh' : 'display-tight'
            }`}
          />

          <div className="mt-8 flex flex-wrap items-center justify-end gap-2 pt-6 border-t border-white/[0.07]">
            {t.stages.map((stage) => (
              <motion.button
                key={stage.index}
                id={`philosophy-tab-${stage.index}`}
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToCard(stage.index)}
                className="min-h-[44px] flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium bg-white/[0.05] hover:bg-[#FDBB41] text-[#F4F4F6] hover:text-[#060608] border border-white/[0.09] hover:border-transparent transition-colors duration-200 cursor-pointer"
              >
                <span className="font-mono-tech text-[11px]">{stage.index}</span>
                <span>{stage.eyebrow}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Apple-style 3D Perspective Sticky Stacking Cards Deck */}
        <div className="space-y-8 lg:space-y-14 pb-8 lg:pb-16">
          {t.stages.map((stage, idx) => (
            <StackingStageCard
              key={stage.index}
              stage={stage}
              idx={idx}
              total={t.stages.length}
              lang={lang}
            />
          ))}
        </div>

        {/* 8 Clinic Treatment & Assessment Modalities Grid */}
        <div
          id="treatments"
          data-scroll-anchor="true"
          className="mt-16 sm:mt-20 pt-16 border-t border-white/[0.08]"
        >
          <div className="max-w-3xl mb-10 sm:mb-12">
            <MaskedReveal>
              <p className="font-mono-tech text-[11.5px] tracking-[0.18em] uppercase text-[#FDBB41] mb-2">
                {t.treatmentsEyebrow}
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.06}>
              <h3 className="text-[26px] sm:text-[34px] font-bold text-[#F5F5F7] leading-tight">
                {t.treatmentsTitle}
              </h3>
            </MaskedReveal>
            <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-[#E4E4E7] leading-relaxed">
              {t.treatmentsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.treatments.map((item, idx) => (
              <motion.div
                key={item.id}
                id={`treatment-card-${item.id}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.25), ease: APPLE_EASE }}
                className="h-full"
              >
                <SpotlightCard className="surface-card surface-card-hover rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between gap-4">
                  <div className="relative z-20 space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[12px] font-bold text-[#FDBB41] bg-[#FDBB41]/12 border border-[#FDBB41]/30 rounded-full px-2.5 py-0.5">
                        {item.num}
                      </span>
                    </div>
                    <h4 className="text-[17px] font-bold text-[#F5F5F7] leading-snug">
                      {item.title}
                    </h4>

                    <div className="space-y-2.5 pt-2 border-t border-white/[0.07] text-[13px] leading-relaxed">
                      <div>
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#FDBB41] block">
                          {t.suitableLabel}
                        </span>
                        <p className="text-[#E4E4E7] mt-0.5">{item.suitable}</p>
                      </div>
                      <div>
                        <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#C8C8D0] block">
                          {t.processLabel}
                        </span>
                        <p className="text-[#D4D4DC] mt-0.5">{item.process}</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-20 pt-3 border-t border-white/[0.07] text-[12.5px] leading-relaxed">
                    <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#B8B8C2] block mb-0.5">
                      {t.notesLabel}
                    </span>
                    <p className="text-[#C8C8D0]">{item.notes}</p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-[13px] text-[#B8B8C2] leading-relaxed">
            {t.treatmentsDisclaimer}
          </p>
        </div>
      </div>
    </section>
  )
}
