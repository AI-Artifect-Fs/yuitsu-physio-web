import { motion } from 'framer-motion'
import { Newspaper, Play, ArrowUpRight, Camera } from 'lucide-react'
import type { Lang } from '../data/content'
import {
  MEDIA_INTERVIEWS,
  EVENT_PHOTO_HIGHLIGHTS,
  splitFeaturedAndArchiveMedia,
} from '../data/events'
import {
  APPLE_EASE,
  MaskedReveal,
  SectionHeader,
  SpotlightCard,
} from './MotionPrimitives'

interface EventsSectionProps {
  lang: Lang
}

const SECTION_COPY = {
  zh: {
    chapter: '05 / 受邀訪問與活動花絮',
    heading: '走進媒體與活動現場，\n分享實證物理治療。',
    subheading:
      '本部分劃分為「受邀訪問（報道／影片）」與「活動花絮（相片）」兩個區域，方便查閱外部媒體專訪連結及瀏覽診所各項活動實況。',
    interviewsEyebrow: 'MEDIA INTERVIEWS · 報道／影片',
    interviewsTitle: '受邀訪問（報道 / 影片）',
    interviewsSub: '點擊卡片將直接開啟相關專訪報道、影片或官方 Instagram 精選分享。',
    articleBadge: '媒體報道',
    videoBadge: '專題影片',
    archiveTitle: '更多已收錄專訪及影片紀錄',
    photosEyebrow: 'EVENT HIGHLIGHTS · 活動相片',
    photosTitle: '活動花絮（相片）',
    photosSub: '橫向自動滑動相片紀實（滑鼠移上可暫停瀏覽），精選港隊隨隊醫療與各大運動賽事現場紀錄。',
    photoSlotHint: '待換上活動相片',
  },
  en: {
    chapter: '05 / Media & Event Highlights',
    heading: 'On air and on site,\nsharing evidence-based care.',
    subheading:
      'Organized into two dedicated showcases—external Media Interviews (articles & videos) and a continuous Event Highlights photo filmstrip.',
    interviewsEyebrow: 'MEDIA INTERVIEWS · ARTICLES & VIDEOS',
    interviewsTitle: 'Media Interviews (Articles / Videos)',
    interviewsSub: 'Click any card to open the featured publication, video, or official Instagram post directly.',
    articleBadge: 'Article',
    videoBadge: 'Video Feature',
    archiveTitle: 'More Archived Features & Interviews',
    photosEyebrow: 'EVENT HIGHLIGHTS · PHOTO GALLERY',
    photosTitle: 'Event Highlights (Photos)',
    photosSub: 'Seamless horizontal auto-scrolling filmstrip (pauses on hover) showcasing team physiotherapy & matchday moments.',
    photoSlotHint: 'Photo slot ready',
  },
} as const

