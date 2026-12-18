import {
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
} from 'react'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionTemplate,
  useInView,
  type MotionValue,
} from 'framer-motion'

export const APPLE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/**
 * Masked line reveal — Apple keynote-style text rising cleanly out of an invisible clip frame.
 * Observes the stationary outer wrapper (never the translated child) so intersection triggers 100% reliably.
 */
interface MaskedRevealProps {
  children: ReactNode
  delay?: number
  className?: string
  immediate?: boolean
}

export function MaskedReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: MaskedRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(wrapperRef, { once: true, amount: 0.1 })
  const shouldShow = immediate || isInView

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={shouldShow ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
        transition={{ duration: 0.78, delay, ease: APPLE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Unified Chapter Header — guarantees identical typography, spacing, and masked reveal across sections 02–06.
 */
interface SectionHeaderProps {
  chapter: string
  heading: string
  subheading: string
  lang: 'zh' | 'en'
  className?: string
}

export function SectionHeader({
  chapter,
  heading,
  subheading,
  lang,
  className = 'mb-14 sm:mb-16',
}: SectionHeaderProps) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <MaskedReveal>
        <p className="font-mono-tech text-[12px] tracking-[0.18em] uppercase text-[#FDBB41] mb-3">
          {chapter}
        </p>
      </MaskedReveal>
      <MaskedReveal delay={0.08}>
        <h2
          className={`text-[34px] sm:text-[48px] lg:text-[54px] font-bold text-[#F5F5F7] whitespace-pre-line ${
            lang === 'zh' ? 'display-zh' : 'display-tight'
          }`}
        >
          {heading}
        </h2>
      </MaskedReveal>
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7, delay: 0.16, ease: APPLE_EASE }}
        className="mt-5 text-[16px] sm:text-[17px] text-[#E4E4E7] leading-relaxed"
      >
        {subheading}
      </motion.p>
    </div>
  )
}

/**
 * Scroll-lit character/word illumination (classic Apple product-page manifesto reveal).
 * Each token illuminates smoothly from dim charcoal into bright white / warm yellow as the user scrolls.
 */
interface ScrollLitTextProps {
  text: string
  highlightSubstrings?: string[]
  className?: string
  splitByWord?: boolean
  as?: 'p' | 'h2'
}

function LitToken({
  token,
  range,
  progress,
  isHighlight,
}: {
  token: string
  range: [number, number]
  progress: MotionValue<number>
  isHighlight: boolean
}) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span
      style={{ opacity }}
      className={isHighlight ? 'text-[#FDBB41]' : 'text-[#F5F5F7]'}
    >
      {token}
    </motion.span>
  )
}

export function ScrollLitText({
  text,
  highlightSubstrings = [],
  className = '',
  splitByWord = false,
  as = 'p',
}: ScrollLitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.42'],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  })

  // Build token list while tagging highlighted spans
  const rawTokens = splitByWord ? text.split(/(\s+)/) : Array.from(text)
  const highlightMask = new Array<boolean>(rawTokens.length).fill(false)

  if (highlightSubstrings.length > 0) {
    let cursor = 0
    const tokenStarts: number[] = []
    for (const tk of rawTokens) {
      tokenStarts.push(cursor)
      cursor += tk.length
    }
    for (const sub of highlightSubstrings) {
      const idx = text.indexOf(sub)
      if (idx === -1) continue
      const end = idx + sub.length
      for (let i = 0; i < rawTokens.length; i++) {
        const s = tokenStarts[i]
        const e = s + rawTokens[i].length
        if (e > idx && s < end) {
          highlightMask[i] = true
        }
      }
    }
  }

  const total = Math.max(1, rawTokens.length)
  const Tag = as

  return (
    <div ref={containerRef}>
      <Tag className={className}>
        {rawTokens.map((token, i) => {
          const start = (i / total) * 0.82
          const end = Math.min(1, start + Math.max(0.14, 1.8 / total))
          return (
            <LitToken
              key={`${i}-${token}`}
              token={token}
              range={[start, end]}
              progress={smoothProgress}
              isHighlight={highlightMask[i]}
            />
          )
        })}
      </Tag>
    </div>
  )
}

/**
 * Interactive pointer-tracking warm-amber spotlight card (desktop fine-pointer only).
 */
interface SpotlightCardProps {
  children: ReactNode
  className?: string
  id?: string
}

export function SpotlightCard({
  children,
  className = '',
  id,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(253, 187, 65, 0.11), rgba(253, 187, 65, 0.02) 45%, transparent 72%)`

  return (
    <div
      id={id}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          background: spotlightBg,
          opacity: hovered ? 1 : 0,
        }}
      />
      {children}
    </div>
  )
}

/**
 * Interactive 3D perspective tilt + warm-amber spotlight card (for Sports Rehab & hero showcase cards).
 */
interface TiltSpotlightCardProps {
  children: ReactNode
  className?: string
  maxTilt?: number
}

export function TiltSpotlightCard({
  children,
  className = '',
  maxTilt = 4.5,
}: TiltSpotlightCardProps) {
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const mouseX = useMotionValue(-300)
  const mouseY = useMotionValue(-300)
  const [hovered, setHovered] = useState(false)

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 })

  const spotlightBg = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(253, 187, 65, 0.14), rgba(253, 187, 65, 0.03) 42%, transparent 72%)`

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
    rawRotateY.set((px - 0.5) * 2 * maxTilt)
    rawRotateX.set((0.5 - py) * 2 * maxTilt)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <div style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative overflow-hidden h-full ${className}`}
      >
        <motion.div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            background: spotlightBg,
            opacity: hovered ? 1 : 0,
          }}
        />
        {children}
      </motion.div>
    </div>
  )
}
