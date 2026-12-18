import type { Lang } from './content'

export type ArticleCategory = 'all' | 'spine' | 'sports' | 'ultrasound' | 'rehab'

export interface RelatedInternalLink {
  anchor: string
  label: Record<Lang, string>
}

export interface KnowledgeArticle {
  id: string
  slug: string
  category: Exclude<ArticleCategory, 'all'>
  status: 'placeholder' | 'published'
  title: Record<Lang, string>
  summary: Record<Lang, string>
  publishedDate: string
  author: Record<Lang, string>
  instagramUrl?: string
  relatedLinks: RelatedInternalLink[]
}

export const KNOWLEDGE_CATEGORIES: {
  id: ArticleCategory
  label: Record<Lang, string>
}[] = [
  { id: 'all', label: { zh: '全部主題', en: 'All Topics' } },
  { id: 'spine', label: { zh: '脊椎與頸腰', en: 'Spine & Posture' } },
  { id: 'sports', label: { zh: '運動創傷', en: 'Sports Injuries' } },
  { id: 'ultrasound', label: { zh: '超聲波與肌腱', en: 'Ultrasound & Tendons' } },
  { id: 'rehab', label: { zh: '復康訓練', en: 'Rehab Training' } },
]

/**
 * Search-indexed knowledge article slots for converting Instagram educational reels/posts
 * into browsable public articles.
 * NOTE: Strictly marked as placeholders until clinic therapists supply & approve final copy.
 */
export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'kb-slot-01',
    slug: 'msk-ultrasound-assessment-guide',
    category: 'ultrasound',
    status: 'placeholder',
    title: {
      zh: '[待診所確認] 文章標題 01｜例如：肩痛或肘痛何時適合配合肌肉骨骼超聲波評估？',
      en: '[To be confirmed by clinic] Article 01 · e.g., When MSK Ultrasound Assessment May Help Evaluate Shoulder or Elbow Pain',
    },
    summary: {
      zh: '[待診所確認] 文章摘要預留位置：由診所治療師撰寫及審核內容，平衡說明肌肉骨骼超聲波的觀察用途、與治療性超聲波之分別及檢查限制。',
      en: '[To be confirmed by clinic] Summary placeholder awaiting therapist-reviewed content covering balanced educational notes, clinical uses, and imaging limitations.',
    },
    publishedDate: '[待診所確認]',
    author: {
      zh: '[待診所確認] 主理治療師',
      en: '[To be confirmed by clinic] Clinic Therapist',
    },
    instagramUrl: 'https://www.instagram.com/yuitsu_physio/',
    relatedLinks: [
      {
        anchor: '#ultrasound',
        label: { zh: '了解超聲波評估', en: 'MSK Ultrasound Overview' },
      },
      {
        anchor: '#treatments',
        label: { zh: '查看治療選項', en: 'Treatment Modalities' },
      },
    ],
  },
  {
    id: 'kb-slot-02',
    slug: 'desk-neck-lower-back-rehab',
    category: 'spine',
    status: 'placeholder',
    title: {
      zh: '[待診所確認] 文章標題 02｜例如：長期伏案肩頸繃緊與下背不適的評估思路',
      en: '[To be confirmed by clinic] Article 02 · e.g., Assessment Principles for Persistent Desk-Related Neck & Lower Back Discomfort',
    },
    summary: {
      zh: '[待診所確認] 文章摘要預留位置：整理診所 Instagram 脊椎與辦公室姿勢教育內容，待治療師覆核文字、警號症狀提醒及練習安全注意事項後刊登。',
      en: '[To be confirmed by clinic] Summary placeholder structured to adapt clinic Instagram spinal care posts into searchable educational articles once clinician-reviewed.',
    },
    publishedDate: '[待診所確認]',
    author: {
      zh: '[待診所確認] 主理治療師',
      en: '[To be confirmed by clinic] Clinic Therapist',
    },
    instagramUrl: 'https://www.instagram.com/yuitsu_physio/',
    relatedLinks: [
      {
        anchor: '#first-visit',
        label: { zh: '首次就診流程', en: 'First Visit Flow' },
      },
      {
        anchor: '#pricing',
        label: { zh: '查看收費標準', en: 'View Fees' },
      },
    ],
  },
  {
    id: 'kb-slot-03',
    slug: 'return-to-sport-load-management',
    category: 'sports',
    status: 'placeholder',
    title: {
      zh: '[待診所確認] 文章標題 03｜例如：扭傷或筋膜繃緊後，如何循序銜接運動復康訓練？',
      en: '[To be confirmed by clinic] Article 03 · e.g., Gradual Return-to-Sport Progression After Joint Sprains or Muscle Strain',
    },
    summary: {
      zh: '[待診所確認] 文章摘要預留位置：將由物理治療師與運動治療師共同審核，說明痛症紓緩後如何逐步建立肌力與動作控制，並附何時應暫停及求醫之指引。',
      en: '[To be confirmed by clinic] Summary placeholder co-reviewed by Physiotherapists and Sports Therapists explaining graded load progression and safety precautions.',
    },
    publishedDate: '[待診所確認]',
    author: {
      zh: '[待診所確認] 物理／運動治療團隊',
      en: '[To be confirmed by clinic] Physio & Sports Therapy Team',
    },
    instagramUrl: 'https://www.instagram.com/yuitsu_physio/',
    relatedLinks: [
      {
        anchor: '#sports-rehab',
        label: { zh: '運動復康訓練區', en: 'Sports Rehab Space' },
      },
      {
        anchor: '#team',
        label: { zh: '認識治療團隊分工', en: 'Clinical Team Roles' },
      },
    ],
  },
]
