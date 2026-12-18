import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionTemplate,
} from 'framer-motion'
import { ArrowDownRight, MessageCircle, ChevronDown } from 'lucide-react'
import { IMAGES } from '../assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/content'
import { MaskedReveal, APPLE_EASE } from './MotionPrimitives'
import { trackClinicEvent } from '../utils/analytics'

interface HeroSectionProps {
  lang: Lang
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = COPY[lang]
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  // Spring-damped scroll scrubbing for authentic Apple inertia feel
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  })

  // Multi-plane depth transforms: background zooms & softly blurs out of focus while foreground rises cleanly
  const bgScale = useTransform(smoothProgress, [0, 1], [1.03, 1.2])
  const bgY = useTransform(smoothProgress, [0, 1], ['0%', '15%'])
  const bgOpacity = useTransform(smoothProgress, [0, 0.85, 1], [0.48, 0.22, 0.08])
  const bgBlurPx = useTransform(smoothProgress, [0, 0.85], [0, 7])
  const bgFilter = useMotionTemplate`blur(${bgBlurPx}px)`

  const contentY = useTransform(smoothProgress, [0, 1], ['0%', '-14%'])
  const contentScale = useTransform(smoothProgress, [0, 1], [1, 0.96])
  const contentOpacity = useTransform(smoothProgress, [0, 0.7, 1], [1, 0.85, 0.12])
  const factsOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0])

  const waUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, t.hero.defaultWaMsg)

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-[128vh] lg:min-h-[148vh] bg-[#060608]"
    >
      <div className="sticky top-0 min-h-screen flex flex-col justify-between overflow-hidden pt-24 pb-10">
        {/* Layer 0: Parallax & depth-of-field blurred clinic reception backdrop */}
        <motion.div
          style={{ scale: bgScale, y: bgY, opacity: bgOpacity, filter: bgFilter }}
          className="absolute inset-0 pointer-events-none select-none will-change-transform"
        >
          <img
            src={IMAGES.clinicReception}
            alt={t.brandFull}
            width={1400}
            height={1055}
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060608]/80 via-[#060608]/55 to-[#060608]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/55 to-[#060608]/35" />
        </motion.div>

        {/* Layer 1: Gently breathing warm-yellow studio aperture glow */}
        <div className="absolute -top-24 left-1/2 w-[920px] h-[540px] ambient-amber-glow animate-amber-breathe pointer-events-none" />

        {/* Layer 2: Masked line-by-line keynote editorial typography */}
        <motion.div
          style={{ y: contentY, scale: contentScale, opacity: contentOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 flex flex-col justify-center py-10 will-change-transform"
        >
          <div className="max-w-3xl">
            <MaskedReveal immediate delay={0.05} className="mb-6">
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#FDBB41]">
                {t.hero.eyebrow}
              </p>
            </MaskedReveal>

            <h1
              className={`text-[40px] min-[390px]:text-[44px] sm:text-[64px] lg:text-[76px] font-bold text-[#F5F5F7] ${
                lang === 'zh' ? 'display-zh' : 'display-tight'
              }`}
            >
              <MaskedReveal immediate delay={0.14}>
                <span className="block">{t.hero.headlineLine1}</span>
              </MaskedReveal>
              <MaskedReveal immediate delay={0.26} className="mt-1 sm:mt-2">
                <span className="block text-[#D4D4DC]">{t.hero.headlineLine2}</span>
              </MaskedReveal>
            </h1>

            <motion.blockquote
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: APPLE_EASE }}
              className="mt-7 pl-4 border-l-2 border-[#FDBB41] text-[17px] sm:text-[20px] font-medium text-[#F5F5F7]/95 leading-relaxed max-w-2xl"
            >
              {t.hero.quote}
            </motion.blockquote>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: APPLE_EASE }}
              className="mt-4 text-[15px] sm:text-[16px] text-[#E4E4E7] leading-relaxed max-w-xl"
            >
              {t.hero.subcopy}
            </motion.p>

            {/* Tactile spring-animated CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.58, ease: APPLE_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.a
                id="hero-whatsapp-cta"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_booking"
                onClick={() => trackClinicEvent('whatsapp_click', { location: 'hero' })}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-semibold text-[15px] px-7 py-3.5 min-h-[48px] transition-colors duration-200 shadow-[0_12px_36px_-10px_rgba(253,187,65,0.55)]"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.hero.primaryCta}</span>
              </motion.a>

              <motion.a
                id="hero-philosophy-cta"
                href="#philosophy"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 26 }}
                className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.12] text-[#F5F5F7] font-medium text-[15px] px-6 py-3.5 transition-colors duration-200"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 text-[#FDBB41]" />
              </motion.a>
            </motion.div>
          </div>
        </motion.div>

        {/* Layer 3: Grounded clinic metadata bar with staggered entrance */}
        <motion.div
          style={{ opacity: factsOpacity }}
          className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-6 border-t border-white/[0.08]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-10 flex-1">
              {t.hero.facts.map((fact, idx) => (
                <motion.div
                  key={fact.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, delay: 0.64 + idx * 0.08, ease: APPLE_EASE }}
                >
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B8C2] mb-1">
                    {fact.label}
                  </p>
                  <p className="text-[14px] sm:text-[15px] font-medium text-[#E4E4E7]">
                    {fact.value}
                  </p>
                </motion.div>
              ))}
            </div>

            <a
              href="#philosophy"
              aria-label="Scroll down"
              className="hidden md:inline-flex items-center gap-2 text-[12px] text-[#B8B8C2] hover:text-[#FDBB41] transition-colors"
            >
              <span className="font-mono-tech uppercase tracking-widest">Scroll</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
