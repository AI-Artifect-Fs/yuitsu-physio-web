import { IMAGES } from '../assets'

export type Lang = 'zh' | 'en'

export const CLINIC_WHATSAPP_NUMBER = '85294549211'
export const CLINIC_WHATSAPP_DISPLAY = '+852 9454 9211'
export const CLINIC_INSTAGRAM_URL = 'https://www.instagram.com/yuitsu_physio/'
// Replace with the exact Facebook page URL if desired
export const CLINIC_FACEBOOK_URL =
  'https://www.facebook.com/search/pages/?q=%E5%A4%95%E4%B8%80%E7%89%A9%E7%90%86%E6%B2%BB%E7%99%82%20YUITSU%20PHYSIO'
export const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Yes+%26+Right+House+1-3+Mody+Road+Tsim+Sha+Tsui+Hong+Kong'

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`
}

export interface TherapistItem {
  id: string
  nameZh: string
  nameEn: string
  role: Record<Lang, string>
  image: string
  imagePosition: string
  credentials: string[]
  teamRoles: Record<Lang, string[]>
  phoneDigits: string
  phoneDisplay: string
  instagramHandle?: string
  instagramUrl?: string
  whatsappGreeting: Record<Lang, string>
}

export const THERAPISTS: TherapistItem[] = [
  {
    id: 'dennis',
    nameZh: '盧浩鏘',
    nameEn: 'Dennis Lo',
    role: {
      zh: '註冊物理治療師（香港）',
      en: 'Registered Physiotherapist (HK)',
    },
    image: IMAGES.therapistDennis,
    imagePosition: 'object-center',
    credentials: [
      'BSc (Hons) Physiotherapy (HKPU)',
      'MSc MMR (CUHK)',
      'PgD SMHS (CUHK)',
      'Diploma in Acupuncture for Physiotherapist',
    ],
    teamRoles: {
      zh: ['香港足球代表隊隨隊物理治療師', '香港柔道代表隊物理治療師'],
      en: [
        'Team Physiotherapist, Hong Kong Representative Football Team',
        'Team Physiotherapist, Hong Kong Judo Team',
      ],
    },
    phoneDigits: '85255112359',
    phoneDisplay: '+852 5511 2359',
    whatsappGreeting: {
      zh: '你好 Dennis，我想查詢及預約夕一物理治療評估。',
      en: 'Hi Dennis, I would like to inquire about booking a physiotherapy assessment at Yuitsu.',
    },
  },
  {
    id: 'noel',
    nameZh: '林雋欣',
    nameEn: 'Noel Lam',
    role: {
      zh: '註冊物理治療師（香港、英國）',
      en: 'Registered Physiotherapist (HK, UK)',
    },
    image: IMAGES.therapistNoel,
    imagePosition: 'object-center',
    credentials: [
      'BSc (Hons) Physiotherapy (UOB, UK)',
      'Diploma in Modern Acupuncture',
    ],
    teamRoles: {
      zh: [
        '英國布拉夫大學欖球隊隨隊物理治療師',
        '英國全國聯賽哈利法克斯鎮足球會隨隊醫療',
      ],
      en: [
        'Team Physiotherapist, University of Bradford Rugby Club (UK)',
        'Pitchside Medical Team, FC Halifax Town (English National League)',
      ],
    },
    phoneDigits: '85294549211',
    phoneDisplay: '+852 9454 9211',
    instagramHandle: '@NOEL.PHYSIO',
    instagramUrl: 'https://www.instagram.com/noel.physio/',
    whatsappGreeting: {
      zh: '你好，我想預約林雋欣治療師（Noel Lam）進行物理治療評估。',
      en: 'Hi, I would like to book an assessment with Physiotherapist Noel Lam at Yuitsu.',
    },
  },
  {
    id: 'frank',
    nameZh: '蘇冠鏵',
    nameEn: 'Frank So',
    role: {
      zh: '註冊運動治療師（香港、英國）',
      en: 'Registered Sports Therapist (HK, UK)',
    },
    image: IMAGES.therapistFrank,
    imagePosition: 'object-center',
    credentials: [
      'BSocSc (Hons) SRM (Specialisation in Sports Therapy)',
      'STAoHK-Registered Sports Therapist (HK, UK)',
    ],
    teamRoles: {
      zh: ['香港足球會青少年欖球隊隨隊醫療'],
      en: ['Medical Support, Hong Kong Football Club Youth Rugby'],
    },
    phoneDigits: '85294549211',
    phoneDisplay: '+852 9454 9211',
    instagramHandle: '@TRAIN.W.FEISO',
    instagramUrl: 'https://www.instagram.com/train.w.feiso/',
    whatsappGreeting: {
      zh: '你好，我想預約蘇冠鏵運動治療師（Frank So）進行運動治療／復康評估。',
      en: 'Hi, I would like to book a sports therapy & rehab session with Frank So at Yuitsu.',
    },
  },
]

export const FIELD_GALLERY = [
  {
    id: 'pitch-care',
    image: IMAGES.fieldPitchCare,
    caption: {
      zh: '香港足球代表隊｜賽場即時醫療評估',
      en: 'Hong Kong Football Team · On-Pitch Clinical Care',
    },
  },
  {
    id: 'stadium',
    image: IMAGES.fieldStadiumLineup,
    caption: {
      zh: '國際賽隨隊醫療保障',
      en: 'International Matchday Medical Coverage',
    },
  },
  {
    id: 'judo',
    image: IMAGES.fieldJudo,
    caption: {
      zh: '亞洲柔道公開賽｜港隊隨隊物理治療',
      en: 'Asian Judo Open · National Team Physio Support',
    },
  },
  {
    id: 'locker',
    image: IMAGES.fieldLockerRoom,
    caption: {
      zh: '更衣室賽後恢復與醫療團隊協作',
      en: 'Post-Match Recovery & Squad Collaboration',
    },
  },
  {
    id: 'sideline',
    image: IMAGES.fieldSideline,
    caption: {
      zh: '臨場應變與運動創傷管理',
      en: 'Sideline Sports Injury Management',
    },
  },
]

export const COPY = {
  zh: {
    brandName: '夕一物理治療',
    brandFull: '夕一脊椎及運動物理治療中心',
    brandEn: 'Yuitsu Spine & Sports Physiotherapy Centre',
    nav: [
      { id: 'philosophy', label: '治療理念' },
      { id: 'ultrasound', label: '超聲波技術' },
      { id: 'sports-rehab', label: '運動復康' },
      { id: 'team', label: '醫療團隊' },
      { id: 'events', label: '訪問與花絮' },
      { id: 'insurance-faq', label: '保險與 FAQ' },
      { id: 'booking', label: '尖沙咀夜診' },
    ],
    navPortal: '動作清單',
    navCta: 'WhatsApp 預約',
    hero: {
      eyebrow: '尖沙咀麼地道 1-3 號 · K11 旁 · 中午 12:00 – 晚上 9:00｜星期六 10:00 – 15:00',
      headlineLine1: '治標，更要治本。',
      headlineLine2: '從根源重建無痛活動。',
      quote: '「我哋診所治療嘅理念，唔係腳痛醫腳，而係治標又治本。」',
      subcopy:
        '結合港隊級別臨床經驗、實時肌肉骨骼超聲波評估與目標導向運動復康，徹底剖析痛症源頭，減少無效覆診與復發循環。',
      primaryCta: 'WhatsApp 預約評估',
      secondaryCta: '探索兩階段治療理念',
      defaultWaMsg: '你好，我想預約夕一脊椎及運動物理治療中心的物理治療評估，請問有哪些可預約時段？',
      facts: [
        { label: '核心據點', value: '尖沙咀德拓大廈 6 樓全層' },
        { label: '開放時段', value: '敬請預約｜12:00 – 21:00（六 10:00 – 15:00）' },
        { label: '專業資歷', value: '港隊隨隊物理及運動治療團隊' },
      ],
    },
    philosophy: {
      chapter: '01 / 治療理念',
      heading: '止痛，只是第一步。',
      stages: [
        {
          index: '01',
          eyebrow: '臨床反思',
          title: '止痛 ≠ 解決痛症源頭',
          body: '單靠短暫止痛往往令痛症反覆發作。我們在每次療程均先找出真正致痛的生物力學與神經肌肉失衡，助您縮短康復週期、減少不必要開支，並更有效運用醫療保險保障。',
          highlights: [
            '精準找出致痛根源，告別「腳痛醫腳」',
            '減少重覆覆診次數與長期復發風險',
            '以實證評估制訂清晰復康路線圖',
          ],
          image: IMAGES.clinicReception,
          imageCaption: '尖沙咀夕一診所｜沉靜專注的臨床評估空間',
        },
        {
          index: '02',
          eyebrow: '第一階段 · 治標',
          title: '精準止痛與深層放鬆',
          body: '先迅速紓緩急性疼痛、關節受限與筋膜沾黏，為身體騰出安全無痛的活動空間，讓後續主動復康能發揮最大效益。',
          highlights: [
            'Manual Therapy 專業關節及軟組織手法治療',
            '筋膜釋放與動態拔罐（Dynamic Cupping）',
            '實證針灸及物理儀器治療輔助消炎鎮痛',
          ],
          image: IMAGES.manualTherapy,
          imageCaption: '一對一針對性手法治療與筋膜釋放',
        },
        {
          index: '03',
          eyebrow: '第二階段 · 治本',
          title: '目標導向運動復康',
          body: '痛楚減退後，按您的生活、工作或運動目標設計個人化復康訓練，重建高效率的神經肌肉連結，並轉化為易於持之以恆的日常習慣。',
          highlights: [
            '按個人生活及競技目標度身調整復康進度',
            '重建核心穩定與高效率神經肌肉發力模式',
            '日常化居家運動教學，真正根治不再翻發',
          ],
          image: IMAGES.rehabGym,
          imageCaption: '診所專屬運動復康區｜結合治療與功能訓練',
        },
      ],
    },
    ultrasound: {
      chapter: '02 / 肌肉骨骼超聲波技術',
      heading: '看得見的痛症根源，\n精準至毫米。',
      subheading:
        '毋須憑空猜測。我們於診所配備實時肌肉骨骼超聲波（MSK Ultrasound），在靜態及動態發力下直接觀察肌腱、韌帶與關節積液狀況，讓診斷與治療有據可依。',
      compareTitle: '實時臨床影像對比：網球肘 vs 正常手肘',
      compareHint: '上下拖動暖黃掃描線，直觀對比上方「網球肘積液」與下方「正常手肘組織」',
      leftLabel: '網球肘（異常積液）',
      rightLabel: '正常左肘組織',
      leftCaption: '共同伸肌腱增厚及可見低迴聲積液（黃框標示），清楚顯示發炎位置。',
      rightCaption: '正常手肘外上髁及伸肌腱纖維排列緻密完整，無積液徵象。',
      livePhotoLabel: '診所即場動態超聲波掃描',
      livePhotoDesc: '邊動邊照，即時向患者解說受損組織與康復進度',
      features: [
        {
          num: '01',
          title: '實時動態評估',
          desc: '即場觀察關節與肌腱在真實發力及伸展時的滑動狀態，捕捉靜態檢查難以發現的微細損傷。',
        },
        {
          num: '02',
          title: '可視化患者教育',
          desc: '將影像直接呈現於您眼前，清楚了解致痛結構與康復前後變化，治療目標一目了然。',
        },
        {
          num: '03',
          title: '精準治療引導',
          desc: '輔助針灸、深層手法治療及負重復康設計，鎖定真正病灶深度與角度，提升療效與安全度。',
        },
        {
          num: '04',
          title: '客觀追蹤復原',
          desc: '無輻射、可反覆追蹤肌腱修復與消腫進展，科學化判斷重返運動場或高強度工作的最佳時機。',
        },
      ],
    },
    sportsRehab: {
      chapter: '03 / 運動 × 物理治療',
      heading: '跨界整合，\n不只為運動員而設。',
      subheading:
        '診所設有獨立運動復康區，由註冊物理治療師與註冊運動治療師緊密協作——無論您是追求表現的運動員、受慢性痛症困擾的上班族，或是希望維持活動能力的長者，都能獲得量身打造的訓練方案。',
      audienceTags: ['專業及業餘運動員', '長期腰頸及辦公室慢性痛症', '長者肌力與平衡機能復康', '術後功能重建'],
      cards: [
        {
          tag: '復康運動空間',
          title: '一對一專屬運動復康區',
          desc: '跳出傳統只躺治療床的模式，治療後即時在診所內進行漸進式阻力與動作控制訓練，確保發力模式正確落地。',
          image: IMAGES.rehabGym,
        },
        {
          tag: '肌筋膜減壓技術',
          title: '動態拔罐 Dynamic Cupping',
          desc: '結合負壓筋膜減壓與主動關節活動，快速釋放深層沾黏、促進局部微循環，顯著提升關節活動幅度。',
          image: IMAGES.dynamicCupping,
        },
        {
          tag: '全齡功能訓練',
          title: '動態穩定訓練 Dynamic Stability',
          desc: '由深蹲、步態以至專項爆發力，循序重建關節在負重及動態轉換下的穩定控制，保護脊椎與下肢免受重覆勞損。',
          image: IMAGES.stabilityTraining,
        },
      ],
    },
    team: {
      chapter: '04 / 臨床醫療團隊',
      heading: '港隊信賴，\n場邊與臨床實力。',
      subheading:
        '將服務香港足球代表隊、香港柔道代表隊及英國職業球會的嚴謹標準，帶進尖沙咀日常診症室。',
      credentialsLabel: '專業資歷',
      fieldLabel: '代表隊及球會經歷',
      directWa: 'WhatsApp 聯絡',
      heritageEyebrow: 'FIELD ARCHIVE · 港隊隨隊紀實',
      heritageTitle: '從國際賽場到您的每一次復康',
      heritageSub: '真實隨隊醫療紀實｜香港足球代表隊・亞洲柔道公開賽・賽場急救與更衣室恢復',
    },
    insuranceFaq: {
      chapter: '06 / 保險保障與常見問題',
      heading: '清晰透明，\n讓每一次治療都物有所值。',
      subheading:
        '我們深信高質素的根治治療，能為您節省長遠時間與開支，並讓醫療保險保障發揮真正價值。',
      patientValue: {
        label: '致求診客人',
        pillars: [
          {
            title: '減少無效覆診，善用您的醫療保障',
            points: [
              '透過精準評估與兩階段根治療程，避免陷入無限次「只止痛、不斷翻發」的循環。',
              '提供合資格註冊物理治療師正式收據，方便按個人保單條款申請醫療保險索償。',
              '每次治療前清楚解釋方案與所需安排，絕不硬銷無謂療程套票。',
            ],
          },
          {
            title: '以臨床實效建立長遠信任',
            points: [
              '結合實時肌肉骨骼超聲波影像紀錄與清晰復康進度評估，讓您親眼看見組織修復與實質改善。',
              '專責跟進運動創傷、脊椎痛症及術後復康個案，助您安全縮短重返工作、運動與日常生活的週期。',
              '由香港註冊物理治療師與運動治療師緊密跟進，每個階段目標清晰明確，讓您對康復之路更有信心。',
            ],
          },
        ],
      },
      faqTitle: '求診前常見問題',
      faqs: [
        {
          q: '預約物理治療需要醫生轉介信嗎？',
          a: '根據香港現行物理治療師註冊條例，接受物理治療一般需要註冊西醫簽發的有效轉介信（如屬運動治療評估或復康訓練則可先查詢安排）。如您尚未持有轉介信，歡迎先透過 WhatsApp 聯絡我們，我們可為您詳細講解準備步驟及相應流程。',
        },
        {
          q: '治療費用可以申請個人或公司醫療保險索償嗎？',
          a: '可以。本診所由香港註冊物理治療師主理，完成療程後將提供列明註冊編號及治療日期的正式收據，供您向保險公司提交索償（實際保障範圍及是否需配合醫生轉介信，視乎您的保單條款而定）。',
        },
        {
          q: '診所的收費方式是怎樣的？',
          a: '由於每位客人的痛症成因、評估項目（例如是否需要配合肌肉骨骼超聲波檢查）及治療階段各有不同，我們不設單一硬性套票價目。您可隨時透過 WhatsApp 簡述情況，我們會於預約前清晰說明相關收費標準。',
        },
        {
          q: '首次評估及治療的流程是怎樣的？',
          a: '首次到診會先進行詳細病史了解、生物力學及功能測試（按需要配合實時超聲波檢查），找出致痛根源後隨即進行針對性第一階段止痛放鬆治療，並按您的目標講解後續第二階段復康運動計劃。',
        },
        {
          q: '診所營業時間及放工夜診如何安排？',
          a: '本診所採用全預約制（敬請預約），開放時段為中午 12:00 – 晚上 9:00，星期六為早上 10:00 – 15:00，方便於尖沙咀或各區上班的客戶放工後或週末輕鬆前來治療，無須請假趕診。',
        },
      ],
    },
    booking: {
      chapter: '07 / 尖沙咀據點與預約',
      heading: '放工後，\n開始解決困擾已久的痛症。',
      subheading:
        '位於尖沙咀核心地段 K11 Art Mall 旁，全預約制開放至晚上 9:00（星期六 10:00 – 15:00）。隨時透過 WhatsApp 預約評估或查詢詳情。',
      badgeHours: '12:00 – 21:00｜六 10:00 – 15:00',
      addressLabel: '診所地址',
      addressLine1: '九龍尖沙咀麼地道 1-3 號 德拓大廈 6 樓全層',
      addressLine2: 'K11 Art Mall 旁｜港鐵尖沙咀站 D2 出口步行約 2 分鐘',
      hoursLabel: '開放時段',
      hoursPrimary: '敬請預約｜中午 12:00 – 晚上 9:00',
      hoursSaturday: '星期六：早上 10:00 – 15:00',
      mapsCta: '在 Google 地圖開啟路線',
      socialLabel: '追蹤診所最新復康知識',
      directCard: {
        eyebrow: 'WHATSAPP 預約及查詢',
        title: '一鍵聯繫診所團隊',
        subtitle:
          '隨時透過 WhatsApp 預約首次評估或查詢收費與轉介信，亦歡迎追蹤我們的官方社交平台獲取專業復康資訊。',
        hotlineLabel: '診所統一預約熱線 / WhatsApp',
        bookCta: 'WhatsApp 立即預約評估',
        bookMsg:
          '你好！我想預約夕一脊椎及運動物理治療中心的物理治療評估，請問最近有哪些可預約時段？',
        inquireMsg:
          '你好！我想查詢夕一脊椎及運動物理治療中心的收費標準及醫生轉介信安排。',
        qrTitle: '掃描追蹤官方 Instagram',
        qrDesc: '直擊診所復康教學、超聲波個案與港隊隨隊日常',
        tiles: {
          whatsapp: {
            name: 'WhatsApp 查詢',
            handle: '+852 9454 9211',
            caption: '收費・轉介信・評估查詢',
          },
          phone: {
            name: '致電診所',
            handle: '+852 9454 9211',
            caption: '預約熱線一鍵直撥',
          },
          instagram: {
            name: 'Instagram',
            handle: '@YUITSU_PHYSIO',
            caption: '復康教學・診所動態',
          },
          facebook: {
            name: 'Facebook',
            handle: '夕一物理治療',
            caption: 'YUITSU PHYSIO 專頁',
          },
        },
      },
    },
    footer: {
      portalLink: '客戶動作清單 PDF',
      copyright: '© 2026 夕一脊椎及運動物理治療中心 Yuitsu Spine and Sports Physiotherapy Centre. All rights reserved.',
      backToTop: '返回頂部',
    },
  },
  en: {
    brandName: 'YUITSU PHYSIO',
    brandFull: 'Yuitsu Spine & Sports Physiotherapy Centre',
    brandEn: '夕一脊椎及運動物理治療中心',
    nav: [
      { id: 'philosophy', label: 'Philosophy' },
      { id: 'ultrasound', label: 'Ultrasound' },
      { id: 'sports-rehab', label: 'Sports Rehab' },
      { id: 'team', label: 'Our Team' },
      { id: 'events', label: 'Events' },
      { id: 'insurance-faq', label: 'Insurance & FAQ' },
      { id: 'booking', label: 'TST Clinic' },
    ],
    navPortal: 'Exercise Plan',
    navCta: 'Book via WhatsApp',
    hero: {
      eyebrow: '1-3 Mody Rd, Tsim Sha Tsui · Next to K11 · 12:00 PM – 9:00 PM · Sat 10:00 AM – 3:00 PM',
      headlineLine1: 'Beyond Relief.',
      headlineLine2: 'Built to Last.',
      quote: '“We don’t just chase where it hurts—we treat the symptom and resolve the root cause.”',
      subcopy:
        'Combining Hong Kong National Team clinical standards, real-time MSK ultrasound diagnostics, and goal-oriented rehabilitation to end recurring pain cycles.',
      primaryCta: 'Book Assessment on WhatsApp',
      secondaryCta: 'Explore Our Two-Stage Method',
      defaultWaMsg:
        'Hello, I would like to book a physiotherapy assessment at Yuitsu Spine & Sports Physiotherapy Centre. Could you share available times?',
      facts: [
        { label: 'Prime Location', value: '6/F, Yes & Right House, TST' },
        { label: 'Clinic Hours', value: 'By Appointment · 12–9 PM (Sat 10 AM – 3 PM)' },
        { label: 'Clinical Pedigree', value: 'HK National Team Physio Specialists' },
      ],
    },
    philosophy: {
      chapter: '01 / Clinical Philosophy',
      heading: 'Pain relief is only the beginning.',
      stages: [
        {
          index: '01',
          eyebrow: 'Clinical Insight',
          title: 'Pain Relief ≠ Root Cause Resolution',
          body: 'Masking symptoms leads to recurring flare-ups and endless follow-ups. Every plan at Yuitsu pinpoints the underlying biomechanical and neuromuscular deficit—shortening recovery time, lowering total cost, and maximizing your medical insurance value.',
          highlights: [
            'Diagnose the true biomechanical driver, never just spot-treating',
            'Reduce unnecessary repeat visits and long-term recurrence',
            'Evidence-based roadmap tailored to durable recovery',
          ],
          image: IMAGES.clinicReception,
          imageCaption: 'Yuitsu Clinic, Tsim Sha Tsui · Focused Clinical Environment',
        },
        {
          index: '02',
          eyebrow: 'Stage 01 · Symptom Control',
          title: 'Targeted Relief & Tissue Release',
          body: 'First, we calm acute pain, restore restricted joint mechanics, and release myofascial tension—creating a safe, pain-free window for active recovery to take hold.',
          highlights: [
            'Precision hands-on Manual Therapy & joint mobilization',
            'Myofascial release & Dynamic Cupping decompression',
            'Evidence-based acupuncture & electro-physical modalities',
          ],
          image: IMAGES.manualTherapy,
          imageCaption: 'One-on-one Manual Therapy & Soft Tissue Release',
        },
        {
          index: '03',
          eyebrow: 'Stage 02 · Root Resolution',
          title: 'Goal-Oriented Movement Rehab',
          body: 'Once pain subsides, we progress directly into personalized exercise rehabilitation aligned with your work, sport, or daily life—rebuilding efficient neuromuscular pathways that stick.',
          highlights: [
            'Rehabilitation progression calibrated to your exact performance goals',
            'Neuromuscular re-education & durable load tolerance',
            'Practical daily movement habits to prevent relapse',
          ],
          image: IMAGES.rehabGym,
          imageCaption: 'Dedicated Clinic Rehabilitation & Strength Zone',
        },
      ],
    },
    ultrasound: {
      chapter: '02 / MSK Ultrasound Technology',
      heading: 'See the exact source of pain,\ndown to the millimeter.',
      subheading:
        'No guesswork. Our clinic utilizes real-time Musculoskeletal (MSK) Ultrasound to visualize tendons, ligaments, and joint effusion dynamically while you move—elevating diagnostic clarity and treatment precision.',
      compareTitle: 'Real Clinical Scan Comparison: Tennis Elbow vs. Healthy Elbow',
      compareHint: 'Drag the warm-amber scan line up or down to compare Tennis Elbow inflammation (top) vs. Healthy Elbow (bottom)',
      leftLabel: 'Tennis Elbow (Tendon Fluid)',
      rightLabel: 'Healthy Left Elbow',
      leftCaption: 'Common extensor tendon thickening with visible hypoechoic fluid (yellow box), pinpointing active pathology.',
      rightCaption: 'Healthy lateral epicondyle and organized extensor tendon fibers with zero effusion.',
      livePhotoLabel: 'Clinic Dynamic Ultrasound Assessment',
      livePhotoDesc: 'Live scanning during movement with real-time visual explanation',
      features: [
        {
          num: '01',
          title: 'Real-Time Dynamic Imaging',
          desc: 'Observe tendons and joints gliding under real movement to uncover subtle injuries static scans often miss.',
        },
        {
          num: '02',
          title: 'Visual Patient Education',
          desc: 'View your own tissue on screen in real time—understanding exactly what hurts and tracking measurable healing.',
        },
        {
          num: '03',
          title: 'Precision-Guided Therapy',
          desc: 'Guides acupuncture, targeted manual therapy, and graded loading directly to the exact anatomical structure.',
        },
        {
          num: '04',
          title: 'Objective Recovery Tracking',
          desc: 'Radiation-free follow-up imaging verifies tissue healing before returning to competitive sport or heavy workloads.',
        },
      ],
    },
    sportsRehab: {
      chapter: '03 / Exercise × Physiotherapy',
      heading: 'Integrated rehab,\ndesigned for every body.',
      subheading:
        'With a dedicated clinic exercise zone and seamless collaboration between Registered Physiotherapists and Sports Therapists, we serve competitive athletes, office chronic-pain sufferers, and older adults alike.',
      audienceTags: ['Competitive & Recreational Athletes', 'Chronic Spine & Desk Pain', 'Active Aging & Senior Balance', 'Post-Operative Rehab'],
      cards: [
        {
          tag: 'Rehab Exercise Space',
          title: 'Dedicated Rehab & Exercise Zone',
          desc: 'Go beyond the treatment plinth. Transition immediately from manual release into supervised resistance and motor-control training inside our studio.',
          image: IMAGES.rehabGym,
        },
        {
          tag: 'Myofascial Decompression',
          title: 'Dynamic Cupping',
          desc: 'Combines decompressive negative pressure with active joint movement to lift restricted fascia, boost circulation, and rapidly restore range of motion.',
          image: IMAGES.dynamicCupping,
        },
        {
          tag: 'Functional Control',
          title: 'Dynamic Stability Training',
          desc: 'From foundational squats and gait to sport-specific stability, rebuild resilient joint control under load across every stage of life.',
          image: IMAGES.stabilityTraining,
        },
      ],
    },
    team: {
      chapter: '04 / Clinical Specialists',
      heading: 'National-team precision,\nin every consultation.',
      subheading:
        'Bringing the clinical rigor of the Hong Kong Football Team, Hong Kong Judo Team, and UK professional rugby & football directly to our Tsim Sha Tsui clinic.',
      credentialsLabel: 'Qualifications',
      fieldLabel: 'Team & Pitchside Experience',
      directWa: 'WhatsApp',
      heritageEyebrow: 'FIELD ARCHIVE · HK FOOTBALL & JUDO',
      heritageTitle: 'From International Stadiums to Your Recovery',
      heritageSub: 'Authentic Pitchside Coverage · HK National Football Team · Asian Judo Open · Post-Match Recovery',
    },
    insuranceFaq: {
      chapter: '06 / Insurance & Clinical FAQ',
      heading: 'Transparent care,\nbuilt around lasting recovery.',
      subheading:
        'Root-cause physiotherapy protects both your body and your healthcare budget—delivering clear clinical outcomes and smarter use of your medical insurance.',
      patientValue: {
        label: 'For Patients',
        pillars: [
          {
            title: 'Fewer Repeat Visits, Smarter Insurance Use',
            points: [
              'Two-stage root-cause protocols break the costly cycle of short-lived symptom chasing.',
              'Official receipts issued by HK Registered Physiotherapists for medical insurance claims per your policy terms.',
              'Clear treatment explanations upfront—no hard-selling or locked-in unnecessary packages.',
            ],
          },
          {
            title: 'Trusted Clinical Outcomes That Last',
            points: [
              'Objective MSK ultrasound imaging and milestone-based assessments give you tangible, visible proof of recovery.',
              'Dedicated care for sports injuries, spinal pain, and post-operative rehab helps you return to work and sport faster.',
              'Close follow-up from HK Registered Physiotherapists and Sports Therapists keeps every milestone clear and accountable.',
            ],
          },
        ],
      },
      faqTitle: 'Before Your First Visit',
      faqs: [
        {
          q: 'Do I need a doctor’s referral letter in Hong Kong?',
          a: 'Under Hong Kong physiotherapy regulations, a valid referral letter from a registered medical practitioner is generally required for physiotherapy treatment (sports therapy assessments may have different requirements). If you do not yet have one, message us on WhatsApp and our team will guide you smoothly.',
        },
        {
          q: 'Can I claim medical insurance for my sessions?',
          a: 'Yes. Treatments conducted by our HK Registered Physiotherapists come with official itemized receipts bearing registration details for personal or corporate insurance claims, subject to your individual policy terms and referral requirements.',
        },
        {
          q: 'How are consultation and treatment fees structured?',
          a: 'Because each case varies—including whether MSK ultrasound diagnostics or specialized rehab sessions are indicated—we quote transparently based on your needs rather than pushing one-size-fits-all packages. Message us on WhatsApp for clear fee guidance prior to booking.',
        },
        {
          q: 'What happens during my first appointment?',
          a: 'Your initial session includes a thorough history intake, biomechanical assessment (with dynamic MSK ultrasound when indicated), immediate Stage 1 targeted relief therapy, and a clear roadmap for Stage 2 goal-oriented rehabilitation.',
        },
        {
          q: 'What are your opening hours and evening clinic sessions?',
          a: 'We operate strictly by appointment. Opening hours are 12:00 PM – 9:00 PM, and Saturday 10:00 AM – 3:00 PM—so working professionals can visit effortlessly after work or on weekends.',
        },
      ],
    },
    booking: {
      chapter: '07 / Tsim Sha Tsui Clinic & Booking',
      heading: 'After work,\nresolve what’s been holding you back.',
      subheading:
        'Steps from K11 Art Mall in Tsim Sha Tsui. Open by appointment 12:00 PM – 9:00 PM (Sat 10:00 AM – 3:00 PM). Reach our team directly on WhatsApp for bookings or inquiries.',
      badgeHours: '12–9 PM · Sat 10 AM – 3 PM',
      addressLabel: 'Clinic Address',
      addressLine1: '6/F, Yes & Right House, 1-3 Mody Road, Tsim Sha Tsui',
      addressLine2: 'Next to K11 Art Mall · ~2 min walk from MTR Tsim Sha Tsui Exit D2',
      hoursLabel: 'Clinic Hours',
      hoursPrimary: 'By Appointment · 12:00 PM – 9:00 PM',
      hoursSaturday: 'Saturday: 10:00 AM – 3:00 PM',
      mapsCta: 'Open in Google Maps',
      socialLabel: 'Follow Rehab Insights & Updates',
      directCard: {
        eyebrow: 'WHATSAPP BOOKING & CHANNELS',
        title: 'Connect with Our Clinic Directly',
        subtitle:
          'Book your initial assessment or inquire about fees & referral guidelines via WhatsApp, or follow our official channels for clinical rehab insights.',
        hotlineLabel: 'Clinic Booking Hotline / WhatsApp',
        bookCta: 'Book Assessment on WhatsApp',
        bookMsg:
          'Hello Yuitsu Physiotherapy! I would like to book an initial physiotherapy assessment. Could you share available times?',
        inquireMsg:
          'Hello Yuitsu Physiotherapy! I would like to inquire about consultation fees and doctor referral letter requirements.',
        qrTitle: 'Scan to Follow Instagram',
        qrDesc: 'Rehab exercises, MSK ultrasound cases & pitchside stories',
        tiles: {
          whatsapp: {
            name: 'WhatsApp Inquiry',
            handle: '+852 9454 9211',
            caption: 'Fees · Referrals · Questions',
          },
          phone: {
            name: 'Call Clinic',
            handle: '+852 9454 9211',
            caption: 'Direct booking hotline',
          },
          instagram: {
            name: 'Instagram',
            handle: '@YUITSU_PHYSIO',
            caption: 'Rehab tips & clinic updates',
          },
          facebook: {
            name: 'Facebook',
            handle: 'YUITSU PHYSIO',
            caption: '夕一物理治療 Official Page',
          },
        },
      },
    },
    footer: {
      portalLink: 'Client Exercise Plan PDF',
      copyright: '© 2026 Yuitsu Spine and Sports Physiotherapy Centre. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
} as const
