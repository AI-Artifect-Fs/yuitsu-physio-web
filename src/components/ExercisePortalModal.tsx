import { useState, useEffect, useRef, type FormEvent, type ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  KeyRound,
  FileText,
  Download,
  ExternalLink,
  ArrowLeft,
  Upload,
  Shuffle,
  Check,
  Copy,
  Trash2,
  Eye,
  ShieldCheck,
  AlertCircle,
  MessageCircle,
  Cloud,
  HardDrive,
  Lock,
} from 'lucide-react'
import {
  CLINIC_WHATSAPP_NUMBER,
  buildWhatsAppUrl,
  type Lang,
} from '../data/content'
import {
  THERAPIST_PORTAL_PASSCODE,
  type PatientExercisePlan,
} from '../data/patientPlans'
import {
  isCloudStorageConfigured,
  normalizeCode,
  generateRandomPatientCode,
  listAllPlans,
  findPlanByCode,
  savePlanWithPdf,
  deleteCustomPlan,
  getUploadedPdfBlob,
} from '../services/planStorage'
import { APPLE_EASE } from './MotionPrimitives'

interface ExercisePortalModalProps {
  isOpen: boolean
  onClose: () => void
  lang: Lang
}

type PortalView = 'gate' | 'patient' | 'therapist'
type GateTab = 'patient' | 'staff'

const THERAPIST_OPTIONS = [
  'Dennis Lo 盧浩鏘',
  'Noel Lam 林雋欣',
  'Frank So 蘇冠鏵',
]

const PHASE_PRESETS = [
  {
    zh: '第一階段 · 精準止痛與軟組織放鬆',
    en: 'Stage 1 · Targeted Relief & Tissue Release',
  },
  {
    zh: '第二階段 · 目標導向肌力與穩定強化',
    en: 'Stage 2 · Goal-Oriented Strength & Stability',
  },
  {
    zh: '第三階段 · 專項功能與重返運動表現',
    en: 'Stage 3 · Sport-Specific Return to Performance',
  },
]

