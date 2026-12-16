import type { Lang } from './content'
import { IMAGES } from '../assets'

export type MediaInterviewType = 'article' | 'video'

export interface MediaInterviewItem {
  id: string
  index: string
  type: MediaInterviewType
  /** Optional cover photo URL / imported image; renders a sleek numbered dark-glass placeholder when omitted */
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
  /** Optional event photo URL / imported image; renders a sleek numbered placeholder card when omitted */
  image?: string
  /** Optional CSS object-position focal point so subjects stay properly framed */
  focalClass?: string
  tag: Record<Lang, string>
  caption: Record<Lang, string>
}

/**
 * Editable data for "05 / 受邀訪問與活動花絮" — Sub-section A: 受邀訪問（報道 / 影片）.
 * Linked to the clinic's Instagram features provided by the user.
 */
export const MEDIA_INTERVIEWS: MediaInterviewItem[] = [
  {
    id: 'interview-01',
    index: '01',
    type: 'article',
    url: 'https://www.instagram.com/share/IBYe3xeZs',
    outlet: {
      zh: 'Instagram 精選 · 01',
      en: 'Instagram Feature · 01',
    },
    date: 'IG · 01',
    title: {
      zh: '夕一物理治療精選分享 01',
      en: 'Yuitsu Physiotherapy Feature 01',
    },
    summary: {
      zh: '點擊卡片將直接前往夕一物理治療中心官方 Instagram 精選帖文／報道內容瀏覽詳情。',
      en: 'Click this card to open the featured Yuitsu Physiotherapy Instagram post directly in a new tab.',
    },
    ctaLabel: {
      zh: '前往 Instagram 查看',
      en: 'View on Instagram',
    },
  },
  {
    id: 'interview-02',
    index: '02',
    type: 'video',
    url: 'https://www.instagram.com/share/QL4fWZM4t',
    outlet: {
      zh: 'Instagram 影片 · 02',
      en: 'Instagram Video · 02',
    },
    date: 'IG · 02',
    title: {
      zh: '夕一物理治療精選影片 02',
      en: 'Yuitsu Physiotherapy Video Feature 02',
    },
    summary: {
      zh: '點擊卡片將直接前往夕一物理治療中心官方 Instagram 短片／訪問實況觀看完整影片。',
      en: 'Click this card to watch the featured Yuitsu Physiotherapy Instagram video directly in a new tab.',
    },
    ctaLabel: {
      zh: '前往觀看 Instagram 影片',
      en: 'Watch on Instagram',
    },
  },
]

/**
 * Editable data for "05 / 受邀訪問與活動花絮" — Sub-section B: 活動花絮（相片橫向自動滑動）.
 * Restored with the 5 field & team physiotherapy photos from the clinic PDF.
 */
export const EVENT_PHOTO_HIGHLIGHTS: EventPhotoHighlightItem[] = [
  {
    id: 'event-photo-01',
    index: '01',
    image: IMAGES.fieldPitchCare,
    focalClass: 'object-[50%_22%]',
    tag: { zh: '港隊足球隨隊醫療', en: 'HK Football Pitch-Side' },
    caption: {
      zh: '香港足球代表隊國際賽事場邊即時治療與護貼支援',
      en: 'Pitch-side physiotherapy & taping for HK Representative Football Team',
    },
  },
  {
    id: 'event-photo-02',
    index: '02',
    image: IMAGES.fieldStadiumLineup,
    focalClass: 'object-[50%_25%]',
    tag: { zh: '國際賽事隨隊團隊', en: 'International Matchday' },
    caption: {
      zh: '大型國際足球賽事賽前熱身與跨專業醫療團隊協作',
      en: 'Pre-match preparation & multidisciplinary medical support at stadium',
    },
  },
  {
    id: 'event-photo-03',
    index: '03',
    image: IMAGES.fieldLockerRoom,
    focalClass: 'object-[50%_20%]',
    tag: { zh: '更衣室賽前評估', en: 'Locker-Room Prep' },
    caption: {
      zh: '賽前關節活動度檢查、急性肌肉防護貼紮與狀態調整',
      en: 'Pre-match joint mobility screening, protective taping & readiness care',
    },
  },
  {
    id: 'event-photo-04',
    index: '04',
    image: IMAGES.fieldJudo,
    focalClass: 'object-[50%_22%]',
    tag: { zh: '香港柔道代表隊', en: 'HK Judo Team' },
    caption: {
      zh: '香港柔道代表隊公開賽隨隊物理治療及急性創傷處理',
      en: 'Tournament sideline physiotherapy & acute injury care for HK Judo Team',
    },
  },
  {
    id: 'event-photo-05',
    index: '05',
    image: IMAGES.fieldSideline,
    focalClass: 'object-[50%_25%]',
    tag: { zh: '場邊動態復康', en: 'Sideline Rehab' },
    caption: {
      zh: '運動員賽中即時評估、軟組織鬆弛與重返賽場支援',
      en: 'In-competition athlete assessment, soft tissue release & return-to-play',
    },
  },
]
