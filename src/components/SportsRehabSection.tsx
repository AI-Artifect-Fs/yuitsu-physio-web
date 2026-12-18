import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { COPY, type Lang } from '../data/content'
import {
  SectionHeader,
  TiltSpotlightCard,
  APPLE_EASE,
} from './MotionPrimitives'

interface SportsRehabSectionProps {
  lang: Lang
}

export function SportsRehabSection({ lang }: SportsRehabSectionProps) {
  const t = COPY[lang].sportsRehab
  const sectionRef = useRef<HTMLElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  // Enable multi-column staggered vertical parallax on desktop only (keeps mobile butter-smooth 60fps)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.45,
  })

  // Pronounced Apple 3-plane parallax depth across columns
  const col1Y = useTransform(smoothScroll, [0, 1], [62, -56])
  const col2Y = useTransform(smoothScroll, [0, 1], [-32, 46])
  const col3Y = useTransform(smoothScroll, [0, 1], [82, -68])
  const transforms = [col1Y, col2Y, col3Y]

  return (
    <section
      id="sports-rehab"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#0B0B0F] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
        />

        {/* Clean editorial audience bar with cascading spring entry */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pb-12 mb-12 border-b border-white/[0.08]">
          {t.audienceTags.map((tag, idx) => (
            <motion.div
              key={tag}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: APPLE_EASE }}
              className="flex items-center gap-3 text-[13px] sm:text-[14px] text-[#F4F4F6]"
            >
              <span className="font-mono-tech text-[11px] text-[#FDBB41]">
                0{idx + 1}
              </span>
              <span>{tag}</span>
            </motion.div>
          ))}
        </div>

        {/* 3-Column Spring-Damped Strong Parallax + 3D Tilt & Warm Spotlight Cards (capped width to avoid upscaling blur) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:pt-8 lg:pb-14">
          {t.cards.map((card, i) => {
            const imgPos =
              i === 1
                ? 'object-[50%_15%]'
                : i === 2
                  ? 'object-[50%_38%]'
                  : 'object-center'
            const dims =
              i === 0
                ? { width: 1000, height: 1211 }
                : i === 1
                  ? { width: 480, height: 576 }
                  : { width: 900, height: 1600 }
            return (
              <motion.div
                key={card.title}
                style={isDesktop ? { y: transforms[i] } : undefined}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: APPLE_EASE }}
                className="w-full max-w-[420px] mx-auto md:max-w-none will-change-transform"
              >
                <TiltSpotlightCard className="group surface-card rounded-[28px] flex flex-col border border-white/[0.08] hover:border-white/[0.16] transition-colors duration-300">
                  <div className="relative h-[300px] sm:h-[320px] lg:h-[340px] overflow-hidden">
                    <motion.img
                      initial={{ scale: 1.07 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 1.0, delay: i * 0.08, ease: APPLE_EASE }}
                      src={card.image}
                      alt={card.title}
                      width={dims.width}
                      height={dims.height}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${imgPos} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131318] via-[#131318]/20 to-transparent" />
                    <span className="absolute top-4 left-4 text-[11px] font-medium tracking-[0.1em] uppercase px-3 py-1 rounded-full bg-[#060608]/75 backdrop-blur-md text-[#FDBB41] border border-white/10">
                      {card.tag}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between relative z-10">
                    <div>
                      <h3 className="text-[22px] font-bold text-[#F5F5F7] mb-3 group-hover:text-[#FDBB41] transition-colors duration-300">
                        {card.title}
                      </h3>
                      <p className="text-[14px] sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </TiltSpotlightCard>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