const PORTAL_COPY = {
  zh: {
    eyebrow: 'YUITSU CLIENT PORTAL · 客戶動作清單',
    gateTitle: '個人化復康動作清單 PDF 領取及管理',
    tabPatient: '求診客人領取',
    tabStaff: '治療師管理入口',
    patientIntro:
      '請輸入由夕一物理治療師提供的專屬病人編號，即可於手機或電腦直接查閱及下載您的個人居家復康動作清單 PDF。',
    inputLabel: '病人專屬編號',
    inputPlaceholder: '請輸入編號（例如：YT-8K42P）',
    submitBtn: '開啟動作清單',
    staffIntro:
      '供診所物理治療師及運動治療師登入使用，以建立專屬病人編號、上載 PDF 動作清單及複製 WhatsApp 通知訊息發送給客人。',
    staffPassLabel: '治療師管理密碼',
    staffPassPlaceholder: '請輸入診所管理密碼',
    staffLoginBtn: '登入管理介面',
    notFound: '找不到此編號的動作清單，請核對英文字母及數字是否正確（不含空格）。',
    invalidStaffPass: '管理密碼不正確，請重新輸入。',
    forgotHelp: '忘記或遺失編號？WhatsApp 聯絡診所重新獲取',
    forgotMsg: '你好，我忘記了夕一物理治療的個人動作清單編號，希望查詢重新領取。',
    patientGuideTitle: '求診客人｜3 步下載復康動作清單方法',
    patientSteps: [
      {
        num: '01',
        title: '接收專屬編號',
        desc: '完成診症評估後，治療師會透過 WhatsApp 向您發送一組個人專屬編號（格式如 YT-XXXXX）。',
      },
      {
        num: '02',
        title: '輸入編號開啟',
        desc: '於上方欄位輸入該組編號並點擊「開啟動作清單」，系統會即時核對並載入您的專屬檔案。',
      },
      {
        num: '03',
        title: '下載保存 PDF',
        desc: '核對主理治療師及注意事項後，點擊「下載復康動作清單 PDF」即可永久保存於手機或電腦隨時練習。',
      },
    ],
    staffGuideTitle: '治療師團隊｜3 步上載及發送給客人方法',
    staffSteps: [
      {
        num: '01',
        title: '登入並建立編號',
        desc: '以診所管理密碼登入後台，點擊「隨機產生」建立病人專屬編號（或自訂診所內部編號）。',
      },
      {
        num: '02',
        title: '上載 PDF 並發佈',
        desc: '選擇主理治療師、復康階段與注意事項，上載該客人的 .pdf 動作清單檔案（或貼上雲端 PDF 連結）後按「儲存並發佈」。',
      },
      {
        num: '03',
        title: 'WhatsApp 發送給客人',
        desc: '於下方清單點擊「複製 WhatsApp 通知訊息」貼上發送給客人，客人即可以該編號自行下載 PDF。',
      },
    ],
    switchCode: '返回編號查詢',
    therapistLabel: '主理治療師',
    phaseLabel: '目前復康階段',
    updatedLabel: '最後更新',
    downloadUploadedPdf: '下載復康動作清單 PDF',
    previewUploadedPdf: '於新分頁檢視 PDF',
    openExternalPdf: '開啟 / 下載雲端 PDF 檔案',
    pdfReadyTitle: '治療師專屬 PDF 已就緒',
    precautionsTitle: '治療師注意事項',
    staffBadge: '治療師管理後台 · 正式版',
    staffTitle: '上載客戶動作清單 PDF 與管理編號',
    cloudOnline: '雲端跨裝置同步已啟用（Supabase）',
    cloudStandby: '單機瀏覽器模式（設定 Supabase 環境變數即啟用跨裝置同步）',
    formCode: '病人專屬編號',
    randomBtn: '隨機產生',
    formTherapist: '主理治療師',
    formAlias: '客人稱呼／內部備註（選填）',
    formTitle: '動作清單標題',
    formPhase: '復康階段',
    formNotes: '治療師注意事項（選填）',
    formPdfLabel: '上載動作清單 PDF 檔案',
    formPdfHint: '點擊選擇本機 .pdf 檔案（建議 15MB 內）',
    formExternalUrl: '或貼上雲端 PDF 連結（選填，例如 Google Drive 公開檢視連結）',
    saveBtn: '儲存並發佈動作清單',
    savingBtn: '上載並儲存中…',
    savedSuccess: '已成功發佈動作清單並綁定編號',
    copyWaBtn: '複製 WhatsApp 通知',
    copiedBtn: '已複製訊息',
    previewAsPatient: '病人視角預覽',
    deleteBtn: '刪除',
    directoryTitle: '已發佈病人動作清單紀錄',
    emptyDirectory: '尚未有已發佈的病人動作清單。請於上方表單上載第一份 PDF 動作清單並綁定編號。',
    pdfAttached: '已附 PDF',
    cloudLinkBadge: '雲端連結',
    closeLabel: '關閉視窗',
  },
  en: {
    eyebrow: 'YUITSU CLIENT PORTAL · EXERCISE PLAN',
    gateTitle: 'Personal Rehab Exercise Plan PDF Portal',
    tabPatient: 'Patient Download',
    tabStaff: 'Therapist Console',
    patientIntro:
      'Enter the personal patient code issued by your Yuitsu therapist to view precautions and download your home rehabilitation PDF on mobile or desktop.',
    inputLabel: 'Patient Access Code',
    inputPlaceholder: 'Enter your code (e.g. YT-8K42P)',
    submitBtn: 'Open Exercise Plan',
    staffIntro:
      'Clinic therapist login to generate patient codes, upload custom PDF exercise sheets, and copy ready-to-send WhatsApp messages.',
    staffPassLabel: 'Therapist Passcode',
    staffPassPlaceholder: 'Enter clinic management passcode',
    staffLoginBtn: 'Sign In to Console',
    notFound: 'No exercise plan found for this code. Please check all letters and digits (no spaces).',
    invalidStaffPass: 'Incorrect clinic passcode. Please try again.',
    forgotHelp: 'Lost your code? WhatsApp our clinic team',
    forgotMsg: 'Hello, I misplaced my Yuitsu rehab exercise plan code and would like to retrieve it.',
    patientGuideTitle: 'For Patients · How to Download Your PDF (3 Steps)',
    patientSteps: [
      {
        num: '01',
        title: 'Receive Your Code',
        desc: 'After your consultation, your therapist sends your unique access code via WhatsApp (e.g. YT-XXXXX).',
      },
      {
        num: '02',
        title: 'Enter Code Above',
        desc: 'Type your code into the field above and click "Open Exercise Plan" on any phone or computer.',
      },
      {
        num: '03',
        title: 'Download & Save PDF',
        desc: 'Review your rehab stage and precautions, then click "Download Rehab Plan PDF" to save it locally.',
      },
    ],
    staffGuideTitle: 'For Therapists · How to Upload & Share PDFs (3 Steps)',
    staffSteps: [
      {
        num: '01',
        title: 'Sign In & Assign Code',
        desc: 'Log in with the clinic passcode and click "Generate" to create a unique patient code (or type a clinic ID).',
      },
      {
        num: '02',
        title: 'Upload PDF & Publish',
        desc: 'Select the assigned therapist, rehab stage, and precautions, attach the patient .pdf file (or cloud PDF link), and click "Save & Publish".',
      },
      {
        num: '03',
        title: 'Send via WhatsApp',
        desc: 'Click "Copy WhatsApp Message" on the published record and send it to the patient for instant download.',
      },
    ],
    switchCode: 'Back to Code Lookup',
    therapistLabel: 'Assigned Therapist',
    phaseLabel: 'Current Rehab Phase',
    updatedLabel: 'Last Updated',
    downloadUploadedPdf: 'Download Rehab Plan PDF',
    previewUploadedPdf: 'Open PDF in New Tab',
    openExternalPdf: 'Open / Download Cloud PDF',
    pdfReadyTitle: 'Therapist PDF File Ready',
    precautionsTitle: 'Therapist Precautions',
    staffBadge: 'Therapist Console · Production',
    staffTitle: 'Upload Patient PDF & Manage Codes',
    cloudOnline: 'Cloud Cross-Device Sync Active (Supabase)',
    cloudStandby: 'Local Browser Mode (add Supabase env vars for cross-device sync)',
    formCode: 'Patient Access Code',
    randomBtn: 'Generate',
    formTherapist: 'Assigned Therapist',
    formAlias: 'Patient Reference / Initials (optional)',
    formTitle: 'Exercise Plan Title',
    formPhase: 'Rehabilitation Stage',
    formNotes: 'Therapist Notes / Precautions (optional)',
    formPdfLabel: 'Upload Exercise Plan PDF',
    formPdfHint: 'Click to choose a local .pdf file (recommended under 15MB)',
    formExternalUrl: 'Or paste an external PDF URL (optional, e.g. Google Drive link)',
    saveBtn: 'Save & Publish Exercise Plan',
    savingBtn: 'Uploading & Saving…',
    savedSuccess: 'Exercise plan published and bound to code',
    copyWaBtn: 'Copy WhatsApp Msg',
    copiedBtn: 'Copied!',
    previewAsPatient: 'Patient Preview',
    deleteBtn: 'Delete',
    directoryTitle: 'Published Patient Exercise Plans',
    emptyDirectory: 'No patient exercise plans published yet. Upload your first PDF plan above.',
    pdfAttached: 'PDF Attached',
    cloudLinkBadge: 'Cloud Link',
    closeLabel: 'Close portal',
  },
} as const

