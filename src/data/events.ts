import type { Lang } from './content'
import { CLINIC_INSTAGRAM_URL } from './content'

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
  tag: Record<Lang, string>
  caption: Record<Lang, string>
}

/**
 * Editable data for "05 / 受邀訪問與活動花絮" — Sub-section A: 受邀訪問（報道 / 影片）.
 * Replace `title`, `summary`, `outlet`, `date`, `url`, and optional `coverImage` once real materials are ready.
 */
export const MEDIA_INTERVIEWS: MediaInterviewItem[] = [
  {
    id: 'interview-01',
    index: '01',
    type: 'article',
    url: CLINIC_INSTAGRAM_URL, // TODO: Replace with actual news/article URL
    outlet: {
      zh: '媒體報道 · 預覽位 01',
      en: 'Media Article · Preview Slot 01',
    },
    date: '待更新 · YYYY.MM',
    title: {
      zh: '受邀媒體專訪報道 01（標題待更新）',
      en: 'Featured Media Article 01 (Title Pending)',
    },
    summary: {
      zh: '預留位置供日後放上專欄文章、報章或網上媒體專訪簡介；點擊整張卡片將直接跳轉至原報道網站閱讀全文。',
      en: 'Reserved preview slot for press coverage or online feature summary. Clicking this card opens the external publication directly in a new tab.',
    },
    ctaLabel: {
      zh: '前往閱讀報道',
      en: 'Read Full Article',
    },
  },
  {
    id: 'interview-02',
    index: '02',
    type: 'video',
    url: CLINIC_INSTAGRAM_URL, // TODO: Replace with actual YouTube / TV / IG Reels video URL
    outlet: {
      zh: '專題影片 · 預覽位 02',
      en: 'Featured Video · Preview Slot 02',
    },
    date: '待更新 · YYYY.MM',
    title: {
      zh: '受邀電視／網上影片訪問 02（標題待更新）',
      en: 'Invited Video Interview 02 (Title Pending)',
    },
    summary: {
      zh: '預留位置供日後放上電視節目、YouTube 專訪或 IG Reels 影片摘要；點擊整張卡片將直接連結至影片平台觀看。',
      en: 'Reserved preview slot for TV interviews, YouTube features, or video reels. Clicking this card opens the external video directly in a new tab.',
    },
    ctaLabel: {
      zh: '前往觀看影片',
      en: 'Watch Video',
    },
  },
]

/**
 * Editable data for "05 / 受邀訪問與活動花絮" — Sub-section B: 活動花絮（相片橫向自動滑動）.
 * Drop an imported `image` into any item below to automatically replace the numbered placeholder card.
 */
export const EVENT_PHOTO_HIGHLIGHTS: EventPhotoHighlightItem[] = [
  {
    id: 'event-photo-01',
    index: '01',
    tag: { zh: '活動花絮 01', en: 'Event Highlight 01' },
    caption: { zh: '相片佔位 01｜日後更新講座、工作坊或活動實況相片', en: 'Photo Slot 01 · Ready for event & workshop photography' },
  },
  {
    id: 'event-photo-02',
    index: '02',
    tag: { zh: '活動花絮 02', en: 'Event Highlight 02' },
    caption: { zh: '相片佔位 02｜日後更新賽事隨隊或健康講座現場紀錄', en: 'Photo Slot 02 · Ready for matchday or seminar highlights' },
  },
  {
    id: 'event-photo-03',
    index: '03',
    tag: { zh: '活動花絮 03', en: 'Event Highlight 03' },
    caption: { zh: '相片佔位 03｜日後更新社群復康體驗與交流時刻', en: 'Photo Slot 03 · Ready for community rehab & clinic moments' },
  },
  {
    id: 'event-photo-04',
    index: '04',
    tag: { zh: '活動花絮 04', en: 'Event Highlight 04' },
    caption: { zh: '相片佔位 04｜日後更新媒體拍攝或團隊活動花絮', en: 'Photo Slot 04 · Ready for behind-the-scenes media moments' },
  },
  {
    id: 'event-photo-05',
    index: '05',
    tag: { zh: '活動花絮 05', en: 'Event Highlight 05' },
    caption: { zh: '相片佔位 05｜日後更新受邀分享與合作機構活動留影', en: 'Photo Slot 05 · Ready for guest talks & partner events' },
  },
]
