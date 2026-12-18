import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShieldAlert, Lock, FileCheck } from 'lucide-react'
import type { Lang } from '../data/content'
import { APPLE_EASE } from './MotionPrimitives'

export type LegalDocType = 'disclaimer' | 'privacy' | 'terms'

interface LegalModalProps {
  docType: LegalDocType | null
  onClose: () => void
  lang: Lang
}

const LEGAL_COPY: Record<
  Lang,
  Record<
    LegalDocType,
    {
      badge: string
      title: string
      statusNote: string
      sections: { heading: string; body: string }[]
    }
  >
> = {
  zh: {
    disclaimer: {
      badge: 'WEBSITE MEDICAL DISCLAIMER · 草擬範本',
      title: '一般醫療免責聲明（需診所覆核）',
      statusNote: '[待診所確認及法律覆核] 本文字僅為網站上線初期之結構範本，正式法律文本需經診所確認後更新。',
      sections: [
        {
          heading: '1. 一般資訊性質，不能取代專業評估',
          body: '本網站載列之文字、超聲波影像示例、治療選項介紹及衛教資訊僅供公眾教育及認識診所服務之用，並不構成對任何個人傷病之臨床診斷、治療處方或療效保證。',
        },
        {
          heading: '2. 警示症狀與立即停止原則',
          body: '如進行任何日常活動或居家練習期間出現劇痛、持續加劇之不適、肢體麻痺、肌肉無力、暈眩、步態不穩或其他異常症狀，應立即停止活動，並盡快聯絡註冊物理治療師或前往就近醫療機構求醫。',
        },
        {
          heading: '3. 轉介信與個別健康狀況',
          body: '接受香港註冊物理治療師主理之物理治療一般須依從香港法例配合註冊西醫簽發之有效轉介信。實際適合採用的檢查或治療方式須經治療師現場專業判斷。',
        },
      ],
    },
    privacy: {
      badge: 'PRIVACY & TRACKING CONSENT · 草擬範本',
      title: '私隱政策及數據追蹤通知（需診所覆核）',
      statusNote: '[待診所確認及法律覆核] 網站目前預設不啟用非必要追蹤 Cookies，待診所確定分析工具及私隱主任資料後覆核正式條文。',
      sections: [
        {
          heading: '1. 最小化資料收集原則',
          body: '本網站不設網上病歷系統或帳號登入表單。訪客透過 WhatsApp 或電話聯繫診所時所提供之個人或健康資料，將按香港《個人資料（私隱）條例》（第 486 章）及診所內部保密指引處理，具體資料收集聲明：[待診所確認]。',
        },
        {
          heading: '2. 網站分析與無個人識別原則（預留）',
          body: '日後如啟用網站流量分析或 WhatsApp 預約按鈕點擊統計，應避免收集不必要個人身分或健康資料。若日後加入會寫入 Cookies 之第三方追蹤工具（如 GA4／Meta Pixel），本位置及頁底橫幅將預先提供清晰的「同意／拒絕」設定供診所啟用前覆核。',
        },
        {
          heading: '3. 資料查詢及聯絡方式',
          body: '有關私隱事宜查詢人姓名／聯絡電郵：[待診所確認]（亦可致電 +852 9454 9211 向診所查詢）。',
        },
      ],
    },
    terms: {
      badge: 'TERMS OF USE · 草擬範本',
      title: '網站使用條款（需診所覆核）',
      statusNote: '[待診所確認及法律覆核] 以下條款為草擬佔位範本，正式版本須經診所負責團隊覆核確認。',
      sections: [
        {
          heading: '1. 內容及版權聲明',
          body: '本網站內之診所標誌、原創攝影、版面設計及文字內容（外部媒體報道或第三方社交平台連結除外）均屬夕一脊椎及運動物理治療中心（或相關授權方）所有，未經同意不得作商業轉載或竄改。',
        },
        {
          heading: '2. 收費、預約與外部連結',
          body: '網站列明之標準單次收費（物理治療 HK$1,200／運動復康及功能性訓練 HK$700）以診所現場及預約當日確認為準。外部媒體報道、Instagram 及 Google Maps 連結由第三方平台維護，本中心不負責第三方平台之私隱實務或內容更動。',
        },
        {
          heading: '3. 條款修訂與適用法律',
          body: '本條款受香港特別行政區法律管轄；正式版本更新日期與聯絡窗口：[待診所確認]。',
        },
      ],
    },
  },
  en: {
    disclaimer: {
      badge: 'WEBSITE MEDICAL DISCLAIMER · DRAFT',
      title: 'General Medical Disclaimer (Pending Clinic Review)',
      statusNote: '[To be confirmed by clinic & legal review] This draft text serves as a structural placeholder until formally reviewed and approved by the clinic.',
      sections: [
        {
          heading: '1. Informational Use Only — Not a Substitute for Clinical Assessment',
          body: 'All information, ultrasound sample imagery, treatment descriptions, and educational articles on this website are intended solely for general public education and service overview. They do not constitute medical diagnosis, individualized treatment advice, or any guarantee of outcomes.',
        },
        {
          heading: '2. Stop & Seek Medical Attention for Warning Symptoms',
          body: 'If you experience severe pain, worsening discomfort, numbness, limb weakness, dizziness, balance loss, or other unusual symptoms during any activity or exercise, stop immediately and contact a registered physiotherapist or seek prompt medical care.',
        },
        {
          heading: '3. Referral Letters & In-Person Screening',
          body: 'Physiotherapy treatment in Hong Kong generally requires a valid registered medical doctor referral letter. Final suitability for any modality or MSK ultrasound check is determined only after in-person screening.',
        },
      ],
    },
    privacy: {
      badge: 'PRIVACY & TRACKING CONSENT · DRAFT',
      title: 'Privacy Policy & Analytics Consent (Pending Clinic Review)',
      statusNote: '[To be confirmed by clinic & legal review] Non-essential tracking cookies are disabled by default until the clinic finalizes its privacy officer details and analytics setup.',
      sections: [
        {
          heading: '1. Minimal Data Collection',
          body: 'This marketing website does not store patient records or web intake forms. Any details shared via WhatsApp or phone are handled per Hong Kong PDPO (Cap. 486) guidelines; specific Personal Information Collection Statement details: [To be confirmed by clinic].',
        },
        {
          heading: '2. Privacy-Respecting Analytics & Future Consent Controls',
          body: 'Any web traffic or WhatsApp booking click tracking should avoid collecting unnecessary personal data. Before enabling cookie-based analytics (e.g. GA4), a clear consent notice and opt-in/opt-out mechanism should be reviewed and enabled.',
        },
        {
          heading: '3. Privacy Contact Details',
          body: 'Designated Data Protection Contact / Clinic Email: [To be confirmed by clinic] (or telephone +852 9454 9211).',
        },
      ],
    },
    terms: {
      badge: 'TERMS OF USE · DRAFT',
      title: 'Website Terms of Use (Pending Clinic Review)',
      statusNote: '[To be confirmed by clinic & legal review] Draft placeholder copy awaiting clinic confirmation.',
      sections: [
        {
          heading: '1. Intellectual Property',
          body: 'All clinic logos, original photography, layout elements, and clinic-authored copy (excluding linked external news/Instagram features) remain the property of Yuitsu Spine & Sports Physiotherapy Centre and may not be reproduced commercially without consent.',
        },
        {
          heading: '2. Fee Guidance & Third-Party Links',
          body: 'Listed single-session fees (Physiotherapy HK$1,200; Sports Rehab HK$700) are subject to in-clinic confirmation at appointment booking. External news outlets, Instagram, and Google Maps links operate under their respective terms and privacy policies.',
        },
        {
          heading: '3. Governing Law & Updates',
          body: 'Governed by the laws of Hong Kong SAR. Effective date and formal legal contact: [To be confirmed by clinic].',
        },
      ],
    },
  },
}