function formatBytes(bytes?: number): string {
  if (!bytes) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

export function ExercisePortalModal({
  isOpen,
  onClose,
  lang,
}: ExercisePortalModalProps) {
  const c = PORTAL_COPY[lang]
  const cloudEnabled = isCloudStorageConfigured()

  const [view, setView] = useState<PortalView>('gate')
  const [gateTab, setGateTab] = useState<GateTab>('patient')
  const [codeInput, setCodeInput] = useState('')
  const [staffPassInput, setStaffPassInput] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [loadingLookup, setLoadingLookup] = useState(false)
  const [activePlan, setActivePlan] = useState<PatientExercisePlan | null>(null)
  const [allPlans, setAllPlans] = useState<PatientExercisePlan[]>([])
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [downloadBusy, setDownloadBusy] = useState(false)

  // Therapist upload form state
  const [staffCode, setStaffCode] = useState(() => generateRandomPatientCode())
  const [staffTherapist, setStaffTherapist] = useState(THERAPIST_OPTIONS[0])
  const [staffAlias, setStaffAlias] = useState('')
  const [staffTitle, setStaffTitle] = useState('')
  const [staffPhaseIdx, setStaffPhaseIdx] = useState(1)
  const [staffNotes, setStaffNotes] = useState('')
  const [staffExternalUrl, setStaffExternalUrl] = useState('')
  const [selectedPdf, setSelectedPdf] = useState<File | null>(null)
  const [saving, setSaving] = useState(false)
  const [savedBannerCode, setSavedBannerCode] = useState<string | null>(null)
  const [staffError, setStaffError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  const refreshPlans = async () => {
    try {
      const list = await listAllPlans()
      setAllPlans(list)
    } catch {
      setStaffError(
        lang === 'zh'
          ? '無法讀取雲端清單，請檢查 Supabase 連線設定。'
          : 'Unable to load cloud plans. Please verify your Supabase configuration.',
      )
    }
  }

  const enterTherapistConsole = async () => {
    setErrorMsg('')
    setSavedBannerCode(null)
    setStaffError('')
    setStaffPassInput('')
    await refreshPlans()
    setView('therapist')
  }

  const handlePatientSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const normalized = normalizeCode(codeInput)
    setErrorMsg('')
    if (!normalized) {
      setErrorMsg(c.notFound)
      return
    }
    // Convenience: entering staff passcode in the main code box also opens therapist console
    if (normalized === normalizeCode(THERAPIST_PORTAL_PASSCODE)) {
      await enterTherapistConsole()
      return
    }
    setLoadingLookup(true)
    try {
      const found = await findPlanByCode(normalized)
      if (!found) {
        setErrorMsg(c.notFound)
        return
      }
      setActivePlan(found)
      setView('patient')
    } catch {
      setErrorMsg(
        lang === 'zh'
          ? '查詢時發生連線問題，請稍後再試或透過 WhatsApp 聯絡診所。'
          : 'Connection issue while looking up your plan. Please retry or WhatsApp our clinic.',
      )
    } finally {
      setLoadingLookup(false)
    }
  }

  const handleStaffLoginSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (normalizeCode(staffPassInput) !== normalizeCode(THERAPIST_PORTAL_PASSCODE)) {
      setErrorMsg(c.invalidStaffPass)
      return
    }
    await enterTherapistConsole()
  }

  const handleDownloadUploadedPdf = async (openInTab: boolean) => {
    if (!activePlan) return
    setDownloadBusy(true)
    try {
      if (openInTab && activePlan.cloudPdfUrl) {
        window.open(activePlan.cloudPdfUrl, '_blank', 'noopener,noreferrer')
        return
      }
      const blob = await getUploadedPdfBlob(activePlan)
      if (!blob) {
        if (activePlan.cloudPdfUrl || activePlan.externalPdfUrl) {
          window.open(
            activePlan.cloudPdfUrl || activePlan.externalPdfUrl,
            '_blank',
            'noopener,noreferrer',
          )
        }
        return
      }
      const url = URL.createObjectURL(blob)
      if (openInTab) {
        window.open(url, '_blank', 'noopener,noreferrer')
      } else {
        const a = document.createElement('a')
        a.href = url
        a.download =
          activePlan.uploadedPdfName || `Yuitsu-Exercise-Plan-${activePlan.code}.pdf`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      }
      setTimeout(() => URL.revokeObjectURL(url), 15000)
    } finally {
      setDownloadBusy(false)
    }
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null
    setStaffError('')
    if (
      file &&
      file.type &&
      file.type !== 'application/pdf' &&
      !file.name.toLowerCase().endsWith('.pdf')
    ) {
      setStaffError(lang === 'zh' ? '請選擇 .pdf 格式檔案。' : 'Please select a valid .pdf file.')
      return
    }
    setSelectedPdf(file)
    if (file && !staffTitle.trim()) {
      setStaffTitle(file.name.replace(/\.pdf$/i, ''))
    }
  }

  const handleStaffSave = async (e: FormEvent) => {
    e.preventDefault()
    setStaffError('')
    const cleanCode = normalizeCode(staffCode)
    if (!cleanCode) {
      setStaffError(lang === 'zh' ? '請輸入或隨機產生病人編號。' : 'Please enter or generate a patient code.')
      return
    }
    if (cleanCode === normalizeCode(THERAPIST_PORTAL_PASSCODE)) {
      setStaffError(lang === 'zh' ? '病人編號不可與治療師管理密碼相同。' : 'Patient code cannot match the staff passcode.')
      return
    }
    if (!selectedPdf && !staffExternalUrl.trim()) {
      setStaffError(
        lang === 'zh'
          ? '請上載一份 .pdf 檔案，或填寫雲端 PDF 連結。'
          : 'Please attach a .pdf file or provide an external PDF link.',
      )
      return
    }

    setSaving(true)
    try {
      const today = new Date().toISOString().slice(0, 10)
      const preset = PHASE_PRESETS[staffPhaseIdx] ?? PHASE_PRESETS[1]
      const finalTitle =
        staffTitle.trim() ||
        (lang === 'zh' ? '個人化居家復康動作清單' : 'Personalized Home Rehab Exercise Plan')
      const finalNotes =
        staffNotes.trim() ||
        (lang === 'zh'
          ? '請依照 PDF 內指示及組數循序練習；如出現尖銳痛楚或異常不適，請暫停並透過 WhatsApp 聯絡您的物理治療師。'
          : 'Follow the prescribed sets and cues in your PDF plan. Stop and WhatsApp your therapist if you experience sharp pain.')

      await savePlanWithPdf(
        {
          code: cleanCode,
          patientAlias: staffAlias.trim() || cleanCode,
          therapistName: staffTherapist,
          updatedDate: today,
          phaseZh: preset.zh,
          phaseEn: preset.en,
          titleZh: finalTitle,
          titleEn: finalTitle,
          notesZh: finalNotes,
          notesEn: finalNotes,
          externalPdfUrl: staffExternalUrl.trim() || undefined,
        },
        selectedPdf,
      )

      await refreshPlans()
      setSavedBannerCode(cleanCode)
      setStaffCode(generateRandomPatientCode())
      setStaffAlias('')
      setStaffTitle('')
      setStaffNotes('')
      setStaffExternalUrl('')
      setSelectedPdf(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch {
      setStaffError(
        lang === 'zh'
          ? '儲存失敗，請檢查網絡或 Supabase 儲存權限設定。'
          : 'Failed to save plan. Please check your connection or Supabase storage policies.',
      )
    } finally {
      setSaving(false)
    }
  }

  const handleCopyWhatsAppMsg = async (plan: PatientExercisePlan) => {
    const msg =
      lang === 'zh'
        ? `你好！這是夕一脊椎及運動物理治療中心為您準備的個人復康動作清單（${plan.titleZh}）。\n\n下載方法：\n1. 開啟夕一物理治療官方網站並點擊右上角「動作清單」\n2. 輸入您的專屬編號：${plan.code}\n3. 點擊「下載復康動作清單 PDF」即可保存於手機\n\n如有任何練習疑問，隨時 WhatsApp 聯絡我們！`
        : `Hi! Your personalized rehab exercise plan (${plan.titleEn}) from Yuitsu Physiotherapy is ready.\n\nHow to download:\n1. Open our clinic website and click "Exercise Plan"\n2. Enter your access code: ${plan.code}\n3. Click "Download Rehab Plan PDF"\n\nWhatsApp us anytime with questions!`
    try {
      await navigator.clipboard.writeText(msg)
    } catch {
      // Fallback for restricted clipboard contexts
    }
    setCopiedCode(plan.code)
    setTimeout(() => setCopiedCode(null), 2200)
  }

  const handleDeletePlan = async (code: string) => {
    await deleteCustomPlan(code)
    await refreshPlans()
    if (savedBannerCode === code) setSavedBannerCode(null)
  }

  const handleOpenAsPatient = async (code: string) => {
    const found = await findPlanByCode(code)
    if (found) {
      setActivePlan(found)
      setView('patient')
    }
  }

  const resetToGate = () => {
    setErrorMsg('')
    setView('gate')
  }

  const helpWaUrl = buildWhatsAppUrl(CLINIC_WHATSAPP_NUMBER, c.forgotMsg)

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="exercise-portal-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portal-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] bg-black/82 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.3, ease: APPLE_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl rounded-[28px] bg-[#121217] border border-white/[0.12] shadow-[0_36px_100px_rgba(0,0,0,0.9)] overflow-hidden my-auto max-h-[90vh] flex flex-col"
          >
            {/* Top Header Bar */}
            <div className="px-6 sm:px-8 py-5 border-b border-white/[0.08] bg-[#0D0D12] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#FDBB41]/14 border border-[#FDBB41]/30 flex items-center justify-center text-[#FDBB41] shrink-0">
                  {view === 'therapist' ? (
                    <ShieldCheck className="w-4 h-4" />
                  ) : (
                    <FileText className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#FDBB41] truncate">
                    {view === 'therapist' ? c.staffBadge : c.eyebrow}
                  </p>
                  <h2
                    id="portal-modal-heading"
                    className="text-[16px] sm:text-[18px] font-bold text-[#F5F5F7] truncate"
                  >
                    {view === 'gate'
                      ? c.gateTitle
                      : view === 'patient'
                        ? activePlan
                          ? lang === 'zh'
                            ? activePlan.titleZh
                            : activePlan.titleEn
                          : c.gateTitle
                        : c.staffTitle}
                  </h2>
                </div>
              </div>

              <button
                id="portal-modal-close"
                type="button"
                onClick={onClose}
                aria-label={c.closeLabel}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] text-[#F5F5F7] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              {/* VIEW 1: PRODUCTION ACCESS GATE WITH CLEAR ROLE TABS & DOWNLOAD / UPLOAD GUIDES */}
              {view === 'gate' && (
                <div className="space-y-6">
                  {/* Role Switcher */}
                  <div
                    role="tablist"
                    className="grid grid-cols-2 rounded-2xl bg-[#09090D] border border-white/[0.1] p-1"
                  >
                    <button
                      id="portal-tab-patient"
                      type="button"
                      role="tab"
                      aria-selected={gateTab === 'patient'}
                      onClick={() => {
                        setGateTab('patient')
                        setErrorMsg('')
                      }}
                      className={`py-2.5 px-4 rounded-xl text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        gateTab === 'patient'
                          ? 'bg-[#FDBB41] text-[#060608]'
                          : 'text-[#C8C8D0] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {c.tabPatient}
                    </button>
                    <button
                      id="portal-tab-staff"
                      type="button"
                      role="tab"
                      aria-selected={gateTab === 'staff'}
                      onClick={() => {
                        setGateTab('staff')
                        setErrorMsg('')
                      }}
                      className={`py-2.5 px-4 rounded-xl text-[13.5px] font-semibold transition-colors cursor-pointer ${
                        gateTab === 'staff'
                          ? 'bg-[#FDBB41] text-[#060608]'
                          : 'text-[#C8C8D0] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {c.tabStaff}
                    </button>
                  </div>

                  {/* TAB A: PATIENT CODE DOWNLOAD */}
                  {gateTab === 'patient' && (
                    <div className="space-y-6">
                      <p className="text-[14.5px] sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                        {c.patientIntro}
                      </p>

                      <form onSubmit={(e) => void handlePatientSubmit(e)} className="space-y-4">
                        <div>
                          <label
                            htmlFor="portal-code-input"
                            className="block text-[12px] font-mono-tech tracking-[0.12em] uppercase text-[#B8B8C2] mb-2"
                          >
                            {c.inputLabel}
                          </label>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                              <KeyRound className="w-4 h-4 text-[#FDBB41] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="portal-code-input"
                                type="text"
                                autoComplete="off"
                                spellCheck={false}
                                value={codeInput}
                                onChange={(e) => {
                                  setCodeInput(e.target.value.toUpperCase())
                                  setErrorMsg('')
                                }}
                                placeholder={c.inputPlaceholder}
                                className="w-full rounded-2xl bg-[#09090D] border border-white/[0.14] focus:border-[#FDBB41] focus:outline-none pl-11 pr-4 py-3.5 text-[16px] font-mono-tech tracking-[0.12em] text-[#F5F5F7] placeholder:text-[#71717A] transition-colors"
                              />
                            </div>
                            <button
                              id="portal-code-submit"
                              type="submit"
                              disabled={loadingLookup}
                              className="rounded-2xl bg-[#FDBB41] hover:bg-[#FCD277] disabled:opacity-60 text-[#060608] font-bold text-[15px] px-7 py-3.5 transition-colors cursor-pointer shrink-0 shadow-[0_12px_30px_-10px_rgba(253,187,65,0.45)]"
                            >
                              {c.submitBtn}
                            </button>
                          </div>
                        </div>

                        {errorMsg && (
                          <div
                            id="portal-error-banner"
                            className="rounded-xl bg-red-500/10 border border-red-400/30 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-red-200"
                          >
                            <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                            <span>{errorMsg}</span>
                          </div>
                        )}
                      </form>

                      {/* Clear 3-Step Patient Download Guide */}
                      <div className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-5 space-y-4">
                        <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#FDBB41]">
                          {c.patientGuideTitle}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          {c.patientSteps.map((st) => (
                            <div
                              key={st.num}
                              className="rounded-xl bg-[#121217] border border-white/[0.07] p-3.5"
                            >
                              <p className="font-mono-tech text-[11px] font-bold text-[#FDBB41] mb-1">
                                STEP {st.num}
                              </p>
                              <p className="text-[13.5px] font-semibold text-[#F5F5F7] mb-1">
                                {st.title}
                              </p>
                              <p className="text-[12.5px] text-[#C8C8D0] leading-relaxed">
                                {st.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* WhatsApp Recovery Link */}
                      <div className="pt-2 border-t border-white/[0.07] flex items-center justify-between flex-wrap gap-3">
                        <a
                          href={helpWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[13px] font-medium text-[#E4E4E7] hover:text-[#FDBB41] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-[#FDBB41]" />
                          <span>{c.forgotHelp}</span>
                        </a>
                      </div>
                    </div>
                  )}

                  {/* TAB B: THERAPIST CONSOLE LOGIN & 3-STEP UPLOAD GUIDE */}
                  {gateTab === 'staff' && (
                    <div className="space-y-6">
                      <p className="text-[14.5px] sm:text-[15px] text-[#E4E4E7] leading-relaxed">
                        {c.staffIntro}
                      </p>

                      <form onSubmit={(e) => void handleStaffLoginSubmit(e)} className="space-y-4">
                        <div>
                          <label
                            htmlFor="portal-staff-pass-input"
                            className="block text-[12px] font-mono-tech tracking-[0.12em] uppercase text-[#B8B8C2] mb-2"
                          >
                            {c.staffPassLabel}
                          </label>
                          <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                              <Lock className="w-4 h-4 text-[#FDBB41] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="portal-staff-pass-input"
                                type="password"
                                autoComplete="current-password"
                                value={staffPassInput}
                                onChange={(e) => {
                                  setStaffPassInput(e.target.value)
                                  setErrorMsg('')
                                }}
                                placeholder={c.staffPassPlaceholder}
                                className="w-full rounded-2xl bg-[#09090D] border border-white/[0.14] focus:border-[#FDBB41] focus:outline-none pl-11 pr-4 py-3.5 text-[16px] font-mono-tech tracking-[0.08em] text-[#F5F5F7] placeholder:text-[#71717A] transition-colors"
                              />
                            </div>
                            <button
                              id="portal-staff-login-btn"
                              type="submit"
                              className="rounded-2xl bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[15px] px-7 py-3.5 transition-colors cursor-pointer shrink-0 shadow-[0_12px_30px_-10px_rgba(253,187,65,0.45)]"
                            >
                              {c.staffLoginBtn}
                            </button>
                          </div>
                        </div>

                        {errorMsg && (
                          <div
                            id="portal-error-banner"
                            className="rounded-xl bg-red-500/10 border border-red-400/30 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-red-200"
                          >
                            <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                            <span>{errorMsg}</span>
                          </div>
                        )}
                      </form>

                      {/* Clear 3-Step Therapist Upload & Distribution Guide */}
                      <div className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-5 space-y-4">
                        <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#FDBB41]">
                          {c.staffGuideTitle}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                          {c.staffSteps.map((st) => (
                            <div
                              key={st.num}
                              className="rounded-xl bg-[#121217] border border-white/[0.07] p-3.5"
                            >
                              <p className="font-mono-tech text-[11px] font-bold text-[#FDBB41] mb-1">
                                STEP {st.num}
                              </p>
                              <p className="text-[13.5px] font-semibold text-[#F5F5F7] mb-1">
                                {st.title}
                              </p>
                              <p className="text-[12.5px] text-[#C8C8D0] leading-relaxed">
                                {st.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* VIEW 2: PATIENT EXERCISE PLAN DOWNLOAD VIEW */}
              {view === 'patient' && activePlan && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      id="portal-switch-code"
                      type="button"
                      onClick={resetToGate}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C8C8D0] hover:text-[#FDBB41] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{c.switchCode}</span>
                    </button>

                    <span className="inline-flex items-center gap-2 rounded-full bg-[#FDBB41]/14 border border-[#FDBB41]/35 px-3.5 py-1 font-mono-tech text-[12.5px] font-bold text-[#FDBB41]">
                      <span>{activePlan.code}</span>
                      {activePlan.patientAlias && activePlan.patientAlias !== activePlan.code && (
                        <>
                          <span className="text-[#FDBB41]/40">·</span>
                          <span className="font-sans font-medium text-[#F5F5F7]">
                            {activePlan.patientAlias}
                          </span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Plan Metadata Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-4">
                    <div>
                      <p className="text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#B8B8C2]">
                        {c.therapistLabel}
                      </p>
                      <p className="mt-1 text-[14px] font-semibold text-[#F5F5F7]">
                        {activePlan.therapistName}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#B8B8C2]">
                        {c.phaseLabel}
                      </p>
                      <p className="mt-1 text-[14px] font-semibold text-[#FDBB41]">
                        {lang === 'zh' ? activePlan.phaseZh : activePlan.phaseEn}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#B8B8C2]">
                        {c.updatedLabel}
                      </p>
                      <p className="mt-1 text-[14px] font-mono-tech text-[#F5F5F7]">
                        {activePlan.updatedDate}
                      </p>
                    </div>
                  </div>

                  {/* Primary PDF Download Banner */}
                  <div className="rounded-2xl bg-gradient-to-br from-[#191922] to-[#111116] border border-[#FDBB41]/30 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#FDBB41]/15 border border-[#FDBB41]/30 flex items-center justify-center text-[#FDBB41] shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[15px] font-bold text-[#F5F5F7] truncate">
                          {activePlan.uploadedPdfName ||
                            (lang === 'zh' ? activePlan.titleZh : activePlan.titleEn)}
                        </p>
                        <p className="text-[12.5px] text-[#C8C8D0] mt-0.5">
                          {activePlan.hasUploadedPdfBlob
                            ? `${c.pdfReadyTitle}${activePlan.uploadedPdfSize ? ` · ${formatBytes(activePlan.uploadedPdfSize)}` : ''}`
                            : 'PDF · Cloud Link'}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {activePlan.hasUploadedPdfBlob ? (
                        <>
                          <button
                            id="portal-download-pdf-btn"
                            type="button"
                            disabled={downloadBusy}
                            onClick={() => void handleDownloadUploadedPdf(false)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[13.5px] px-5 py-2.5 transition-colors cursor-pointer"
                          >
                            <Download className="w-4 h-4" />
                            <span>{c.downloadUploadedPdf}</span>
                          </button>
                          <button
                            type="button"
                            disabled={downloadBusy}
                            onClick={() => void handleDownloadUploadedPdf(true)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-[#F5F5F7] font-medium text-[13px] px-4 py-2.5 transition-colors cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>{c.previewUploadedPdf}</span>
                          </button>
                        </>
                      ) : activePlan.externalPdfUrl ? (
                        <a
                          id="portal-download-pdf-btn"
                          href={activePlan.externalPdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#FDBB41] hover:bg-[#FCD277] text-[#060608] font-bold text-[13.5px] px-5 py-2.5 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>{c.openExternalPdf}</span>
                        </a>
                      ) : null}
                    </div>
                  </div>

                  {/* Precautions Box */}
                  <div className="rounded-2xl bg-[#FDBB41]/[0.07] border border-[#FDBB41]/25 p-4 sm:p-5">
                    <p className="text-[12px] font-mono-tech uppercase tracking-[0.12em] text-[#FDBB41] mb-1.5">
                      {c.precautionsTitle}
                    </p>
                    <p className="text-[14px] text-[#F4F4F6] leading-relaxed">
                      {lang === 'zh' ? activePlan.notesZh : activePlan.notesEn}
                    </p>
                  </div>
                </div>
              )}

              {/* VIEW 3: THERAPIST UPLOAD & MANAGEMENT CONSOLE */}
              {view === 'therapist' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      id="staff-back-to-gate"
                      type="button"
                      onClick={resetToGate}
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#C8C8D0] hover:text-[#FDBB41] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>{c.switchCode}</span>
                    </button>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-medium border ${
                        cloudEnabled
                          ? 'bg-emerald-500/12 border-emerald-400/35 text-emerald-300'
                          : 'bg-white/[0.05] border-white/[0.12] text-[#C8C8D0]'
                      }`}
                    >
                      {cloudEnabled ? (
                        <Cloud className="w-3.5 h-3.5" />
                      ) : (
                        <HardDrive className="w-3.5 h-3.5 text-[#FDBB41]" />
                      )}
                      <span>{cloudEnabled ? c.cloudOnline : c.cloudStandby}</span>
                    </span>
                  </div>

                  {savedBannerCode && (
                    <div
                      id="staff-saved-banner"
                      className="rounded-2xl bg-emerald-500/12 border border-emerald-400/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5 text-[14px] text-emerald-200 font-medium">
                        <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                        <span>
                          {c.savedSuccess}：
                          <strong className="font-mono-tech text-[#FDBB41]">{savedBannerCode}</strong>
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleOpenAsPatient(savedBannerCode)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#FDBB41] text-[#060608] text-[12.5px] font-bold px-3.5 py-1.5 cursor-pointer self-start sm:self-auto"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{c.previewAsPatient}</span>
                      </button>
                    </div>
                  )}

                  {/* Upload New Plan Form */}
                  <form
                    onSubmit={(e) => void handleStaffSave(e)}
                    className="rounded-2xl bg-[#0B0B0F] border border-white/[0.1] p-5 sm:p-6 space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="staff-code-input"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formCode}
                        </label>
                        <div className="flex gap-2">
                          <input
                            id="staff-code-input"
                            type="text"
                            value={staffCode}
                            onChange={(e) => setStaffCode(e.target.value.toUpperCase())}
                            className="flex-1 min-w-0 rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] font-mono-tech text-[#F5F5F7]"
                          />
                          <button
                            id="staff-random-code-btn"
                            type="button"
                            onClick={() => setStaffCode(generateRandomPatientCode())}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.12] px-3 py-2.5 text-[12.5px] font-medium text-[#F5F5F7] cursor-pointer shrink-0"
                          >
                            <Shuffle className="w-3.5 h-3.5 text-[#FDBB41]" />
                            <span>{c.randomBtn}</span>
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="staff-therapist-select"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formTherapist}
                        </label>
                        <select
                          id="staff-therapist-select"
                          value={staffTherapist}
                          onChange={(e) => setStaffTherapist(e.target.value)}
                          className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#F5F5F7]"
                        >
                          {THERAPIST_OPTIONS.map((name) => (
                            <option key={name} value={name} className="bg-[#121217]">
                              {name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="staff-title-input"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formTitle}
                        </label>
                        <input
                          id="staff-title-input"
                          type="text"
                          value={staffTitle}
                          onChange={(e) => setStaffTitle(e.target.value)}
                          placeholder={
                            lang === 'zh'
                              ? '例如：右肩袖復康動作清單'
                              : 'e.g. Rotator Cuff Rehab Plan'
                          }
                          className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#F5F5F7] placeholder:text-[#71717A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="staff-phase-select"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formPhase}
                        </label>
                        <select
                          id="staff-phase-select"
                          value={staffPhaseIdx}
                          onChange={(e) => setStaffPhaseIdx(Number(e.target.value))}
                          className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#F5F5F7]"
                        >
                          {PHASE_PRESETS.map((p, idx) => (
                            <option key={p.en} value={idx} className="bg-[#121217]">
                              {lang === 'zh' ? p.zh : p.en}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="staff-alias-input"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formAlias}
                        </label>
                        <input
                          id="staff-alias-input"
                          type="text"
                          value={staffAlias}
                          onChange={(e) => setStaffAlias(e.target.value)}
                          placeholder="e.g. Mr. Chan / C.W."
                          className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#F5F5F7] placeholder:text-[#71717A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="staff-notes-input"
                          className="block text-[12px] text-[#C8C8D0] mb-1.5"
                        >
                          {c.formNotes}
                        </label>
                        <input
                          id="staff-notes-input"
                          type="text"
                          value={staffNotes}
                          onChange={(e) => setStaffNotes(e.target.value)}
                          placeholder={
                            lang === 'zh'
                              ? '例如：痛楚不超過 3/10，每日 1 次'
                              : 'e.g. Keep pain ≤ 3/10, 1x daily'
                          }
                          className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[14px] text-[#F5F5F7] placeholder:text-[#71717A]"
                        />
                      </div>
                    </div>

                    {/* PDF File Dropzone */}
                    <div>
                      <label className="block text-[12px] text-[#C8C8D0] mb-1.5">
                        {c.formPdfLabel}
                      </label>
                      <label
                        htmlFor="staff-pdf-upload"
                        className={`flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-dashed px-4 py-4 cursor-pointer transition-colors ${
                          selectedPdf
                            ? 'bg-[#FDBB41]/10 border-[#FDBB41]/60'
                            : 'bg-[#121217] border-white/[0.18] hover:border-[#FDBB41]/50'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Upload className="w-5 h-5 text-[#FDBB41] shrink-0" />
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-semibold text-[#F5F5F7] truncate">
                              {selectedPdf ? selectedPdf.name : c.formPdfHint}
                            </p>
                            {selectedPdf && (
                              <p className="text-[12px] text-[#FDBB41]">
                                PDF · {formatBytes(selectedPdf.size)}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[12px] font-medium text-[#F5F5F7] shrink-0">
                          {selectedPdf
                            ? lang === 'zh'
                              ? '更換檔案'
                              : 'Replace'
                            : lang === 'zh'
                              ? '選擇 PDF'
                              : 'Browse PDF'}
                        </span>
                        <input
                          ref={fileInputRef}
                          id="staff-pdf-upload"
                          type="file"
                          accept="application/pdf,.pdf"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                      </label>
                    </div>

                    {/* External URL Optional */}
                    <div>
                      <label
                        htmlFor="staff-url-input"
                        className="block text-[12px] text-[#C8C8D0] mb-1.5"
                      >
                        {c.formExternalUrl}
                      </label>
                      <input
                        id="staff-url-input"
                        type="url"
                        value={staffExternalUrl}
                        onChange={(e) => setStaffExternalUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full rounded-xl bg-[#121217] border border-white/[0.12] focus:border-[#FDBB41] focus:outline-none px-3.5 py-2.5 text-[13.5px] text-[#F5F5F7] placeholder:text-[#71717A]"
                      />
                    </div>

                    {staffError && (
                      <div className="rounded-xl bg-red-500/10 border border-red-400/30 px-4 py-2.5 text-[13px] text-red-200 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{staffError}</span>
                      </div>
                    )}

                    <button
                      id="staff-save-plan-btn"
                      type="submit"
                      disabled={saving}
                      className="w-full rounded-full bg-[#FDBB41] hover:bg-[#FCD277] disabled:opacity-60 text-[#060608] font-bold text-[14.5px] py-3 transition-colors cursor-pointer"
                    >
                      {saving ? c.savingBtn : c.saveBtn}
                    </button>
                  </form>

                  {/* Published Codes Directory */}
                  <div className="space-y-3">
                    <p className="text-[12px] font-mono-tech uppercase tracking-[0.14em] text-[#B8B8C2]">
                      {c.directoryTitle} ({allPlans.length})
                    </p>
                    {allPlans.length === 0 ? (
                      <div className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-6 text-center text-[13.5px] text-[#C8C8D0]">
                        {c.emptyDirectory}
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        {allPlans.map((plan) => (
                          <div
                            key={plan.code}
                            className="rounded-2xl bg-[#0B0B0F] border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono-tech text-[13px] font-bold text-[#FDBB41]">
                                  {plan.code}
                                </span>
                                {plan.hasUploadedPdfBlob ? (
                                  <span className="rounded-full bg-[#FDBB41]/14 text-[#FDBB41] px-2.5 py-0.5 text-[11px] font-medium">
                                    {c.pdfAttached}
                                  </span>
                                ) : (
                                  <span className="rounded-full bg-white/[0.08] text-[#E4E4E7] px-2.5 py-0.5 text-[11px] font-medium">
                                    {c.cloudLinkBadge}
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[14px] font-semibold text-[#F5F5F7] truncate">
                                {lang === 'zh' ? plan.titleZh : plan.titleEn}
                              </p>
                              <p className="text-[12px] text-[#B8B8C2]">
                                {plan.therapistName} · {plan.updatedDate}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => void handleOpenAsPatient(plan.code)}
                                className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] hover:bg-white/[0.14] px-3 py-1.5 text-[12px] font-medium text-[#F5F5F7] cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5 text-[#FDBB41]" />
                                <span>{c.previewAsPatient}</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleCopyWhatsAppMsg(plan)}
                                className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] hover:bg-white/[0.14] px-3 py-1.5 text-[12px] font-medium text-[#F5F5F7] cursor-pointer"
                              >
                                {copiedCode === plan.code ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                                    <span className="text-emerald-300">{c.copiedBtn}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5 text-[#C8C8D0]" />
                                    <span>{c.copyWaBtn}</span>
                                  </>
                                )}
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleDeletePlan(plan.code)}
                                aria-label={c.deleteBtn}
                                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-300 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
