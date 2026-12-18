import { useState, useEffect } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import { MessageCircle, ArrowUp, ShieldAlert } from 'lucide-react'
import { IMAGES } from './assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
} from './data/content'
import {
  getRuntimeCanonicalUrl,
  buildClinicStructuredData,
} from './config/site'
import { trackClinicEvent } from './utils/analytics'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { PhilosophySection } from './components/PhilosophySection'
import { UltrasoundSection } from './components/UltrasoundSection'
import { SportsRehabSection } from './components/SportsRehabSection'
import { TeamSection } from './components/TeamSection'
import { PricingProcessSection } from './components/PricingProcessSection'
import { KnowledgeSection } from './components/KnowledgeSection'
import { EventsSection } from './components/EventsSection'
import { InsuranceFaqSection } from './components/InsuranceFaqSection'
import { BookingSection } from './components/BookingSection'
import { LegalModal, type LegalDocType } from './components/LegalModal'

export function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [showFloatingWa, setShowFloatingWa] = useState(false)
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null)
  const t = COPY[lang]

  // Keep page language, SEO document title, runtime canonical, and LocalBusiness/MedicalClinic JSON-LD synchronized
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-HK' : 'en'
    document.title =
      lang === 'zh'
        ? '夕一脊椎及運動物理治療中心 | 尖沙咀物理治療・運動復康・肌肉骨骼超聲波評估'
        : 'Yuitsu Spine & Sports Physiotherapy Centre | Tsim Sha Tsui Physiotherapy & Sports Rehab'

    const canonicalUrl = getRuntimeCanonicalUrl()

    let canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonicalEl) {
      canonicalEl = document.createElement('link')
      canonicalEl.rel = 'canonical'
      document.head.appendChild(canonicalEl)
    }
    canonicalEl.href = canonicalUrl

    let ldScript = document.getElementById('clinic-json-ld') as HTMLScriptElement | null
    if (!ldScript) {
      ldScript = document.createElement('script')
      ldScript.id = 'clinic-json-ld'
      ldScript.type = 'application/ld+json'
      document.head.appendChild(ldScript)
    }
    ldScript.textContent = JSON.stringify(buildClinicStructuredData(canonicalUrl))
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
        <Navbar lang={lang} onToggleLang={setLang} />

        <main>
          <HeroSection lang={lang} />
          <PhilosophySection lang={lang} />
          <UltrasoundSection lang={lang} />
          <SportsRehabSection lang={lang} />
          <TeamSection lang={lang} />
          <PricingProcessSection lang={lang} />
          <KnowledgeSection lang={lang} />
          <EventsSection lang={lang} />
          <InsuranceFaqSection lang={lang} />
          <BookingSection lang={lang} />
        </main>

        {/* Editorial Dark Footer with General Medical Disclaimer & Legal Links */}
        <footer className="bg-[#050507] border-t border-white/[0.08] py-14">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                <img
                  src={IMAGES.logoFull}
                  alt={t.brandFull}
                  width={640}
                  height={583}
                  loading="lazy"
                  decoding="async"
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

              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                <button
                  id="footer-disclaimer-btn"
                  type="button"
                  onClick={() => setLegalDoc('disclaimer')}
                  className="min-h-[44px] px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] text-[12.5px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors cursor-pointer"
                >
                  {t.footer.legalLinks.disclaimer}
                </button>
                <button
                  id="footer-privacy-btn"
                  type="button"
                  onClick={() => setLegalDoc('privacy')}
                  className="min-h-[44px] px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] text-[12.5px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors cursor-pointer"
                >
                  {t.footer.legalLinks.privacy}
                </button>
                <button
                  id="footer-terms-btn"
                  type="button"
                  onClick={() => setLegalDoc('terms')}
                  className="min-h-[44px] px-3.5 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.09] text-[12.5px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors cursor-pointer"
                >
                  {t.footer.legalLinks.terms}
                </button>
                <a
                  id="footer-back-to-top"
                  href="#hero"
                  className="min-h-[44px] px-3.5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors"
                >
                  <span>{t.footer.backToTop}</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* General Medical Disclaimer Strip (Pending Clinic Review) */}
            <div className="rounded-2xl bg-[#0B0B10] border border-white/[0.08] p-4 sm:p-5 flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 text-[#FDBB41] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#FDBB41]">
                  {t.footer.disclaimerBadge}
                </p>
                <p className="text-[12.5px] text-[#C8C8D0] leading-relaxed">
                  {t.footer.disclaimerShort}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px] text-[#B8B8C2]">
              <p>{t.footer.copyright}</p>
            </div>
          </div>
        </footer>

        {/* Website Legal / Medical Disclaimer Modal */}
        <LegalModal
          docType={legalDoc}
          onClose={() => setLegalDoc(null)}
          lang={lang}
        />

        {/* Floating WhatsApp Quick Action after scrolling past Hero */}
        <AnimatePresence>
          {showFloatingWa && (
            <motion.a
              id="floating-whatsapp-btn"
              href={floatingWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_booking"
              onClick={() => trackClinicEvent('whatsapp_click', { location: 'floating' })}
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              aria-label={t.navCta}
              className="fixed bottom-6 right-5 sm:right-7 z-40 inline-flex items-center justify-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-semibold text-[14px] min-w-[48px] min-h-[48px] px-3.5 sm:px-5 py-3 shadow-[0_14px_38px_-8px_rgba(253,187,65,0.55)] transition-colors"
            >
              <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 fill-current" />
              <span className="hidden sm:inline">{t.navCta}</span>
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}

export default App
