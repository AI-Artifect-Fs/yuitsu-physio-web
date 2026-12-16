import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle, FileText } from 'lucide-react'
import { IMAGES } from '../assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/content'
import { APPLE_EASE } from './MotionPrimitives'

interface NavbarProps {
  lang: Lang
  onToggleLang: (lang: Lang) => void
  onOpenPortal: () => void
}

const SECTION_IDS = [
  'philosophy',
  'ultrasound',
  'sports-rehab',
  'team',
  'events',
  'insurance-faq',
  'booking',
]

export function Navbar({ lang, onToggleLang, onOpenPortal }: NavbarProps) {
  const t = COPY[lang]
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 36)

      // Determine active section cleanly via viewport threshold
      const probeY = y + window.innerHeight * 0.34
      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.offsetTop
        if (probeY >= top) {
          current = id
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, t.hero.defaultWaMsg)

  return (
    <header
      id="top-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass-nav py-3'
          : 'bg-gradient-to-b from-[#060608]/90 via-[#060608]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-3">
        {/* Brand lockup */}
        <a
          id="nav-brand-link"
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none shrink-0"
        >
          <img
            src={IMAGES.logoEmblem}
            alt={t.brandFull}
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-tight text-[#F5F5F7]">
              {t.brandName}
            </span>
            <span className="text-[10px] tracking-[0.14em] uppercase text-[#C8C8D0] mt-1 hidden sm:inline">
              Yuitsu Physio · TST
            </span>
          </div>
        </a>

        {/* Desktop navigation with live sliding warm-yellow active indicator */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
          {t.nav.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                className={`relative py-1 text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-[#F5F5F7]' : 'text-[#D4D4DC] hover:text-[#F5F5F7]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-1 h-[2px] rounded-full bg-[#FDBB41]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Client Exercise Plan Portal trigger */}
          <motion.button
            id="nav-exercise-portal-btn"
            type="button"
            onClick={onOpenPortal}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] hover:bg-[#FDBB41]/15 border border-[#FDBB41]/40 text-[#FDBB41] font-semibold text-[12.5px] sm:text-[13px] px-3 sm:px-3.5 py-1.5 sm:py-2 transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.navPortal}</span>
          </motion.button>

          {/* Language segmented switch with Apple-style shared sliding pill */}
          <div
            role="group"
            aria-label="Language switcher"
            className="relative flex items-center rounded-full bg-white/[0.06] border border-white/[0.09] p-0.5 text-[12px]"
          >
            {(['zh', 'en'] as const).map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  id={`lang-btn-${code}`}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  className={`relative z-10 px-2.5 py-1 rounded-full font-medium transition-colors duration-200 cursor-pointer ${
                    active ? 'text-[#060608]' : 'text-[#D4D4DC] hover:text-[#F5F5F7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#F5F5F7] -z-10"
                    />
                  )}
                  {code === 'zh' ? '中' : 'EN'}
                </button>
              )
            })}
          </div>

          {/* Primary WhatsApp CTA */}
          <motion.a
            id="nav-whatsapp-cta"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-semibold text-[13px] px-4 py-2 transition-colors duration-200 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 fill-current" />
            <span>{t.navCta}</span>
          </motion.a>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="xl:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/[0.1] text-[#F5F5F7]"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#FDBB41] origin-left opacity-85"
      />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="xl:hidden mt-3 mx-4 rounded-2xl bg-[#111116]/95 backdrop-blur-2xl border border-white/[0.1] p-5 shadow-2xl"
          >
            <div className="flex flex-col gap-3">
              {t.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`text-[15px] font-medium py-1.5 border-b border-white/[0.06] last:border-b-0 transition-colors ${
                    activeSection === item.id
                      ? 'text-[#FDBB41]'
                      : 'text-[#E4E4E7] hover:text-[#FDBB41]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenPortal()
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.07] border border-[#FDBB41]/40 text-[#FDBB41] font-semibold text-[14px] py-2.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.navPortal} (PDF)</span>
              </button>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FDBB41] text-[#060608] font-semibold text-[14px] py-3"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.navCta}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