export function EventsSection({ lang }: EventsSectionProps) {
  const copy = SECTION_COPY[lang]
  const { featured: featuredMedia, archive: archiveMedia } =
    splitFeaturedAndArchiveMedia(MEDIA_INTERVIEWS)
  // Duplicate array once for seamless 0% -> -50% GPU marquee loop
  const marqueePhotos = [...EVENT_PHOTO_HIGHLIGHTS, ...EVENT_PHOTO_HIGHLIGHTS]

  return (
    <section
      id="events"
      className="relative bg-[#07070A] py-24 sm:py-32 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle top warm ambient sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-[radial-gradient(ellipse_at_top,rgba(253,187,65,0.08),transparent_70%)]"
      />

      {/* SUB-BLOCK A: 受邀訪問（報道 / 影片） */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={copy.chapter}
          heading={copy.heading}
          subheading={copy.subheading}
          lang={lang}
          className="mb-12 sm:mb-14"
        />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono-tech text-[11.5px] tracking-[0.18em] uppercase text-[#FDBB41] mb-2">
              {copy.interviewsEyebrow}
            </p>
            <h3 className="text-[24px] sm:text-[28px] font-bold text-[#F5F5F7]">
              {copy.interviewsTitle}
            </h3>
            <p className="text-[14px] sm:text-[15px] text-[#C8C8D0] mt-1.5">
              {copy.interviewsSub}
            </p>
          </div>
        </div>

        {/* Top 2 Featured Spotlight Cards (Latest Article + Latest Video) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {featuredMedia.map((item, idx) => {
            const isVideo = item.type === 'video'
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: APPLE_EASE }}
                className="h-full"
              >
                <SpotlightCard className="h-full rounded-[28px] bg-[#121217] border border-white/[0.1] hover:border-[#FDBB41]/45 transition-colors duration-300 group">
                  <a
                    id={`media-interview-card-${item.index}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDBB41]"
                  >
                    {/* Visual Header: Auto-fetched cover image or sleek numbered dark editorial frame */}
                    <div className="relative h-60 sm:h-68 overflow-hidden bg-[#0B0B10] border-b border-white/[0.07]">
                      {item.coverImage ? (
                        <>
                          <img
                            src={item.coverImage}
                            alt={item.title[lang]}
                            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#121217] via-[#121217]/20 to-black/30" />
                        </>
                      ) : (
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(253,187,65,0.14),transparent_58%),linear-gradient(155deg,#181820_0%,#0B0B10_100%)] flex flex-col items-center justify-center p-6">
                          <span className="font-mono-tech text-[76px] sm:text-[92px] font-bold leading-none tracking-tight text-white/[0.08] select-none transition-transform duration-500 group-hover:scale-105">
                            {item.index}
                          </span>
                          <div className="absolute inset-0 flex items-center justify-center">
                            {isVideo ? (
                              <span className="w-16 h-16 rounded-full bg-[#FDBB41]/15 group-hover:bg-[#FDBB41] border border-[#FDBB41]/55 text-[#FDBB41] group-hover:text-[#060608] flex items-center justify-center shadow-[0_14px_38px_-10px_rgba(253,187,65,0.45)] transition-all duration-300 group-hover:scale-105">
                                <Play className="w-6 h-6 fill-current ml-0.5" />
                              </span>
                            ) : (
                              <span className="w-16 h-16 rounded-2xl bg-white/[0.05] group-hover:bg-[#FDBB41] border border-white/[0.14] group-hover:border-[#FDBB41] text-[#FDBB41] group-hover:text-[#060608] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                                <Newspaper className="w-7 h-7" />
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Top Badges: Index + Type */}
                      <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tech text-[12px] font-bold rounded-full bg-[#FDBB41] text-[#060608] px-3 py-1">
                            {item.index}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090D]/85 backdrop-blur-md border border-white/[0.14] text-[#F5F5F7] text-[11.5px] font-medium px-3 py-1">
                            {isVideo ? (
                              <Play className="w-3 h-3 text-[#FDBB41] fill-current" />
                            ) : (
                              <Newspaper className="w-3 h-3 text-[#FDBB41]" />
                            )}
                            <span>{isVideo ? copy.videoBadge : copy.articleBadge}</span>
                          </span>
                        </div>

                        <span className="font-mono-tech text-[11px] text-[#C8C8D0] bg-[#09090D]/80 backdrop-blur-md border border-white/[0.1] rounded-full px-3 py-1">
                          {item.date}
                        </span>
                      </div>
                    </div>

                    {/* Card Copy & External Link Cue */}
                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6 relative z-20">
                      <div>
                        <p className="text-[12.5px] font-medium text-[#C8C8D0] mb-2">
                          {item.outlet[lang]}
                        </p>
                        <h4 className="text-[20px] sm:text-[22px] font-bold text-[#F5F5F7] leading-snug group-hover:text-[#FDBB41] transition-colors line-clamp-2">
                          {item.title[lang]}
                        </h4>
                        <p className="mt-3.5 text-[14.5px] sm:text-[15px] text-[#E4E4E7] leading-relaxed whitespace-pre-line line-clamp-4">
                          {item.summary[lang]}
                        </p>
                      </div>

                      <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between text-[14px] font-semibold text-[#FDBB41]">
                        <span>{item.ctaLabel[lang]}</span>
                        <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FDBB41]/12 group-hover:bg-[#FDBB41] text-[#FDBB41] group-hover:text-[#060608] border border-[#FDBB41]/35 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </a>
                </SpotlightCard>
              </motion.div>
            )
          })}
        </div>

        {/* Archive Small Cards Grid (Rendered automatically when >2 items are published in Google Sheet) */}
        {archiveMedia.length > 0 && (
          <div id="media-archive-grid" className="mt-10 pt-8 border-t border-white/[0.06]">
            <p className="font-mono-tech text-[11.5px] tracking-[0.14em] uppercase text-[#C8C8D0] mb-5">
              {copy.archiveTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {archiveMedia.map((item) => {
                const isVideo = item.type === 'video'
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl bg-[#111116] border border-white/[0.08] hover:border-[#FDBB41]/45 overflow-hidden transition-colors duration-300"
                  >
                    <div className="relative h-36 bg-[#0B0B10] overflow-hidden border-b border-white/[0.06]">
                      {item.coverImage ? (
                        <>
                          <img
                            src={item.coverImage}
                            alt={item.title[lang]}
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111116]/90 via-transparent to-black/25" />
                        </>
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[radial-gradient(circle_at_80%_20%,rgba(253,187,65,0.1),transparent_60%)]">
                          <span className="font-mono-tech text-[42px] font-bold text-white/[0.08]">
                            {item.index}
                          </span>
                        </div>
                      )}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#09090D]/85 backdrop-blur-md border border-white/[0.12] text-[#F5F5F7] text-[10.5px] font-medium px-2.5 py-0.5">
                          {isVideo ? (
                            <Play className="w-2.5 h-2.5 text-[#FDBB41] fill-current" />
                          ) : (
                            <Newspaper className="w-2.5 h-2.5 text-[#FDBB41]" />
                          )}
                          <span>{isVideo ? copy.videoBadge : copy.articleBadge}</span>
                        </span>
                        <span className="font-mono-tech text-[10.5px] text-[#C8C8D0] bg-[#09090D]/80 rounded-full px-2.5 py-0.5">
                          {item.date}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <p className="text-[11px] text-[#B8B8C2] mb-1 truncate">
                          {item.outlet[lang]}
                        </p>
                        <h5 className="text-[15px] font-bold text-[#F5F5F7] group-hover:text-[#FDBB41] transition-colors line-clamp-2 leading-snug">
                          {item.title[lang]}
                        </h5>
                      </div>
                      <div className="flex items-center justify-between text-[12px] font-semibold text-[#FDBB41] pt-2 border-t border-white/[0.06]">
                        <span>{item.ctaLabel[lang]}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* SUB-BLOCK B: 活動花絮（相片橫向自動滑動 — 原版 Cinema Marquee） */}
      <div className="relative z-10 mt-20 sm:mt-24 pt-16 border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-10">
          <div className="max-w-3xl">
            <MaskedReveal>
              <p className="font-mono-tech text-[11.5px] tracking-[0.18em] uppercase text-[#FDBB41] mb-2">
                {copy.photosEyebrow}
              </p>
            </MaskedReveal>
            <MaskedReveal delay={0.06}>
              <h3 className="text-[24px] sm:text-[28px] font-bold text-[#F5F5F7]">
                {copy.photosTitle}
              </h3>
            </MaskedReveal>
            <p className="text-[14px] sm:text-[15px] text-[#C8C8D0] mt-1.5 leading-relaxed">
              {copy.photosSub}
            </p>
          </div>
        </div>

        <div
          id="events-photo-marquee"
          className="cinema-marquee-wrapper relative overflow-x-auto lg:overflow-hidden pb-4 lg:pb-2"
        >
          {/* Feathered obsidian edge gradients on desktop */}
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#07070A] to-transparent" />
          <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#07070A] to-transparent" />

          <div className="cinema-marquee-track gap-5 px-5 sm:px-8">
            {marqueePhotos.map((shot, idx) => (
              <figure
                key={`${shot.id}-${idx}`}
                className="relative w-[300px] sm:w-[400px] h-[240px] sm:h-[275px] rounded-2xl overflow-hidden surface-card flex-shrink-0 group transition-transform duration-500 ease-out hover:-translate-y-1.5 mr-5"
              >
                {shot.image ? (
                  <>
                    <img
                      src={shot.image}
                      alt={shot.caption[lang]}
                      className={`w-full h-full object-cover ${shot.focalClass ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/30 to-transparent" />
                  </>
                ) : (
                  <div className="w-full h-full bg-[radial-gradient(circle_at_85%_18%,rgba(253,187,65,0.12),transparent_55%),linear-gradient(150deg,#16161D_0%,#0B0B10_100%)] flex flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[12px] font-bold text-[#FDBB41] bg-[#FDBB41]/12 border border-[#FDBB41]/30 rounded-full px-3 py-0.5">
                        {shot.index}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#B8B8C2]">
                        <Camera className="w-3.5 h-3.5 text-[#FDBB41]/80" />
                        <span>{copy.photoSlotHint}</span>
                      </span>
                    </div>

                    <div className="flex items-center justify-center my-auto">
                      <span className="font-mono-tech text-[68px] font-bold leading-none text-white/[0.08] select-none transition-transform duration-500 group-hover:scale-105">
                        {shot.index}
                      </span>
                    </div>

                    <div className="h-8" />
                  </div>
                )}

                <figcaption className="absolute bottom-4 left-5 right-5">
                  <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.14em] text-[#FDBB41] mb-0.5">
                    {shot.tag[lang]}
                  </p>
                  <p className="text-[13px] font-medium text-[#F5F5F7] truncate">
                    {shot.caption[lang]}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
