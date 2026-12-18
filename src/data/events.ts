import type { Lang } from './content'
import { IMAGES } from '../assets'
import syncedMedia from './mediaSynced.json'

export type MediaInterviewType = 'article' | 'video'

export interface MediaInterviewItem {
  id: string
  index: string
  type: MediaInterviewType
  /** Optional cover photo URL / local cached path; renders a sleek numbered dark-glass placeholder when omitted */
  coverImage?: string
  /** External article or video URL opened in a new tab when the card is clicked */
  url: string
  outlet: Record<Lang, string>
  date: string
  title: Record<Lang, string>
  summary: Record<Lang, string>
  ctaLabel: Record<Lang, string>
}

export interface EventPhotoHighlightItem {
  id: string
  index: string
  image: string
  width: number
  height: number
  /** Optional CSS object-position focal point so subjects stay properly framed */
  focalClass?: string
  tag: Record<Lang, string>
  caption: Record<Lang, string>
}

/**
 * Synced from the clinic's Google Sheet collector (`scripts/sync-media-sheet.mjs`)
 * into `src/data/mediaSynced.json`.
 */
export const MEDIA_INTERVIEWS: MediaInterviewItem[] =
  syncedMedia as MediaInterviewItem[]

/**
 * Splits published media items into:
 * - `featured`: Top 2 spotlight cards (latest article + latest video, or top 2 if one type is absent)
 * - `archive`: Remaining published items rendered as compact cards below
 */
export function splitFeaturedAndArchiveMedia(items: MediaInterviewItem[]): {
  featured: MediaInterviewItem[]
  archive: MediaInterviewItem[]
} {
  if (items.length <= 2) {
    return { featured: items, archive: [] }
  }

  const latestArticle = items.find((i) => i.type === 'article')
  const latestVideo = items.find((i) => i.type === 'video')

  const featured: MediaInterviewItem[] = []
  if (latestArticle) featured.push(latestArticle)
  if (latestVideo && latestVideo.id !== latestArticle?.id) featured.push(latestVideo)

  for (const item of items) {
    if (featured.length >= 2) break
    if (!featured.some((f) => f.id === item.id)) {
      featured.push(item)
    }
  }

  const featuredIds = new Set(featured.map((f) => f.id))
  const archive = items.filter((item) => !featuredIds.has(item.id))

  return { featured, archive }
}

/**
 * Field & Event Photo Marquee highlights (extensible array for adding clinic & team photos).
 */
export const EVENT_PHOTO_HIGHLIGHTS: EventPhotoHighlightItem[] = [
  {
    id: 'event-photo-01',
    index: '01',
    image: IMAGES.fieldPitchCare,
    width: 1400,
    height: 932,
    focalClass: 'object-[50%_22%]',
    tag: { zh: '港隊足球隨隊醫療', en: 'HK Football Pitch-Side' },
    caption: {
      zh: '香港足球代表隊國際賽事場邊評估與護貼支援',
      en: 'Pitch-side physiotherapy and taping support for HK Representative Football Team',
    },
  },
  {
    id: 'event-photo-02',
    index: '02',
    image: IMAGES.fieldStadiumLineup,
    width: 1400,
    height: 932,
    focalClass: 'object-[50%_25%]',
    tag: { zh: '國際賽事隨隊團隊', en: 'International Matchday' },
    caption: {
      zh: '大型國際足球賽事賽前熱身與跨專業醫療團隊協作',
      en: 'Pre-match preparation and multidisciplinary medical support at stadium',
    },
  },
  {
    id: 'event-photo-03',
    index: '03',
    image: IMAGES.fieldLockerRoom,
    width: 1200,
    height: 799,
    focalClass: 'object-[50%_20%]',
    tag: { zh: '更衣室賽前評估', en: 'Locker-Room Prep' },
    caption: {
      zh: '賽前關節活動度檢查、急性肌肉防護貼紮與恢復支援',
      en: 'Pre-match joint mobility screening, protective taping and recovery care',
    },
  },
  {
    id: 'event-photo-04',
    index: '04',
    image: IMAGES.fieldJudo,
    width: 900,
    height: 1200,
    focalClass: 'object-[50%_22%]',
    tag: { zh: '香港柔道代表隊', en: 'HK Judo Team' },
    caption: {
      zh: '香港柔道代表隊公開賽隨隊物理治療及急性創傷處理',
      en: 'Tournament sideline physiotherapy and acute injury care for HK Judo Team',
    },
  },
  {
    id: 'event-photo-05',
    index: '05',
    image: IMAGES.fieldSideline,
    width: 900,
    height: 1125,
    focalClass: 'object-[50%_25%]',
    tag: { zh: '場邊動態評估', en: 'Sideline Assessment' },
    caption: {
      zh: '賽事現場運動員即時檢查、軟組織放鬆及安全重返評估',
      en: 'In-competition athlete assessment, soft tissue care and return-to-play screening',
    },
  },
]
