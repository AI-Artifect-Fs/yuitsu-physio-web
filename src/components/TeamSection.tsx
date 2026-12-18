import { motion } from 'framer-motion'
import { MessageCircle, Award } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import {
  COPY,
  type Lang,
  THERAPISTS,
  buildWhatsAppUrl,
} from '../data/content'
import {
  SectionHeader,
  SpotlightCard,
  MaskedReveal,
  APPLE_EASE,
} from './MotionPrimitives'
import { trackClinicEvent } from '../utils/analytics'

interface TeamSectionProps {
  lang: Lang
}

export function TeamSection({ lang }: TeamSectionProps) {
  const t = COPY[lang].team

  return (
    <section
      id="team"
      className="relative py-24 sm:py-32 bg-[#060608] border-t border-white/[0.06] overflow-hidden"
    >
      {/* Matching top warm-amber atmospheric glow (consistent with Chapter 02) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[840px] h-[440px] ambient-amber-glow pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={t.chapter}
          heading={t.heading}
          subheading={t.subheading}
          lang={lang}
        />

        {/* Clear Role Division & Collaboration Card (Physiotherapist / Shared Rehab / Sports Therapist) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: APPLE_EASE }}
          className="mb-12 sm:mb-14"
        >
          <SpotlightCard className="surface-card rounded-[28px] p-6 sm:p-8 lg:p-10">
            <div className="relative z-20">
              <MaskedReveal>
                <p className="font-mono-tech text-[11.5px] tracking-[0.16em] uppercase text-[#FDBB41] mb-2">
                  {t.divisionEyebrow}
                </p>
              </MaskedReveal>
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#F5F5F7] mb-7">
                {t.divisionTitle}
              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6 border-t border-white/[0.08]">
                {t.roleDivision.map((col, idx) => (
                  <div
                    key={col.num}
                    className={
                      idx > 0
                        ? 'pt-5 border-t border-white/[0.07] lg:pt-0 lg:border-t-0 lg:border-l lg:border-white/[0.08] lg:pl-7'
                        : ''
                    }
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <span className="font-mono-tech text-[12px] font-bold text-[#060608] bg-[#FDBB41] rounded-full px-2.5 py-0.5">
                        {col.num}
                      </span>
                      <span className="text-[13px] font-semibold text-[#FDBB41]">
                        {col.role}
                      </span>
                    </div>
                    <h4 className="text-[17px] font-bold text-[#F5F5F7] mb-2">
                      {col.title}
                    </h4>
                    <p className="text-[14px] text-[#E4E4E7] leading-relaxed">
                      {col.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* 3 Practitioners Editorial Roster with Curtain Reveal + Warm Spotlight */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {THERAPISTS.map((member, idx) => {
            const memberWaUrl = buildWhatsAppUrl(
              member.phoneDigits,
              member.whatsappGreeting[lang],
            )
            return (
              <motion.article
                key={member.id}
                id={`therapist-card-${member.id}`}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.75, delay: idx * 0.12, ease: APPLE_EASE }}
                className="w-full max-w-[400px] mx-auto sm:max-w-none h-full"
              >
                <SpotlightCard className="surface-card surface-card-hover rounded-[28px] flex flex-col h-full">
                  {/* Portrait (uniform 10:11 ratio matching 840x920 face-aligned crops + curtain reveal) */}
                  <motion.div
                    initial={{ clipPath: 'inset(10% 0% 0% 0%)' }}
                    whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.85, delay: idx * 0.12, ease: APPLE_EASE }}
                    className="relative aspect-[10/11] w-full overflow-hidden bg-[#121216]"
                  >
                    <motion.img
                      initial={{ scale: 1.08 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 1.05, delay: idx * 0.12, ease: APPLE_EASE }}
                      src={member.image}
                      alt={`${member.nameEn} ${member.nameZh} — ${member.role[lang]}`}
                      width={840}
                      height={920}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${member.imagePosition} transition-transform duration-700 hover:scale-[1.03]`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/20 to-transparent" />
                    <div className="absolute bottom-5 left-6 right-6">
                      <p className="text-[12px] font-medium text-[#FDBB41] tracking-wide mb-1">
                        {member.role[lang]}
                      </p>
                      <h3 className="text-[26px] font-bold text-[#F5F5F7] leading-tight">
                        {lang === 'zh' ? (
                          <>
                            {member.nameZh}{' '}
                            <span className="text-[18px] font-medium text-[#E4E4E7] ml-1">
                              {member.nameEn}
                            </span>
                          </>
                        ) : (
                          <>
                            {member.nameEn}{' '}
                            <span className="text-[18px] font-medium text-[#E4E4E7] ml-1">
                              {member.nameZh}
                            </span>
                          </>
                        )}
                      </h3>
                    </div>
                  </motion.div>

                  {/* Details & Individual Contacts */}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-6 relative z-20">
                    <div className="space-y-5">
                      {/* Representative team experience */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B8C2] mb-2.5 flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-[#FDBB41]" />
                          <span>{t.fieldLabel}</span>
                        </p>
                        <ul className="space-y-1.5">
                          {member.teamRoles[lang].map((role) => (
                            <li
                              key={role}
                              className="text-[14px] font-medium text-[#F5F5F7] leading-snug"
                            >
                              {role}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Academic / Clinical credentials */}
                      <div className="pt-4 border-t border-white/[0.07]">
                        <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8B8C2] mb-2">
                          {t.credentialsLabel}
                        </p>
                        <ul className="space-y-1">
                          {member.credentials.map((cred) => (
                            <li
                              key={cred}
                              className="text-[12.5px] text-[#E4E4E7] leading-relaxed"
                            >
                              {cred}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Individual Contact Footer (>=44px touch targets) */}
                    <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2.5">
                      <motion.a
                        id={`therapist-wa-${member.id}`}
                        href={memberWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track="whatsapp_booking"
                        onClick={() =>
                          trackClinicEvent('whatsapp_click', {
                            location: `team_${member.id}`,
                          })
                        }
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] hover:bg-[#FDBB41] text-[#F5F5F7] hover:text-[#060608] text-[13px] font-medium px-4 min-h-[44px] transition-colors duration-200"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span className="font-mono-tech text-[12px]">
                          {member.phoneDisplay}
                        </span>
                      </motion.a>

                      {member.instagramHandle && member.instagramUrl && (
                        <a
                          id={`therapist-ig-${member.id}`}
                          href={member.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors px-2.5 min-h-[44px]"
                        >
                          <InstagramIcon className="w-3.5 h-3.5" />
                          <span>{member.instagramHandle}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