export function LegalModal({ docType, onClose, lang }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [docType, onClose])

  const doc = docType ? LEGAL_COPY[lang][docType] : null
  const Icon =
    docType === 'disclaimer'
      ? ShieldAlert
      : docType === 'privacy'
        ? Lock
        : FileCheck

  return (
    <AnimatePresence>
      {docType && doc && (
        <motion.div
          id="legal-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] bg-black/82 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.26, ease: APPLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-[28px] bg-[#121217] border border-white/[0.12] shadow-2xl overflow-hidden my-auto max-h-[88vh] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-white/[0.08] bg-[#0D0D12] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#FDBB41]/15 border border-[#FDBB41]/30 flex items-center justify-center text-[#FDBB41] shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[10.5px] tracking-[0.14em] uppercase text-[#FDBB41] truncate">
                    {doc.badge}
                  </p>
                  <h2
                    id="legal-modal-title"
                    className="text-[16px] sm:text-[18px] font-bold text-[#F5F5F7] truncate"
                  >
                    {doc.title}
                  </h2>
                </div>
              </div>

              <button
                id="legal-modal-close"
                type="button"
                onClick={onClose}
                aria-label={lang === 'zh' ? '關閉' : 'Close'}
                className="w-11 h-11 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] flex items-center justify-center text-[#F5F5F7] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              <div className="rounded-xl bg-[#FDBB41]/10 border border-[#FDBB41]/35 p-4 text-[13px] text-[#FDE68A] leading-relaxed">
                {doc.statusNote}
              </div>

              {doc.sections.map((sec) => (
                <div key={sec.heading} className="space-y-1.5">
                  <h3 className="text-[15px] font-bold text-[#F5F5F7]">
                    {sec.heading}
                  </h3>
                  <p className="text-[14px] text-[#E4E4E7] leading-relaxed">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
