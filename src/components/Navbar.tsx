import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react'
import { IMAGES } from '../assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from '../data/content'
import { APPLE_EASE } from './MotionPrimitives'
import { trackClinicEvent } from '../utils/analytics'

interface NavbarProps {
  lang: Lang
  onToggleLang: (lang: Lang) => void
}

const SECTION_IDS = [
  'philosophy',
  'ultrasound',
  'sports-rehab',
  'team',
  'pricing',
  'knowledge',
  'events',
  'faq',
  'booking',
]

export function Navbar({ lang, onToggleLang }: NavbarProps) {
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

      const probeY = y + window.innerHeight * 0.34
      let current = ''
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        if (probeY >= el.offsetTop) {
          current = id
        }
      }
      setActiveSection(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const waUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, t.hero.defaultWaMsg)

  return (
    <header
      id="top-navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 nav-safe-header ${
        scrolled
          ? 'glass-nav [--nav-py:0.5rem]'
          : 'bg-gradient-to-b from-[#060608]/92 via-[#060608]/55 to-transparent [--nav-py:0.75rem] sm:[--nav-py:1rem]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 min-[360px]:px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-3">
        {/* Brand lockup */}
        <a
          id="nav-brand-link"
          href="#hero"
          className="flex items-center gap-2 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBB41] rounded-lg min-w-0 min-h-[44px] py-1"
        >
          <img
            src={IMAGES.logoEmblem}
            alt={t.brandFull}
            width={256}
            height={180}
            className="h-7 sm:h-8 w-auto object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="text-[13px] min-[360px]:text-[14px] sm:text-[15px] font-semibold tracking-tight text-[#F5F5F7] whitespace-nowrap truncate">
              {t.brandName}
            </span>
            <span className="text-[10px] tracking-[0.14em] uppercase text-[#C8C8D0] mt-1 hidden sm:inline whitespace-nowrap">
              Yuitsu Physio · TST
            </span>
          </div>
        </a>

        {/* Desktop navigation with live sliding warm-yellow active indicator */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
          {t.nav.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === 'philosophy' && activeSection === 'sports-rehab') ||
              (item.id === 'pricing' && activeSection === 'faq')
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                className={`relative min-h-[44px] inline-flex items-center text-[13px] font-medium whitespace-nowrap transition-colors duration-200 ${
                  isActive ? 'text-[#F5F5F7]' : 'text-[#D4D4DC] hover:text-[#F5F5F7]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-1.5 h-[2px] rounded-full bg-[#FDBB41]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Right controls — engineered to align cleanly >=44px tap height from 320px to 1440px+ */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Compact single-tap language toggle for ultra-narrow phones (320px - 379px) */}
          <button
            id="lang-btn-compact"
            type="button"
            onClick={() => onToggleLang(lang === 'zh' ? 'en' : 'zh')}
            aria-label={lang === 'zh' ? 'Switch to English' : '切換至繁體中文'}
            className="min-[380px]:hidden inline-flex items-center justify-center min-w-[44px] h-11 px-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.12] text-[12.5px] font-semibold text-[#F5F5F7] transition-colors cursor-pointer shrink-0"
          >
            {lang === 'zh' ? 'EN' : '中'}
          </button>

          {/* Segmented Apple-style sliding pill language switch from 380px upward */}
          <div
            role="group"
            aria-label="Language switcher"
            className="hidden min-[380px]:flex relative items-center rounded-full bg-white/[0.07] border border-white/[0.1] p-0 h-11 text-[12px] shrink-0"
          >
            {(['zh', 'en'] as const).map((code) => {
              const active = lang === code
              return (
                <button
                  key={code}
                  id={`lang-btn-${code}`}
                  type="button"
                  onClick={() => onToggleLang(code)}
                  className={`relative z-10 min-w-[44px] h-11 inline-flex items-center justify-center rounded-full font-medium transition-colors duration-200 cursor-pointer ${
                    active ? 'text-[#060608]' : 'text-[#D4D4DC] hover:text-[#F5F5F7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="lang-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-1 rounded-full bg-[#F5F5F7] -z-10"
                    />
                  )}
                  {code === 'zh' ? '中' : 'EN'}
                </button>
              )
            })}
          </div>

          {/* Primary WhatsApp CTA (icon-only 44x44 at <420px, short label 420-639px, full label >=640px) */}
          <motion.a
            id="nav-whatsapp-cta"
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_booking"
            onClick={() => trackClinicEvent('whatsapp_click', { location: 'navbar' })}
            aria-label={t.navCta}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-semibold text-[13px] min-w-[44px] h-11 px-0 min-[420px]:px-3.5 sm:px-4 transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_6px_20px_-6px_rgba(253,187,65,0.45)]"
          >
            <MessageCircle className="w-4 h-4 fill-current shrink-0" />
            <span className="hidden min-[420px]:inline sm:hidden">{t.navCtaShort}</span>
            <span className="hidden sm:inline">{t.navCta}</span>
          </motion.a>

          {/* Mobile menu button (>=44x44 touch target) */}
          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={lang === 'zh' ? '開啟網站選單' : 'Toggle navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.12] text-[#F5F5F7] transition-colors cursor-pointer shrink-0"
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

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: APPLE_EASE }}
            className="xl:hidden mt-2.5 mx-3 sm:mx-6 rounded-2xl bg-[#111116]/98 backdrop-blur-2xl border border-white/[0.12] p-5 shadow-2xl max-h-[calc(100vh-88px)] overflow-y-auto"
          >
            <div className="flex flex-col">
              {t.nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center justify-between text-[15px] font-medium py-2.5 border-b border-white/[0.07] last:border-b-0 transition-colors ${
                    activeSection === item.id
                      ? 'text-[#FDBB41]'
                      : 'text-[#E4E4E7] hover:text-[#FDBB41]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B8B8C2]" />
                </a>
              ))}

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_booking"
                onClick={() => {
                  setMobileOpen(false)
                  trackClinicEvent('whatsapp_click', { location: 'mobile_drawer' })
                }}
                className="mt-4 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[14.5px] py-3 px-5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{t.hero.primaryCta}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
