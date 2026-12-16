import { useState, useEffect } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { MessageCircle, ArrowUp, FileText } from 'lucide-react'
import { IMAGES } from './assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from './data/content'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { PhilosophySection } from './components/PhilosophySection'
import { UltrasoundSection } from './components/UltrasoundSection'
import { SportsRehabSection } from './components/SportsRehabSection'
import { TeamSection } from './components/TeamSection'
import { EventsSection } from './components/EventsSection'
import { InsuranceFaqSection } from './components/InsuranceFaqSection'
import { BookingSection } from './components/BookingSection'
import { ExercisePortalModal } from './components/ExercisePortalModal'

export function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [showFloatingWa, setShowFloatingWa] = useState(false)
  const [portalOpen, setPortalOpen] = useState(false)
  const t = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-HK' : 'en'
    document.title =
      lang === 'zh'
        ? '夕一脊椎及運動物理治療中心 | Yuitsu Spine & Sports Physiotherapy Centre'
        : 'Yuitsu Spine & Sports Physiotherapy Centre | Tsim Sha Tsui, Hong Kong'
  }, [lang])

  useEffect(() => {
    const onScroll = () => setShowFloatingWa(window.scrollY > 520)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const floatingWaUrl = buildWhatsAppUrl(
    CLINIC_WHATSAPP_NUMBER,
    t.hero.defaultWaMsg,
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060608] text-[#F5F5F7]">
        <Navbar
          lang={lang}
          onToggleLang={setLang}
          onOpenPortal={() => setPortalOpen(true)}
        />

        <main>
          <HeroSection lang={lang} />
          <PhilosophySection lang={lang} />
          <UltrasoundSection lang={lang} />
          <SportsRehabSection lang={lang} />
          <TeamSection lang={lang} />
          <EventsSection lang={lang} />
          <InsuranceFaqSection lang={lang} />
          <BookingSection lang={lang} />
        </main>

        {/* Editorial Dark Footer */}
        <footer className="bg-[#050507] border-t border-white/[0.08] py-14">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <img
                src={IMAGES.logoFull}
                alt={t.brandFull}
                className="h-14 w-auto object-contain"
              />
              <div className="border-l border-white/[0.1] pl-4">
                <p className="text-[14px] font-semibold text-[#F5F5F7]">
                  {t.brandFull}
                </p>
                <p className="text-[12px] text-[#C8C8D0] mt-0.5">
                  {t.booking.addressLine1}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
              <button
                id="footer-exercise-portal-btn"
                type="button"
                onClick={() => setPortalOpen(true)}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#FDBB41] hover:text-[#FCD277] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.footer.portalLink}</span>
              </button>
              <p className="text-[12px] text-[#B8B8C2]">{t.footer.copyright}</p>
              <a
                id="footer-back-to-top"
                href="#hero"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors"
              >
                <span>{t.footer.backToTop}</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </footer>

        {/* Client & Therapist Exercise Plan PDF Portal Modal */}
        <ExercisePortalModal
          isOpen={portalOpen}
          onClose={() => setPortalOpen(false)}
          lang={lang}
        />

        {/* Subtle Floating WhatsApp Quick Action after scrolling past Hero */}
        <AnimatePresence>
          {showFloatingWa && (
            <motion.a
              id="floating-whatsapp-btn"
              href={floatingWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              aria-label={t.navCta}
              className="fixed bottom-6 right-5 sm:right-7 z-40 inline-flex items-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-semibold text-[14px] px-5 py-3 shadow-[0_14px_38px_-8px_rgba(253,187,65,0.55)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span className="hidden sm:inline">{t.navCta}</span>
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
