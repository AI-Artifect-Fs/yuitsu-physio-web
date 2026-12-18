import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Calendar, User } from 'lucide-react'
import { InstagramIcon } from './InstagramIcon'
import { CLINIC_INSTAGRAM_URL, type Lang } from '../data/content'
import {
  KNOWLEDGE_ARTICLES,
  KNOWLEDGE_CATEGORIES,
  type ArticleCategory,
} from '../data/articles'
import {
  SectionHeader,
  SpotlightCard,
  APPLE_EASE,
} from './MotionPrimitives'

interface KnowledgeSectionProps {
  lang: Lang
}

const COPY_KNOWLEDGE = {
  zh: {
    chapter: '06 / 痛症及復康知識',
    heading: '診所衛教文章結構，\n將 IG 教育整理成可搜尋資源。',
    subheading:
      '本區預留用於將夕一團隊於 Instagram 發布的實證復康及痛症衛教內容整理成文章，方便新病人按分類搜尋及閱讀。在診所正式撰寫並審核文章前，以下僅展示欄位結構預留。',
    slotBadge: '[待診所確認] 文章架構預留',
    publishedBadge: '診所衛教文章',
    authorLabel: '作者／治療師',
    dateLabel: '發布日期',
    igLinkLabel: '相關 IG 連結',
    internalLinksLabel: '相關診所頁面',
    disclaimer:
      '公眾教育原則：所有知識文章內容均須由診所治療師撰寫及覆核，以淺白語言平衡說明原理、限制及警號症狀，不作誇大或保證療效宣稱，亦不取代個別臨床診斷。',
    followIgCta: '前往 @yuitsu_physio Instagram 專頁',
  },
  en: {
    chapter: '06 / Pain & Rehab Knowledge Hub',
    heading: 'Structured clinic articles,\nindexing IG education for search.',
    subheading:
      'This extensible library organizes clinic Instagram educational posts into searchable articles. Pending clinic authorship and clinical review, only structured placeholder slots are shown below without fabricated medical advice.',
    slotBadge: '[To be confirmed by clinic] Article Slot',
    publishedBadge: 'Clinic Education',
    authorLabel: 'Author / Therapist',
    dateLabel: 'Publish Date',
    igLinkLabel: 'Related IG Post',
    internalLinksLabel: 'Related Sections',
    disclaimer:
      'Public Education Standard: Articles are authored and reviewed by clinic practitioners using plain, balanced language on benefits, limitations, and red-flag symptoms, without replacing in-person clinical evaluation.',
    followIgCta: 'Visit @yuitsu_physio on Instagram',
  },
} as const

export function KnowledgeSection({ lang }: KnowledgeSectionProps) {
  const c = COPY_KNOWLEDGE[lang]
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory>('all')

  const filteredArticles =
    selectedCategory === 'all'
      ? KNOWLEDGE_ARTICLES
      : KNOWLEDGE_ARTICLES.filter((a) => a.category === selectedCategory)

  return (
    <section
      id="knowledge"
      className="relative py-24 sm:py-32 bg-[#060608] border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          chapter={c.chapter}
          heading={c.heading}
          subheading={c.subheading}
          lang={lang}
          className="mb-10"
        />

        {/* Category Filter Tabs (>=44px touch height) */}
        <div
          role="tablist"
          aria-label={lang === 'zh' ? '文章分類篩選' : 'Filter knowledge articles'}
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-white/[0.08]"
        >
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id
            return (
              <button
                key={cat.id}
                id={`knowledge-filter-${cat.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#FDBB41] text-[#060608] border-transparent font-semibold'
                    : 'bg-white/[0.05] text-[#E4E4E7] hover:text-[#F5F5F7] border-white/[0.09] hover:border-white/[0.2]'
                }`}
              >
                {cat.label[lang]}
              </button>
            )
          })}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              id={`knowledge-article-${article.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: APPLE_EASE }}
              className="h-full"
            >
              <SpotlightCard className="surface-card surface-card-hover rounded-[28px] p-6 sm:p-7 h-full flex flex-col justify-between gap-5">
                <div className="relative z-20 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] px-3 py-1 rounded-full bg-[#FDBB41]/14 text-[#FDBB41] border border-[#FDBB41]/30">
                      <BookOpen className="w-3 h-3" />
                      <span>
                        {article.status === 'placeholder'
                          ? c.slotBadge
                          : c.publishedBadge}
                      </span>
                    </span>
                  </div>

                  <h3 className="text-[18px] sm:text-[19px] font-bold text-[#F5F5F7] leading-snug">
                    {article.title[lang]}
                  </h3>

                  <p className="text-[14px] text-[#E4E4E7] leading-relaxed">
                    {article.summary[lang]}
                  </p>
                </div>

                <div className="relative z-20 space-y-3.5 pt-4 border-t border-white/[0.08] text-[12.5px]">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[#C8C8D0]">
                    <span className="inline-flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#FDBB41]" />
                      <span>
                        {c.authorLabel}：{article.author[lang]}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11.5px]">
                      <Calendar className="w-3.5 h-3.5 text-[#FDBB41]" />
                      <span>
                        {c.dateLabel}：{article.publishedDate}
                      </span>
                    </span>
                  </div>

                  {article.instagramUrl && (
                    <a
                      href={article.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] text-[13px] font-medium text-[#FDBB41] hover:text-[#FCD277] transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>{c.igLinkLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <div className="pt-2 border-t border-white/[0.06]">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#B8B8C2] mb-2">
                      {c.internalLinksLabel}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {article.relatedLinks.map((rl) => (
                        <a
                          key={rl.anchor}
                          href={rl.anchor}
                          className="inline-flex items-center gap-1 rounded-full bg-white/[0.06] hover:bg-[#FDBB41] text-[#E4E4E7] hover:text-[#060608] px-3 py-1.5 min-h-[36px] text-[12px] font-medium transition-colors"
                        >
                          <span>{rl.label[lang]}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.article>
          ))}
        </div>

        {/* Public Education Governance Banner */}
        <div className="mt-10 rounded-2xl bg-[#111116] border border-white/[0.08] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[13.5px] text-[#C8C8D0] leading-relaxed max-w-3xl">
            {c.disclaimer}
          </p>
          <a
            href={CLINIC_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.07] hover:bg-[#FDBB41] border border-white/[0.14] text-[#F5F5F7] hover:text-[#060608] font-semibold text-[13px] px-5 min-h-[44px] shrink-0 transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>{c.followIgCta}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
