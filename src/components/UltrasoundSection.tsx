import {
  useState,
  useRef,
  useEffect,
  type PointerEvent,
  type KeyboardEvent,
} from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion'
import { MoveVertical, Check } from 'lucide-react'
import { IMAGES } from '../assets'
import { COPY, type Lang } from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  MaskedReveal,
  APPLE_EASE,
} from './MotionPrimitives'

interface UltrasoundSectionProps {
  lang: Lang
}

export function UltrasoundSection({ lang }: UltrasoundSectionProps) {
  const t = COPY[lang].ultrasound
  const [splitPos, setSplitPos] = useState(52)
  const [isDragging, setIsDragging] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const comparatorCardRef = useRef<HTMLDivElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const userInteractedRef = useRef(false)
  const demoRanRef = useRef(false)

  const isComparatorInView = useInView(viewportRef, {
    once: true,
    amount: 0.45,
  })

  // One-time cinematic auto-scan sweep when comparator first enters view (stops instantly on user touch)
  useEffect(() => {
    if (!isComparatorInView || demoRanRef.current || userInteractedRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    demoRanRef.current = true
    let rafId = 0
    const startDelayMs = 380
    const durationMs = 2200
    const startTs = performance.now() + startDelayMs

    const easeInOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2

    const tick = (now: number) => {
      if (userInteractedRef.current) return
      if (now < startTs) {
        rafId = requestAnimationFrame(tick)
        return
      }
      const elapsed = now - startTs
      const p = Math.min(1, elapsed / durationMs)

      let val = 50
      if (p < 0.3) {
        const local = easeInOutSine(p / 0.3)
        val = 52 + (24 - 52) * local
      } else if (p < 0.72) {
        const local = easeInOutSine((p - 0.3) / 0.42)
        val = 24 + (76 - 24) * local
      } else {
        const local = easeInOutSine((p - 0.72) / 0.28)
        val = 76 + (50 - 76) * local
      }

      setSplitPos(Math.round(val))
      if (p < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isComparatorInView])

  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const smoothSection = useSpring(sectionProgress, {
    stiffness: 130,
    damping: 26,
  })
  const livePhotoY = useTransform(smoothSection, [0, 1], [32, -32])

  const { scrollYProgress: cardEnter } = useScroll({
    target: comparatorCardRef,
    offset: ['start end', 'start 0.32'],
  })
  const smoothCardEnter = useSpring(cardEnter, {
    stiffness: 140,
    damping: 26,
  })
  const comparatorScale = useTransform(smoothCardEnter, [0, 1], [0.93, 1])
  const comparatorOpacity = useTransform(smoothCardEnter, [0, 1], [0.6, 1])

  const updateFromClientY = (clientY: number) => {
    if (!viewportRef.current) return
    const rect = viewportRef.current.getBoundingClientRect()
    const rawPct = ((clientY - rect.top) / rect.height) * 100
    const clamped = Math.max(6, Math.min(94, Math.round(rawPct)))
    setSplitPos(clamped)
  }

  const handlePreset = (val: number) => {
    userInteractedRef.current = true
    setSplitPos(val)
  }

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    userInteractedRef.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
    updateFromClientY(e.clientY)
  }

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    updateFromClientY(e.clientY)
  }

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setIsDragging(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowUp') {
      userInteractedRef.current = true
      e.preventDefault()
      setSplitPos((prev) => Math.max(6, prev - 4))
    } else if (e.key === 'ArrowDown') {
      userInteractedRef.current = true
      e.preventDefault()
      setSplitPos((prev) => Math.min(94, prev + 4))
    }
  }

  return (
    <section
      id="ultrasound"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#060608] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle warm radial ambient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[840px] h-[440px] ambient-amber-glow pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
        />

        {/* Main layered showcase: Scroll-Expanding Vertical Comparator + Curtain-Revealed Live Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <motion.div
            ref={comparatorCardRef}
            style={{ scale: comparatorScale, opacity: comparatorOpacity }}
            className="lg:col-span-7 surface-card rounded-[28px] p-5 sm:p-7 flex flex-col justify-between will-change-transform"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#F5F5F7]">
                  {t.compareTitle}
                </h3>
                <p className="text-[13px] text-[#C8C8D0] mt-1">{t.compareHint}</p>
              </div>

              {/* Quick view presets (>=44px tap height) */}
              <div className="flex items-center gap-1.5 self-start sm:self-auto">
                <button
                  id="us-preset-injured"
                  type="button"
                  onClick={() => handlePreset(90)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    splitPos >= 80
                      ? 'bg-[#FDBB41] text-[#060608]'
                      : 'bg-white/[0.06] text-[#E4E4E7] hover:text-[#F5F5F7]'
                  }`}
                >
                  {lang === 'zh' ? '網球肘' : 'Injured'}
                </button>
                <button
                  id="us-preset-split"
                  type="button"
                  onClick={() => handlePreset(50)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    Math.abs(splitPos - 50) <= 5
                      ? 'bg-[#FDBB41] text-[#060608]'
                      : 'bg-white/[0.06] text-[#E4E4E7] hover:text-[#F5F5F7]'
                  }`}
                >
                  50 / 50
                </button>
                <button
                  id="us-preset-healthy"
                  type="button"
                  onClick={() => handlePreset(10)}
                  className={`min-h-[44px] px-3.5 py-2 rounded-full text-[12px] font-medium transition-colors cursor-pointer ${
                    splitPos <= 20
                      ? 'bg-[#FDBB41] text-[#060608]'
                      : 'bg-white/[0.06] text-[#E4E4E7] hover:text-[#F5F5F7]'
                  }`}
                >
                  {lang === 'zh' ? '正常手肘' : 'Healthy'}
                </button>
              </div>
            </div>

            {/* Interactive VERTICAL split viewport — capped to 540px to prevent scan upscaling distortion */}
            <div className="w-full rounded-2xl bg-[#07070A] border border-white/[0.06] p-2 sm:p-3 flex items-center justify-center">
              <div
                id="ultrasound-compare-slider"
                ref={viewportRef}
                role="slider"
                tabIndex={0}
                aria-label={t.compareTitle}
                aria-orientation="vertical"
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={splitPos}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative w-full max-w-[540px] aspect-[16/10] rounded-xl overflow-hidden bg-black border border-white/[0.1] select-none touch-none cursor-ns-resize focus:outline-none focus:ring-2 focus:ring-[#FDBB41]/60"
              >
                {/* Base layer (Bottom revealed): Healthy Elbow */}
                <img
                  src={IMAGES.ultrasoundHealthyElbow}
                  alt={t.rightLabel}
                  width={379}
                  height={247}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  draggable={false}
                />

                {/* Clipped overlay layer (Top revealed): Tennis Elbow + crisp vector/HTML clinical callouts */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 0 ${100 - splitPos}% 0)` }}
                >
                  <img
                    src={IMAGES.ultrasoundTennisElbow}
                    alt={t.leftLabel}
                    width={1200}
                    height={779}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                    draggable={false}
                  />

                  {/* 4 Crisp High-Contrast Dark-Glass Anatomical Callouts */}
                  <div className="absolute left-[11%] top-[13%] rounded-lg bg-[#060608]/85 backdrop-blur-md border border-[#FDBB41]/45 px-2.5 py-1 shadow-lg text-center">
                    <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-[#FDBB41] leading-tight">
                      Common Extensor Tendon
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] font-bold text-[#F5F5F7] leading-tight mt-0.5">
                      共同伸肌腱
                    </p>
                  </div>

                  <div className="absolute right-[5%] top-[34%] rounded-lg bg-[#060608]/88 backdrop-blur-md border border-[#FDBB41]/55 px-2.5 py-1 shadow-lg text-center">
                    <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-[#FDBB41] leading-tight">
                      Fluid
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] font-bold text-[#F5F5F7] leading-tight mt-0.5">
                      積液
                    </p>
                  </div>

                  <div className="absolute left-[13%] top-[55%] rounded-lg bg-[#060608]/85 backdrop-blur-md border border-white/20 px-2.5 py-1 shadow-lg text-center">
                    <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-[#FDBB41] leading-tight">
                      Radial Head
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] font-bold text-[#F5F5F7] leading-tight mt-0.5">
                      橈骨頭
                    </p>
                  </div>

                  <div className="absolute right-[7%] top-[61%] rounded-lg bg-[#060608]/85 backdrop-blur-md border border-white/20 px-2.5 py-1 shadow-lg text-center">
                    <p className="text-[9.5px] sm:text-[11px] font-semibold tracking-wide text-[#FDBB41] leading-tight">
                      Lateral Epicondyle
                    </p>
                    <p className="text-[10.5px] sm:text-[12px] font-bold text-[#F5F5F7] leading-tight mt-0.5">
                      肱骨外上髁
                    </p>
                  </div>
                </div>

                {/* Top & Bottom clinical labels */}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#060608]/80 backdrop-blur-md text-[12px] font-medium text-[#FDBB41] border border-white/10 pointer-events-none">
                  ▲ {t.leftLabel}
                </span>
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#060608]/80 backdrop-blur-md text-[12px] font-medium text-[#E4E4E7] border border-white/10 pointer-events-none">
                  ▼ {t.rightLabel}
                </span>

                {/* Horizontal warm-yellow scan divider line & tactile vertical handle */}
                <div
                  className="absolute left-0 right-0 h-[2px] bg-[#FDBB41] pointer-events-none shadow-[0_0_20px_rgba(253,187,65,0.75)]"
                  style={{ top: `${splitPos}%` }}
                >
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FDBB41] text-[#060608] flex items-center justify-center shadow-xl transition-transform duration-150 ${
                      isDragging ? 'scale-115' : 'scale-100'
                    }`}
                  >
                    <MoveVertical className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Dual clinical captions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 pt-5 border-t border-white/[0.08]">
              <div>
                <p className="text-[12px] font-semibold text-[#FDBB41] mb-1">
                  ▲ {t.leftLabel}
                </p>
                <p className="text-[13px] text-[#E4E4E7] leading-relaxed">
                  {t.leftCaption}
                </p>
              </div>
              <div>
                <p className="text-[12px] font-semibold text-[#E4E4E7] mb-1">
                  ▼ {t.rightLabel}
                </p>
                <p className="text-[13px] text-[#E4E4E7] leading-relaxed">
                  {t.rightCaption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Live Clinic Scanning Photo — portrait-safe & subject-centered on all non-desktop sizes */}
          <motion.div
            style={isDesktop ? { y: livePhotoY } : undefined}
            initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.3 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: APPLE_EASE }}
            className="lg:col-span-5 relative rounded-[28px] overflow-hidden surface-card w-full max-w-[440px] mx-auto aspect-[4/5] lg:max-w-none lg:aspect-auto lg:min-h-[420px] flex flex-col justify-end will-change-transform"
          >
            <motion.img
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1, ease: APPLE_EASE }}
              src={IMAGES.ultrasoundScan}
              alt={t.livePhotoLabel}
              width={1000}
              height={1274}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-[50%_15%] lg:object-[50%_20%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/30 to-transparent" />
            <div className="relative z-10 p-6 sm:p-7">
              <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#FDBB41] mb-2">
                LIVE MSK IMAGING
              </p>
              <h3 className="text-[20px] font-bold text-[#F5F5F7] mb-2">
                {t.livePhotoLabel}
              </h3>
              <p className="text-[14px] text-[#E4E4E7] leading-relaxed">
                {t.livePhotoDesc}
              </p>
            </div>
          </motion.div>
        </div>

        {/* MSK Diagnostic Ultrasound vs Therapeutic Electro-Ultrasound Comparison */}
        <div className="mt-14 pt-12 border-t border-white/[0.08]">
          <MaskedReveal>
            <h3 className="text-[22px] sm:text-[26px] font-bold text-[#F5F5F7] mb-6">
              {t.diffTitle}
            </h3>
          </MaskedReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {([t.comparison.msk, t.comparison.therapeutic] as const).map((col, idx) => (
              <SpotlightCard
                key={col.title}
                className={`surface-card rounded-[28px] p-6 sm:p-7 ${
                  idx === 0 ? 'border-[#FDBB41]/30' : ''
                }`}
              >
                <div className="relative z-20 space-y-4">
                  <span
                    className={`inline-block font-mono-tech text-[11px] tracking-[0.14em] uppercase px-3 py-1 rounded-full border ${
                      idx === 0
                        ? 'bg-[#FDBB41]/15 text-[#FDBB41] border-[#FDBB41]/35'
                        : 'bg-white/[0.05] text-[#C8C8D0] border-white/[0.12]'
                    }`}
                  >
                    {col.badge}
                  </span>
                  <h4 className="text-[19px] sm:text-[21px] font-bold text-[#F5F5F7]">
                    {col.title}
                  </h4>
                  <ul className="space-y-2.5 pt-2 border-t border-white/[0.07]">
                    {col.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[14px] text-[#E4E4E7] leading-relaxed"
                      >
                        <span className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-[#FDBB41]/15 flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 text-[#FDBB41]" strokeWidth={3} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* 3 Balanced Clinical Guidance Columns: Helpful Cases / Not Needed / Limitations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-12">
          {t.guidanceCards.map((block, idx) => (
            <motion.div
              key={block.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: APPLE_EASE }}
              className="pt-6 relative"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: APPLE_EASE }}
                className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#FDBB41]/70 via-white/15 to-transparent origin-left"
              />
              <p className="font-mono-tech text-[13px] text-[#FDBB41] mb-2">
                {block.num}
              </p>
              <h4 className="text-[18px] font-semibold text-[#F5F5F7] mb-3">
                {block.title}
              </h4>
              <ul className="space-y-2.5">
                {block.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#E4E4E7] leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#FDBB41] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
