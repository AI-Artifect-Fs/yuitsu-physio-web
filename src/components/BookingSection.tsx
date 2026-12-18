import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import {
  MapPin,
  Clock,
  Navigation,
  Phone,
  ArrowUpRight,
  Lock,
  Unlock,
} from 'lucide-react'
import {
  InstagramIcon,
  WhatsAppIcon,
  FacebookIcon,
} from './InstagramIcon'
import { IMAGES } from '../assets'
import {
  COPY,
  type Lang,
  CLINIC_WHATSAPP_NUMBER,
  CLINIC_INSTAGRAM_URL,
  CLINIC_FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  GOOGLE_MAPS_EMBED_URL,
  buildWhatsAppUrl,
} from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  APPLE_EASE,
} from './MotionPrimitives'
import { trackClinicEvent } from '../utils/analytics'

interface BookingSectionProps {
  lang: Lang
}

export function BookingSection({ lang }: BookingSectionProps) {
  const t = COPY[lang].booking
  const d = t.directCard
  const sectionRef = useRef<HTMLElement>(null)
  const [mapInteractive, setMapInteractive] = useState(false)

  // Scroll-scrubbed expanding warm-yellow studio light halo behind the closing chapter
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  })
  const smoothGlow = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
  })
  const haloScale = useTransform(smoothGlow, [0, 1], [0.68, 1.16])
  const haloOpacity = useTransform(smoothGlow, [0, 1], [0.2, 0.92])

  const bookWaUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, d.bookMsg)
  const inquireWaUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, d.inquireMsg)

  const channelTiles = [
    {
      id: 'channel-tile-whatsapp',
      href: inquireWaUrl,
      external: true,
      icon: WhatsAppIcon,
      name: d.tiles.whatsapp.name,
      handle: d.tiles.whatsapp.handle,
      caption: d.tiles.whatsapp.caption,
      monoHandle: true,
      track: () => trackClinicEvent('whatsapp_click', { location: 'booking_tile' }),
      dataTrack: 'whatsapp_booking',
    },
    {
      id: 'channel-tile-phone',
      href: `tel:+${CLINIC_WHATSAPP_NUMBER}`,
      external: false,
      icon: Phone,
      name: d.tiles.phone.name,
      handle: d.tiles.phone.handle,
      caption: d.tiles.phone.caption,
      monoHandle: true,
      track: () => trackClinicEvent('phone_click', { location: 'booking_tile' }),
      dataTrack: 'phone_call',
    },
    {
      id: 'channel-tile-instagram',
      href: CLINIC_INSTAGRAM_URL,
      external: true,
      icon: InstagramIcon,
      name: d.tiles.instagram.name,
      handle: d.tiles.instagram.handle,
      caption: d.tiles.instagram.caption,
      monoHandle: false,
      track: undefined,
      dataTrack: undefined,
    },
    {
      id: 'channel-tile-facebook',
      href: CLINIC_FACEBOOK_URL,
      external: true,
      icon: FacebookIcon,
      name: d.tiles.facebook.name,
      handle: d.tiles.facebook.handle,
      caption: d.tiles.facebook.caption,
      monoHandle: false,
      track: undefined,
      dataTrack: undefined,
    },
  ]

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#060608] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Scroll-expanding warm-yellow studio light halo */}
      <motion.div
        style={{ scale: haloScale, opacity: haloOpacity }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[980px] h-[580px] ambient-amber-center pointer-events-none will-change-transform"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
          className="mb-14"
        />

        {/* Dual-Column Minimalist Layout (Location + Hours + Interactive Scroll-Safe Map | Direct WhatsApp/Phone Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-[680px] mx-auto lg:max-w-none">
          {/* Left: TST Clinic Reception, Address, Full Opening Hours (incl. Sun/PH), and Exact-Address Google Map */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: APPLE_EASE }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="surface-card rounded-[28px] flex flex-col justify-between h-full">
              {/* Clinic photo header */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <motion.img
                  initial={{ scale: 1.08 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 1.0, ease: APPLE_EASE }}
                  src={IMAGES.clinicReception}
                  alt={t.addressLine1}
                  width={1400}
                  height={1055}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/30 to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FDBB41]">
                    TSIM SHA TSUI · K11 ART MALL
                  </span>
                  <span className="text-[12px] font-semibold text-[#F5F5F7] bg-[#060608]/75 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {t.badgeHours}
                  </span>
                </div>
              </div>

              {/* Address, Hours & Exact-Address Map */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 relative z-20">
                <div className="space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#FDBB41] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B8C2] mb-1">
                        {t.addressLabel}
                      </p>
                      <p className="text-[15.5px] font-semibold text-[#F5F5F7]">
                        {t.addressLine1}
                      </p>
                      <p className="text-[13px] text-[#E4E4E7] mt-1">
                        {t.addressLine2}
                      </p>
                    </div>
                  </div>

                  {/* Full Weekly Schedule incl. Sun & Public Holidays [Pending] */}
                  <div className="flex items-start gap-3.5 pt-5 border-t border-white/[0.08]">
                    <Clock className="w-5 h-5 text-[#FDBB41] mt-0.5 flex-shrink-0" />
                    <div className="w-full space-y-2">
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B8C2]">
                        {t.hoursLabel}
                      </p>
                      {t.hoursRows.map((row) => (
                        <div
                          key={row.day}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 text-[13.5px]"
                        >
                          <span className="font-medium text-[#D4D4DC]">{row.day}</span>
                          <span
                            className={`font-semibold ${
                              row.time.includes('[')
                                ? 'text-[#FDBB41]'
                                : 'text-[#F5F5F7]'
                            }`}
                          >
                            {row.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Scroll-Safe Exact-Address Embedded Google Map (No clinic name pin, no reviews) */}
                  <div className="pt-5 border-t border-white/[0.08] space-y-3">
                    <div className="relative rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B0B10] aspect-[16/10]">
                      <iframe
                        id="clinic-google-map-embed"
                        title={t.mapTitle}
                        src={GOOGLE_MAPS_EMBED_URL}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className={`w-full h-full border-0 transition-all duration-300 ${
                          mapInteractive
                            ? 'pointer-events-auto grayscale-[18%] contrast-105'
                            : 'pointer-events-none grayscale-[35%] brightness-90'
                        }`}
                      />

                      {/* Mobile scroll-safety overlay: prevents embedded map from hijacking touch scroll */}
                      {!mapInteractive ? (
                        <button
                          id="map-enable-interaction-btn"
                          type="button"
                          onClick={() => setMapInteractive(true)}
                          className="absolute inset-0 bg-[#060608]/35 hover:bg-[#060608]/20 transition-colors flex flex-col items-center justify-center p-4 text-center cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#09090D]/90 border border-[#FDBB41]/55 text-[#FDBB41] text-[12.5px] font-semibold px-4 min-h-[44px] shadow-xl backdrop-blur-md">
                            <Unlock className="w-3.5 h-3.5" />
                            <span>{t.mapInteractEnable}</span>
                          </span>
                          <span className="mt-2 text-[11px] text-[#E4E4E7] bg-[#060608]/80 px-2.5 py-0.5 rounded-full">
                            {t.mapInteractHint}
                          </span>
                        </button>
                      ) : (
                        <button
                          id="map-lock-interaction-btn"
                          type="button"
                          onClick={() => setMapInteractive(false)}
                          className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#09090D]/90 border border-white/[0.18] text-[#F5F5F7] text-[11px] font-medium px-3 min-h-[36px] shadow-lg backdrop-blur-md cursor-pointer"
                        >
                          <Lock className="w-3 h-3 text-[#FDBB41]" />
                          <span>{t.mapInteractLock}</span>
                        </button>
                      )}
                    </div>

                    <a
                      id="google-maps-link"
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="maps_directions"
                      onClick={() =>
                        trackClinicEvent('maps_directions_click', { location: 'booking' })
                      }
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.07] hover:bg-[#FDBB41] border border-white/[0.14] hover:border-transparent text-[#FDBB41] hover:text-[#060608] text-[13.5px] font-semibold px-5 py-2.5 transition-colors"
                    >
                      <Navigation className="w-4 h-4" />
                      <span>{t.mapsCta}</span>
                    </a>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right: Direct Clinic Contact Card (Primary WhatsApp CTA + 2x2 Channel Tiles + Compact IG QR) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: APPLE_EASE }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="surface-card rounded-[28px] p-7 sm:p-9 flex flex-col justify-between h-full">
              <div className="relative z-20">
                <p className="font-mono-tech text-[12px] tracking-[0.18em] uppercase text-[#FDBB41] mb-2.5">
                  {d.eyebrow}
                </p>
                <h3 className="text-[26px] sm:text-[32px] font-bold text-[#F5F5F7] leading-tight mb-3">
                  {d.title}
                </h3>
                <p className="text-[14.5px] sm:text-[15px] text-[#E4E4E7] leading-relaxed mb-7">
                  {d.subtitle}
                </p>

                {/* Primary One-Click WhatsApp Booking CTA */}
                <motion.a
                  id="booking-whatsapp-direct"
                  href={bookWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_booking"
                  onClick={() => trackClinicEvent('whatsapp_click', { location: 'booking_primary' })}
                  whileHover={{ scale: 1.012, y: -1 }}
                  whileTap={{ scale: 0.988 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[16px] py-4 px-7 transition-colors duration-200 shadow-[0_14px_40px_-10px_rgba(253,187,65,0.5)] mb-6"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>{d.bookCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>

                {/* 2x2 Monochrome Obsidian & Warm-Yellow Channel Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {channelTiles.map((tile) => {
                    const IconComp = tile.icon
                    return (
                      <motion.a
                        key={tile.id}
                        id={tile.id}
                        href={tile.href}
                        target={tile.external ? '_blank' : undefined}
                        rel={tile.external ? 'noopener noreferrer' : undefined}
                        data-track={tile.dataTrack}
                        onClick={tile.track}
                        whileHover={{ y: -3 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                        className="group relative rounded-2xl bg-[#0B0B10] hover:bg-[#14141C] border border-white/[0.08] hover:border-white/[0.18] p-4.5 flex flex-col justify-between gap-4 transition-colors duration-200"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="w-10 h-10 rounded-xl bg-[#FDBB41]/12 group-hover:bg-[#FDBB41] text-[#FDBB41] group-hover:text-[#060608] flex items-center justify-center transition-colors duration-200">
                            <IconComp className="w-5 h-5" />
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#B8B8C2] group-hover:text-[#FDBB41] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                        </div>

                        <div>
                          <p className="text-[15px] font-semibold text-[#F5F5F7] group-hover:text-[#FDBB41] transition-colors">
                            {tile.name}
                          </p>
                          <p
                            className={`text-[13.5px] font-medium text-[#F4F4F6] mt-1 ${
                              tile.monoHandle ? 'font-mono-tech' : ''
                            }`}
                          >
                            {tile.handle}
                          </p>
                          <p className="text-[12px] text-[#B8B8C2] mt-1">
                            {tile.caption}
                          </p>
                        </div>
                      </motion.a>
                    )
                  })}
                </div>
              </div>

              {/* Compact Scannable IG QR Strip */}
              <div className="relative z-20 mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold text-[#F5F5F7]">
                    {d.qrTitle}
                  </p>
                  <p className="text-[12.5px] text-[#C8C8D0] mt-0.5 leading-relaxed">
                    {d.qrDesc}
                  </p>
                </div>

                <motion.a
                  id="clinic-ig-qr-link"
                  href={CLINIC_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.06, rotate: -1.5 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  className="flex-shrink-0 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl bg-white p-1.5 overflow-hidden shadow-lg"
                  title="@YUITSU_PHYSIO Instagram QR"
                >
                  <img
                    src={IMAGES.igQr}
                    alt="@YUITSU_PHYSIO Instagram QR Code"
                    width={480}
                    height={475}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </motion.a>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
