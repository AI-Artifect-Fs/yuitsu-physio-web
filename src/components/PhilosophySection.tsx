import { useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { Check } from 'lucide-react'
import { COPY, type Lang } from '../data/content'
import { ScrollLitText, MaskedReveal, APPLE_EASE } from './MotionPrimitives'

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

function StackingStageCard({ stage, idx, total, lang }: StackingStageCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const isLast = idx === total - 1

  // Scroll progress while this card is being covered by the next card
  const { scrollYProgress: coverProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  })
  const smoothCover = useSpring(coverProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  })

  // Scroll progress as this card enters the viewport (drives interior Ken Burns photo push)
  const { scrollYProgress: enterProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start 0.2'],
  })
  const smoothEnter = useSpring(enterProgress, {
    stiffness: 140,
    damping: 28,
  })

  // Apple 3D perspective tilt-back + depth scale + dim veil when covered
  const scale = useTransform(smoothCover, [0, 1], [1, isLast ? 1 : 0.92])
  const rotateX = useTransform(smoothCover, [0, 1], [0, isLast ? 0 : -4.2])
  const dimOpacity = useTransform(smoothCover, [0, 1], [0, isLast ? 0 : 0.46])
  const imageScale = useTransform(smoothEnter, [0, 1], [1.12, 1.0])

  // Incremental top offsets safely below fixed glass navbar (~72px)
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
        {/* Subtle top specular highlight */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Narrative Content */}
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

            {/* Subtle 3-step progress bar inside card */}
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

          {/* Photographic Layer with scroll-synced Ken Burns push */}
          <div className="lg:col-span-6 relative min-h-[280px] sm:min-h-[340px] lg:min-h-[440px] overflow-hidden bg-[#0A0A0D] order-1 lg:order-2">
            <motion.img
              style={{ scale: imageScale }}
              src={stage.image}
              alt={stage.imageCaption}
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

        {/* Depth dimming veil when covered by the next stacked card */}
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

  const manifestoText =
    lang === 'zh'
      ? '止痛，只是第一步。我哋唔係腳痛醫腳，而係治標又治本，從根源幫你搵返無痛活動。'
      : 'Pain relief is only the first step. We don’t just chase symptoms—we resolve the root cause and rebuild durable, pain-free movement.'

  return (
    <section
      id="philosophy"
      className="relative py-24 sm:py-32 bg-[#09090C] border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Chapter header with Apple Scroll-Lit manifesto reveal */}
        <div className="mb-14 sm:mb-20">
          <MaskedReveal>
            <p className="font-mono-tech text-[12px] tracking-[0.18em] uppercase text-[#FDBB41] mb-5">
              {t.chapter}
            </p>
          </MaskedReveal>

          <ScrollLitText
            text={manifestoText}
            highlightSubstrings={
              lang === 'zh' ? ['治標又治本'] : ['resolve the root cause']
            }
            splitByWord={lang === 'en'}
            className={`text-[30px] sm:text-[44px] xl:text-[52px] font-bold max-w-5xl leading-[1.24] ${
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
                className="flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium bg-white/[0.05] hover:bg-[#FDBB41] text-[#F4F4F6] hover:text-[#060608] border border-white/[0.09] hover:border-transparent transition-colors duration-200 cursor-pointer"
              >
                <span className="font-mono-tech text-[11px]">{stage.index}</span>
                <span>{stage.eyebrow}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Apple-style 3D Perspective Sticky Stacking Cards Deck */}
        <div className="space-y-8 lg:space-y-14 pb-4 lg:pb-16">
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
      </div>
    </section>
  )
}
