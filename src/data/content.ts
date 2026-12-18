import { IMAGES } from '../assets'

export type Lang = 'zh' | 'en'

export const CLINIC_WHATSAPP_NUMBER = '85294549211'
export const CLINIC_WHATSAPP_DISPLAY = '+852 9454 9211'
export const CLINIC_INSTAGRAM_URL = 'https://www.instagram.com/yuitsu_physio/'
// Unconfirmed exact Facebook page handle; keep search query until clinic confirms official Page URL
export const CLINIC_FACEBOOK_URL =
  'https://www.facebook.com/search/pages/?q=%E5%A4%95%E4%B8%80%E7%89%A9%E7%90%86%E6%B2%BB%E7%99%82%20YUITSU%20PHYSIO'

// Exact confirmed street address used for map pin & route directions (never search by clinic name to avoid unrelated pins or review cards)
export const CLINIC_MAP_ADDRESS_QUERY = '九龍尖沙咀麼地道1-3號德拓大廈'
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC_MAP_ADDRESS_QUERY)}`
export const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(CLINIC_MAP_ADDRESS_QUERY)}&t=&z=17&ie=UTF8&iwloc=&output=embed`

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
      zh: '你好，我想預約蘇冠鏵運動治療師（Frank So）進行運動復康／功能性訓練評估。',
      en: 'Hi, I would like to book a sports rehabilitation & functional training session with Frank So at Yuitsu.',
    },
  },
]

export const COPY = {
  zh: {
    brandName: '夕一物理治療',
    brandFull: '夕一脊椎及運動物理治療中心',
    brandEn: 'Yuitsu Spine & Sports Physiotherapy Centre',
    nav: [
      { id: 'philosophy', label: '治療選項' },
      { id: 'ultrasound', label: '超聲波評估' },
      { id: 'team', label: '醫療團隊' },
      { id: 'pricing', label: '收費與流程' },
      { id: 'knowledge', label: '復康知識' },
      { id: 'events', label: '訪問與花絮' },
      { id: 'booking', label: '預約及地址' },
    ],
    navCta: 'WhatsApp 預約',
    navCtaShort: '預約',
    hero: {
      eyebrow:
        '尖沙咀麼地道 1-3 號 · K11 旁 · 星期一至五 12:00 – 21:00｜星期六 10:00 – 15:00',
      headlineLine1: '治標，更要治本。',
      headlineLine2: '尖沙咀物理治療與運動復康。',
      quote: '「我哋診所治療嘅理念，唔係腳痛醫腳，而係治標又治本。」',
      subcopy:
        '結合代表隊隨隊臨床經驗、實時肌肉骨骼超聲波評估與目標導向運動復康訓練，有系統地釐清痛症成因、訂立明確治療方向，並協助您逐步恢復安全活動能力。',
      primaryCta: 'WhatsApp 預約評估',
      secondaryCta: '了解治療選項及收費',
      defaultWaMsg:
        '你好，我想查詢及預約夕一脊椎及運動物理治療中心的評估時段。',
      facts: [
        { label: '核心據點', value: '尖沙咀麼地道德拓大廈 6 樓全層' },
        { label: '單次收費｜絕不收套票', value: '物理治療 $1,200｜運動復康 $700' },
        { label: '主理團隊', value: '香港註冊物理及運動治療師團隊' },
      ],
    },
    philosophy: {
      chapter: '01 / 治療理念與治療選項',
      heading: '止痛，只是第一步。',
      manifesto:
        '止痛，只是第一步。我哋唔係腳痛醫腳，而係治標又治本，從根源陪你建立安全活動。',
      manifestoHighlight: ['治標又治本'],
      stages: [
        {
          index: '01',
          eyebrow: '臨床評估思維',
          title: '止痛之外，亦要釐清成因',
          body: '單靠短暫止痛未必能處理背後的活動失衡或負荷習慣。每次療程我們會先透過問診與功能測試評估致痛因素，訂立清晰治療目標與追蹤指標，減少盲目覆診的需要。',
          highlights: [
            '按問診與功能檢查尋找痛症背後的生物力學因素',
            '治療前清晰講解預期步驟及復康進度指標',
            '配合客觀檢查紀錄，必要時建議進一步影像檢查或醫生轉介',
          ],
          image: IMAGES.clinicReception,
          imageCaption: '尖沙咀夕一診所｜安靜專注的臨床評估環境',
        },
        {
          index: '02',
          eyebrow: '第一階段 · 治標',
          title: '針對性紓緩痛楚與放鬆組織',
          body: '先在安全範圍內紓緩急性不適、關節活動受限與軟組織緊繃，為身體建立較舒適的活動條件，銜接下一階段的主動復康訓練。',
          highlights: [
            'Manual Therapy 針對性關節鬆動與軟組織手法治療',
            '筋膜釋放及動態拔罐（Dynamic Cupping）協助減壓',
            '按臨床需要配合針灸及物理儀器治療輔助放鬆',
          ],
          image: IMAGES.manualTherapy,
          imageCaption: '一對一針對性手法治療與軟組織處理',
        },
        {
          index: '03',
          eyebrow: '第二階段 · 治本',
          title: '目標導向運動復康與居家練習',
          body: '痛楚減緩後，按您的工作姿勢、日常需求或運動目標設計漸進式訓練，協助改善動作控制與肌力耐力，並把合適的練習融入日常生活。',
          highlights: [
            '按生活及運動負荷逐步調整復康訓練強度',
            '重建關節穩定、核心控制與發力協調習慣',
            '提供清晰居家運動指導，定期評估進度並適時微調',
          ],
          image: IMAGES.rehabGym,
          imageCaption: '診所專屬運動復康空間｜結合治療與功能訓練',
        },
      ],
      treatmentsEyebrow: 'TREATMENT MODALITIES · 8 項診所治療及評估選項',
      treatmentsTitle: '因應個人評估狀況配搭合適治療方案',
      treatmentsSub:
        '物理治療師會根據您的傷患階段及身體反應，靈活配搭以下治療或評估方法（超聲波評估與儀器治療不另收費）；實際選用項目須經現場專業判斷而定。',
      suitableLabel: '適合情況',
      processLabel: '過程簡介',
      notesLabel: '注意事項',
      treatmentsDisclaimer:
        '註：每項治療的身體反應及恢復速度均因人而異，診所不會作保證療效之承諾；若評估期間發現警號症狀，治療師會建議暫停並轉介醫生跟進。',
      treatments: [
        {
          id: 'manual-therapy',
          num: '01',
          title: '手法治療 Manual Therapy',
          suitable: '關節僵硬、活動幅度受限、急性或慢性頸腰及四肢痛症。',
          process: '治療師以雙手進行關節鬆動術及軟組織針對性按壓或牽伸，改善關節力學活動。',
          notes: '過程中或感微痠或緊繃，力度會按您的承受度即時調整；急性發炎或骨折禁忌症不適用。',
        },
        {
          id: 'myofascial-release',
          num: '02',
          title: '筋膜釋放 Myofascial Release',
          suitable: '長期姿勢繃緊、肌肉勞損、運動後局部筋膜緊鎖或活動不流暢。',
          process: '以緩慢持續的手法張力配合呼吸與活動，協助鬆弛緊繃軟組織並減輕牽扯感。',
          notes: '療程後可能出現短暫輕微痠痛，宜補充水分及避免即日進行過度高強度訓練。',
        },
        {
          id: 'dynamic-cupping',
          num: '03',
          title: '動態拔罐 Dynamic Cupping',
          suitable: '肩背、大腿或小腿軟組織沾黏、肌肉緊繃伴隨動作受限人士。',
          process: '於目標肌群放置負壓罐後，由治療師引導進行受控關節屈伸或滑動動作。',
          notes: '皮膚會出現短暫罐印，一般數日至約一週消退；皮膚破損、凝血異常或靜脈曲張處避免使用。',
        },
        {
          id: 'acupuncture',
          num: '04',
          title: '針灸治療 Acupuncture',
          suitable: '局部肌肉激痛點（Trigger Points）、神經周邊緊繃及深層頑固肌腱不適。',
          process: '由具針灸文憑資格之註冊物理治療師選用即棄無菌針具，針對病灶肌層進行調理。',
          notes: '入針時或有痠脹「得氣」感；空腹、過度疲勞、凝血問題或暈針體質請預先告知治療師。',
        },
        {
          id: 'modalities',
          num: '05',
          title: '儀器治療 Electro-Physical Modalities',
          suitable: '急性軟組織腫痛、肌痙攣或需要輔助止痛消炎的早期復康階段。',
          process: '按臨床指徵配搭電療（如 TENS / 干擾波）、治療式超聲波或冷熱敷等物理儀器輔助紓緩。',
          notes: '心臟起搏器配戴者、懷孕部位、金屬植入物周邊或感覺麻木皮膚須預先評估禁忌症；不另收費。',
        },
        {
          id: 'msk-ultrasound',
          num: '06',
          title: '肌肉骨骼超聲波評估 MSK Ultrasound',
          suitable: '懷疑淺層肌腱炎（如網球肘、肩旋轉肌）、韌帶扭傷、關節積液或滑囊腫脹。',
          process: '於診所現場塗上耦合劑，以超聲波探頭即時在靜態及動態發力下掃描淺層軟組織映像。',
          notes: '屬無輻射影像評估工具，旨在輔助觀察而非取代醫生診斷、X 光或 MRI；評估不另收費。',
        },
        {
          id: 'exercise-rehab',
          num: '07',
          title: '個人化運動復康 Exercise Rehab',
          suitable: '痛症初步受控後希望建立肌力保護、術後功能恢復或準備重返運動之人士。',
          process: '於診所復康運動空間進行一對一阻力訓練、姿勢控制及專項動作矯正，並按進度調整負荷。',
          notes: '須穿著舒適運動服及鞋履；如訓練期間出現尖銳刺痛、麻痺或無力感須即時停止並匯報。',
        },
        {
          id: 'home-exercise',
          num: '08',
          title: '居家運動指導 Home Exercise',
          suitable: '需要於兩次治療之間維持進度、調整日常辦公室姿勢或自主預防勞損的客人。',
          process: '治療師現場示範及核對 2–4 個精簡動作的呼吸、姿勢與組數，確保能於家中安全重複。',
          notes: '著重動作品質而非過度操練；如在家練習時痛感明顯加劇或出現新症狀，應即時停下並聯絡診所。',
        },
      ],
    },
    ultrasound: {
      chapter: '02 / 肌肉骨骼超聲波評估',
      heading: '看得見的組織狀況，\n讓評估更有根據。',
      subheading:
        '我們於診所配備實時肌肉骨骼超聲波影像（MSK Ultrasound），在臨床需要時協助觀察淺層肌腱、韌帶與關節周邊積液的靜態及動態表現，讓治療溝通與復康目標更有客觀參考依據。',
      compareTitle: '臨床影像對比參考：網球肘 vs 正常手肘',
      compareHint: '上下拖動暖黃掃描線，對比上方「網球肘積液徵象」與下方「正常手肘組織」',
      leftLabel: '網球肘影像示例（伴積液徵象）',
      rightLabel: '正常左肘組織影像示例',
      leftCaption: '影像示例顯示共同伸肌腱周邊呈現增厚與低迴聲積液區域（黃框標示範圍），僅作臨床參考及解說用途。',
      rightCaption: '對照示例顯示外側伸肌腱纖維排列整齊、肌腱厚度均勻，無明顯積液訊號。',
      livePhotoLabel: '診所即場動態超聲波檢查',
      livePhotoDesc: '配合關節實時活動掃描淺層軟組織，向客人講解觀察重點',
      diffTitle: '先分清兩種「超聲波」：診斷影像評估 vs 電療式治療儀器',
      comparison: {
        msk: {
          badge: '評估工具 · IMAGING',
          title: '肌肉骨骼超聲波評估（MSK Ultrasound）',
          points: [
            '用途為「看得見的影像觀察」，將探頭放於皮膚表面即時產生灰階動態影像。',
            '可在關節屈伸或肌肉用力期間同步觀察肌腱滑動、增厚或局部積液。',
            '於本中心接受物理治療時，如臨床評估適用可即場安排（不另收費）。',
          ],
        },
        therapeutic: {
          badge: '物理治療儀器 · MODALITY',
          title: '一般電療式治療超聲波（Therapeutic Ultrasound）',
          points: [
            '屬於物理治療儀器之一，透過特定頻率聲波產生溫熱或微機械振動效應。',
            '目的為輔助深層軟組織放鬆及舒緩局部不適，本身並不具備影像顯示螢幕。',
            '在物理治療診所中常見作為輔助儀器配搭手法治療或運動復康使用。',
          ],
        },
      },
      guidanceCards: [
        {
          num: '01',
          title: '哪些情況可能有用',
          items: [
            '懷疑淺層肌腱問題（如網球肘、阿基里斯跟腱、肩旋轉肌腱表面）及滑囊或關節積液。',
            '需要評估軟組織在真實發力或關節活動時有否出現卡壓或滑動受阻。',
            '復康期間作為客觀追蹤參考之一，協助治療師與客人商討負荷進度。',
          ],
        },
        {
          num: '02',
          title: '哪些情況未必需要',
          items: [
            '一般肌肉疲勞、常見姿勢性肩頸痠痛，經詳細問診與理學檢查已能釐清方向時。',
            '症狀位置明確且毋須依賴即時影像決定治療手法與運動負荷。',
            '本診所不會常規或強制為每位客人進行超聲波掃描，而是按臨床需要決定。',
          ],
        },
        {
          num: '03',
          title: '評估限制與轉介原則',
          items: [
            '超聲波無法穿透骨骼皮質，因此不能評估椎間盤、半月板深部、關節軟骨及骨髓病變。',
            '檢查結果受探頭角度與組織深度影響，亦不能取代醫生的正式醫學診斷、X 光或磁力共振（MRI）。',
            '若懷疑骨折、嚴重韌帶完全撕裂、神經壓迫或非肌肉骨骼警號，治療師會建議盡快求醫或轉介專科跟進。',
          ],
        },
      ],
    },
    sportsRehab: {
      chapter: '03 / 運動 × 物理治療',
      heading: '尖沙咀運動復康空間，\n不止為運動員而設。',
      subheading:
        '診所設有專屬復康運動空間，由註冊物理治療師與註冊運動治療師緊密協作——無論是準備重返賽場的運動員、長期受腰頸不適困擾的上班族，或是希望維持肌力平衡的長者，均能按步進行個人化訓練。',
      audienceTags: ['競技及業餘運動員', '長期腰頸及辦公室痛症', '長者肌力與平衡訓練', '術後功能重建'],
      cards: [
        {
          tag: '復康運動空間',
          title: '一對一專屬運動復康區',
          desc: '跳出只躺治療床的模式，在症狀減緩後於診所內銜接漸進式阻力與動作控制訓練，確保發力技巧正確落地。',
          image: IMAGES.rehabGym,
        },
        {
          tag: '肌筋膜減壓技術',
          title: '動態拔罐 Dynamic Cupping',
          desc: '結合負壓減壓與受控關節活動，協助放鬆緊繃軟組織並改善活動範圍，為後續力量訓練騰出安全活動空間。',
          image: IMAGES.dynamicCupping,
        },
        {
          tag: '全齡功能訓練',
          title: '動態穩定訓練 Dynamic Stability',
          desc: '由深蹲、單腳平衡、步態以至專項爆發力，循序重建關節在負重及轉換方向時的穩定控制能力。',
          image: IMAGES.stabilityTraining,
        },
      ],
    },
    team: {
      chapter: '04 / 臨床醫療團隊',
      heading: '代表隊級臨床經驗，\n團隊協作分工清晰。',
      subheading:
        '結合服務香港足球代表隊、香港柔道代表隊及英國職業球會的臨床與場邊醫療經驗，為每位客人提供連貫跟進。',
      credentialsLabel: '專業資歷',
      fieldLabel: '代表隊及球會經歷',
      directWa: 'WhatsApp 聯絡',
      divisionEyebrow: 'TEAM COLLABORATION · 物理治療師與運動治療師分工',
      divisionTitle: '由臨床治療到重返運動，各司其職、無縫協作',
      roleDivision: [
        {
          num: '01',
          role: '物理治療師',
          title: '臨床評估、痛症處理與治療方向',
          desc: '物理治療師負責臨床評估同治療，處理痛症、傷患及功能受限，並制定治療方向；在香港法例框架下按醫生轉介信提供診斷與治療。',
        },
        {
          num: '02',
          role: '復康運動協作',
          title: '按恢復進度共同調整訓練',
          desc: '復康運動部分由物理治療師同運動治療師一同協作，根據痛楚反應、關節活動度及組織負荷恢復進度，銜接並調整合適訓練內容。',
        },
        {
          num: '03',
          role: '運動治療師',
          title: '功能表現、肌力與體適能重建',
          desc: '運動治療師專注運動及功能表現同體適能改善，透過肌力、動作控制同功能性訓練，協助提升身體能力同逐步重返運動。',
        },
      ],
    },
    pricing: {
      chapter: '05 / 收費、保險及首次就診流程',
      heading: '收費清楚列明，\n絕不收套票。',
      subheading:
        '單次按節收費、明碼實價。治療前治療師會先清楚說明方案及預期安排，讓您安心專注於恢復過程。',
      plans: [
        {
          id: 'physio',
          badge: '註冊物理治療師主理',
          name: '物理治療 Physiotherapy',
          price: '$1,200',
          unit: 'HKD / 單次收費',
          duration: '治療時長：約 45–60 分鐘',
          summary:
            '包含全面臨床問診與理學評估、按需要配合之肌肉骨骼超聲波評估、針對性治療（手法、筋膜釋放、動態拔罐、針灸或儀器治療），以及居家運動指導。',
          highlights: [
            '約 45–60 分鐘一對一專人跟進',
            '肌肉骨骼超聲波及物理治療儀器不另收費',
            '單次收費，絕不收套票、絕不硬銷預繳療程',
            '可提供香港註冊物理治療師正式收據作保險索償參考',
          ],
          note: '須知：根據香港法例，接受物理治療一般需提供有效醫生轉介信（細節可先透過 WhatsApp 查詢）。',
        },
        {
          id: 'sports-rehab',
          badge: '復康運動及體適能強化',
          name: '運動復康及功能性訓練',
          price: '$700',
          unit: 'HKD / 單次收費',
          duration: '訓練時長：約 45–60 分鐘',
          summary:
            '適合痛症初步受控後希望增強肌力、改善姿勢及動作控制，或計劃逐步重返球類、跑步及各項運動之人士。',
          highlights: [
            '約 45–60 分鐘診所專屬復康運動區訓練',
            '按肌力及功能進度與物理治療師協作調整負荷',
            '單次收費，絕不收套票、按自身進度彈性預約',
            '結合功能性動作重建與日常居家動作編排',
          ],
          note: '須知：本項目屬運動復康及功能性訓練；是否適用醫療保險報銷視乎個別保單條款或須經評估。',
        },
      ],
      feeGuaranteesTitle: '收費原則及待確認項目說明',
      feeGuarantees: [
        { label: '物理治療（約 45–60 分鐘）', value: 'HK$1,200 / 次' },
        { label: '運動復康及功能性訓練（約 45–60 分鐘）', value: 'HK$700 / 次' },
        { label: '超聲波／物理儀器收費', value: '不另收費（已包含於合適療程內）' },
        { label: '套票及預繳政策', value: '絕不收套票，只設單次透明收費' },
        { label: '其他特殊項目或首次評估差額（如有）', value: '[待診所確認]' },
        { label: '診所接受之付款方式（如現金／FPS／信用卡）', value: '[待診所確認]' },
      ],
    },
    insurance: {
      eyebrow: 'MEDICAL CARD & INSURANCE · 醫療卡與保險安排',
      title: '分清三種醫療保障及索償方式',
      sub: '為免出現誤解，以下清楚列出本診所在醫療卡直接結算、先付款後索償及正式收據三方面的安排；尚未確認之細則均已標明待診所確認。',
      scenarios: [
        {
          num: '01',
          badge: '直接結算安排',
          title: '支援醫療卡／直接結算',
          desc: '部分公司團保或醫療卡計劃容許診所直接向醫療機構或保險網絡核銷費用，客人一般只需按卡內條款支付自付額或差額。',
          fields: [
            { k: '現時支援保險公司／醫療網絡名單', v: '[待診所確認]（預約前可先發醫療卡樣式予姑娘核對）' },
            { k: '醫療卡適用之自付額／預先授權要求', v: '[待診所確認]' },
          ],
        },
        {
          num: '02',
          badge: '報銷索償模式',
          title: '先付款後索償（Pay & Claim）',
          desc: '如您的個人醫療保險、意外保或公司醫保不設醫療卡直接結算，可先於診所繳付單次費用，再憑正式收據及轉介信向保險公司申請報銷。',
          fields: [
            { k: '診所接受之付款方式', v: '[待診所確認]' },
            { k: '轉介信要求及保單期限細節', v: '一般須配合有效西醫轉介信；個別保單對轉介日期或治療次數限制 [待診所確認]' },
          ],
        },
        {
          num: '03',
          badge: '索償文件憑證',
          title: '提供正式收據（Official Receipt）',
          desc: '完成由香港註冊物理治療師主理之療程後，診所會發出蓋章及列明物理治療師姓名、註冊編號、治療日期與金額的正式收據供索償之用。',
          fields: [
            { k: '收據發出格式（紙本／電子 PDF）', v: '[待診所確認]' },
            { k: '特殊保險申報表填寫或報告簽署收費（如適用）', v: '[待診所確認]' },
          ],
        },
      ],
    },
    firstVisit: {
      eyebrow: 'FIRST VISIT JOURNEY · 首次就診流程',
      title: '由預約到跟進，首次到診 7 個清晰步驟',
      sub: '診所由姑娘親自透過 WhatsApp／電話回覆預約，讓您在到診前已清楚收費、轉介要求及當日安排。',
      steps: [
        {
          num: '01',
          title: '查詢 / 預約',
          desc: '透過 WhatsApp 或電話簡述不適部位與期望時段，由診所姑娘親自回覆並安排合適時間。',
        },
        {
          num: '02',
          title: '確認是否需要轉介信',
          desc: '按香港物理治療註冊要求，物理治療一般須持註冊西醫轉介信；如欲申請保險索償亦會先行提醒核對條款。',
        },
        {
          num: '03',
          title: '臨床問診與功能評估',
          desc: '了解病史、工作及運動負荷，並進行關節活動度、肌力與生物力學測試，評估致痛相關因素。',
        },
        {
          num: '04',
          title: '超聲波評估（如適用）',
          desc: '如臨床評估懷疑淺層肌腱、韌帶或滑囊積液，可即時配搭肌肉骨骼超聲波觀察（不另收費）。',
        },
        {
          num: '05',
          title: '即時針對性治療',
          desc: '因應當日評估結果進行合適的手法治療、筋膜釋放、動態拔罐、針灸或儀器治療以紓緩不適。',
        },
        {
          num: '06',
          title: '居家運動教學',
          desc: '現場示範並核對 2–4 個安全易做的居家練習動作，協助您在兩次到診之間穩步銜接。',
        },
        {
          num: '07',
          title: '商討覆診安排',
          desc: '按進度目標共同商討下次覆診時間或是否適合銜接運動復康訓練；單次收費，不設強制套票。',
        },
      ],
      policyLabel: '預約更改、遲到及取消政策',
      policyValue: '[待診所確認]（請於預約時或改期前透過 WhatsApp 與診所姑娘聯絡確認最新安排）',
    },
    events: {
      chapter: '07 / 受邀訪問與活動花絮',
      heading: '走進媒體與賽事現場，\n分享實證物理治療。',
      subheading:
        '收錄診所受邀媒體專訪、教學影片及代表隊隨隊醫療實況紀錄。',
      interviewsEyebrow: 'MEDIA INTERVIEWS · 報道與專訪影片',
      interviewsTitle: '受邀訪問及媒體報道',
      interviewsSub: '點擊卡片可直接開啟相關媒體報道網站或官方 Instagram 專訪影片。',
      articleBadge: '媒體報道',
      videoBadge: '專題影片',
      archiveTitle: '更多已收錄專訪及報道紀錄',
      photosEyebrow: 'FIELD & EVENT GALLERY · 活動與隨隊花絮',
      photosTitle: '代表隊隨隊醫療與活動實況',
      photosSub: '香港足球代表隊、香港柔道代表隊及各項賽事現場支援紀錄（滑鼠移上可暫停瀏覽）。',
    },
    faq: {
      chapter: '08 / 求診常見問題',
      heading: '求診前常見疑問，\n為您預先解答。',
      subheading:
        '整理新症客人最常查詢的問題，包括轉介信規定、保險報銷、明確收費、首次到診流程及開放時段。',
      quickAskTitle: '未找到您的問題？',
      quickAskDesc: '歡迎直接 WhatsApp 聯絡我們，診所姑娘會親自解答並協助安排合適時段。',
      quickAskCta: 'WhatsApp 查詢姑娘',
      items: [
        {
          q: '預約物理治療需要醫生轉介信嗎？',
          a: '根據香港物理治療師註冊條例，接受物理治療一般需要註冊西醫簽發的有效轉介信；如預約「運動復康及功能性訓練」則可視乎個人情況與評估需要而定。具體轉介信適用日期或保險規定：[待診所確認]。如尚未持有轉介信，歡迎先透過 WhatsApp 聯絡診所姑娘查詢。',
        },
        {
          q: '診所的收費及治療時間是怎樣的？會推銷套票嗎？',
          a: '我們採用明碼實價單次收費，絕不收套票：物理治療每次 HK$1,200、運動復康及功能性訓練每次 HK$700，治療或訓練時長均約 45–60 分鐘；過程中如臨床適用肌肉骨骼超聲波評估或物理治療儀器，均不另收費。其他特殊項目及付款方式（現金／FPS／信用卡等）：[待診所確認]。',
        },
        {
          q: '可以用醫療卡或向個人／公司醫療保險索償嗎？',
          a: '完成香港註冊物理治療師主理之療程後，我們會提供正式收據作保險索償參考；若屬公司醫療卡直接結算或「先付款後索償」，請留意支援的保險公司及醫療網絡名單現為 [待診所確認]，建議預約前傳送醫療卡或保單資訊予診所姑娘預先核對。',
        },
        {
          q: '首次就診大概要預留多少時間？流程包含甚麼？',
          a: '首次到診約預留 45–60 分鐘，流程順序為：查詢及確認轉介信 → 詳細問診與功能評估 → 按臨床需要配合肌肉骨骼超聲波檢查（不另收費） → 即時進行第一階段針對性治療 → 現場指導居家運動 → 商討後續覆診安排。',
        },
        {
          q: '開放時間及預約後如需改期／取消點處理？',
          a: '診所採用全預約制：星期一至五中午 12:00 – 晚上 9:00、星期六早上 10:00 – 下午 3:00（15:00），星期日及公眾假期開放時段：[待診所確認]。關於取消預約、遲到或更改時間政策現標註為 [待診所確認]，如需改期請盡早 WhatsApp 通知診所姑娘。',
        },
      ],
    },
    booking: {
      chapter: '09 / 尖沙咀據點與預約',
      heading: '尖沙咀麼地道據點，\n敬請預約評估。',
      subheading:
        '位於尖沙咀核心地段 K11 Art Mall 旁（德拓大廈 6 樓全層）。只需透過 WhatsApp 或電話即可聯絡診所姑娘親自回覆及安排時段，不設繁複網上表單。',
      badgeHours: '一至五 12–21｜六 10–15',
      addressLabel: '診所確實地址及交通',
      addressLine1: '九龍尖沙咀麼地道 1-3 號 德拓大廈 6 樓全層',
      addressLine2: 'K11 Art Mall 旁｜港鐵尖沙咀站 D2 出口步行約 2 分鐘',
      hoursLabel: '開放時段（全預約制）',
      hoursRows: [
        { day: '星期一至五', time: '敬請預約｜中午 12:00 – 晚上 9:00' },
        { day: '星期六', time: '敬請預約｜早上 10:00 – 下午 3:00（15:00）' },
        { day: '星期日及公眾假期', time: '[待診所確認]' },
      ],
      mapTitle: '診所位置地圖（尖沙咀麼地道 1-3 號德拓大廈）',
      mapInteractEnable: '點擊啟用地圖拖曳縮放',
      mapInteractHint: '為免手機瀏覽時誤觸地圖阻擋頁面捲動，預設鎖定地圖操作',
      mapInteractLock: '鎖定地圖以便捲動頁面',
      mapsCta: '開啟 Google Maps 路線',
      directCard: {
        eyebrow: 'SIMPLE WHATSAPP & PHONE BOOKING',
        title: '姑娘親自回覆・簡單預約',
        subtitle:
          '我們不設繁複自動表單。直接發送 WhatsApp 或致電診所熱線，診所姑娘會親自了解您的情況、回覆轉介及收費疑問，並為您安排合適時段。',
        bookCta: 'WhatsApp 立即預約評估',
        bookMsg:
          '你好！我想預約夕一脊椎及運動物理治療中心的評估，請問最近有哪些時段可安排？',
        inquireMsg:
          '你好！我想向診所姑娘查詢收費（$1,200 物理治療 / $700 運動復康）、醫生轉介信及醫療卡／保險安排。',
        qrTitle: '掃描追蹤官方 Instagram',
        qrDesc: '瀏覽物理治療師及運動治療師日常復康短片與教學帖文',
        tiles: {
          whatsapp: {
            name: 'WhatsApp 查詢',
            handle: '+852 9454 9211',
            caption: '收費・轉介・預約安排（姑娘親自回覆）',
          },
          phone: {
            name: '致電診所熱線',
            handle: '+852 9454 9211',
            caption: '一鍵直撥預約熱線',
          },
          instagram: {
            name: 'Instagram',
            handle: '@YUITSU_PHYSIO',
            caption: '復康知識短片與診所動態',
          },
          facebook: {
            name: 'Facebook 搜尋',
            handle: '夕一物理治療',
            caption: '官方專頁連結 [待診所確認]',
          },
        },
      },
    },
    footer: {
      disclaimerBadge: '網站一般醫療免責聲明（草擬範本・待診所覆核）',
      disclaimerShort:
        '本網站所載內容及健康資訊僅作一般公眾教育與診所服務簡介，不能取代註冊物理治療師或醫生的個別專業臨床評估與診斷。如出現劇痛、肢體麻痺、無力、暈眩、大小便失禁或其他異常警號症狀，請立即停止任何自主活動並聯絡治療師或即時求醫。',
      legalLinks: {
        disclaimer: '醫療免責聲明',
        privacy: '私隱政策及追蹤同意（預留）',
        terms: '網站使用條款',
      },
      copyright:
        '© 2026 夕一脊椎及運動物理治療中心 Yuitsu Spine & Sports Physiotherapy Centre. All rights reserved.',
      backToTop: '返回頂部',
    },
  },
  en: {
    brandName: 'YUITSU PHYSIO',
    brandFull: 'Yuitsu Spine & Sports Physiotherapy Centre',
    brandEn: '夕一脊椎及運動物理治療中心',
    nav: [
      { id: 'philosophy', label: 'Treatments' },
      { id: 'ultrasound', label: 'Ultrasound' },
      { id: 'team', label: 'Team' },
      { id: 'pricing', label: 'Fees & Flow' },
      { id: 'knowledge', label: 'Knowledge' },
      { id: 'events', label: 'Media' },
      { id: 'booking', label: 'Book & Map' },
    ],
    navCta: 'Book via WhatsApp',
    navCtaShort: 'Book',
    hero: {
      eyebrow:
        '1-3 Mody Rd, Tsim Sha Tsui · Next to K11 · Mon–Fri 12:00 – 21:00 · Sat 10:00 – 15:00',
      headlineLine1: 'Beyond Relief.',
      headlineLine2: 'Physiotherapy & Sports Rehab in TST.',
      quote:
        '“We don’t just chase where it hurts—we address the symptom and work toward the underlying cause.”',
      subcopy:
        'Combining Hong Kong representative squad experience, real-time MSK ultrasound imaging, and goal-oriented exercise rehabilitation to guide structured assessment and safe recovery.',
      primaryCta: 'Book Assessment on WhatsApp',
      secondaryCta: 'View Treatments & Fees',
      defaultWaMsg:
        'Hello Yuitsu Physiotherapy, I would like to inquire about booking an assessment.',
      facts: [
        { label: 'TST Location', value: '6/F, Yes & Right House, 1-3 Mody Rd' },
        { label: 'Single-Session Fees · No Packages', value: 'Physio $1,200 · Sports Rehab $700' },
        { label: 'Clinical Team', value: 'HK Registered Physio & Sports Therapists' },
      ],
    },
    philosophy: {
      chapter: '01 / Clinical Philosophy & Treatment Options',
      heading: 'Pain relief is only the beginning.',
      manifesto:
        'Pain relief is only the first step. We address symptoms while identifying the underlying driver toward safe movement.',
      manifestoHighlight: ['underlying driver'],
      stages: [
        {
          index: '01',
          eyebrow: 'Clinical Perspective',
          title: 'Looking Beyond Temporary Symptom Relief',
          body: 'Masking discomfort alone rarely addresses movement mechanics or load habits. Every visit starts with structured history-taking and functional testing to clarify goals, track progress, and avoid unnecessary visits.',
          highlights: [
            'Systematic screening for biomechanical contributors rather than spot-treating',
            'Upfront discussion of assessment findings, realistic milestones, and options',
            'Objective re-testing, with timely medical referral when indicated',
          ],
          image: IMAGES.clinicReception,
          imageCaption: 'Yuitsu Clinic, Tsim Sha Tsui · Focused Assessment Room',
        },
        {
          index: '02',
          eyebrow: 'Stage 01 · Symptom Relief',
          title: 'Targeted Pain Relief & Tissue Release',
          body: 'Within safe clinical boundaries, we help calm acute irritation, restricted joint mobility, and muscular guarding so your body can transition comfortably into active rehabilitation.',
          highlights: [
            'One-on-one Manual Therapy & targeted joint mobilization',
            'Myofascial release and Dynamic Cupping decompression',
            'Evidence-informed acupuncture and electro-physical modalities when indicated',
          ],
          image: IMAGES.manualTherapy,
          imageCaption: 'One-on-One Manual Therapy & Soft Tissue Care',
        },
        {
          index: '03',
          eyebrow: 'Stage 02 · Root-Cause Rehab',
          title: 'Goal-Oriented Rehab & Home Practice',
          body: 'Once acute discomfort settles, progressive exercises tailored to your daily work, posture, or sport help rebuild strength, motor control, and durable confidence.',
          highlights: [
            'Graded training calibrated to daily life or sport load tolerance',
            'Joint stability, core control, and coordination re-education',
            'Practical home exercises reviewed and adjusted across follow-ups',
          ],
          image: IMAGES.rehabGym,
          imageCaption: 'Dedicated Clinic Rehabilitation Space · Therapy Meets Strength',
        },
      ],
      treatmentsEyebrow: 'TREATMENT MODALITIES · 8 CLINICAL OPTIONS',
      treatmentsTitle: 'Tailored Treatment Options Based on Assessment',
      treatmentsSub:
        'Your practitioner selects and combines appropriate options below (MSK ultrasound & modalities carry no extra fee). Suitability is always confirmed after in-person clinical screening.',
      suitableLabel: 'Best Suited For',
      processLabel: 'What Happens',
      notesLabel: 'Precautions',
      treatmentsDisclaimer:
        'Note: Individual responses and recovery timelines vary and outcomes cannot be guaranteed. If warning signs arise during screening, your therapist will pause and recommend medical review.',
      treatments: [
        {
          id: 'manual-therapy',
          num: '01',
          title: 'Manual Therapy',
          suitable: 'Stiff joints, restricted range of motion, neck, back, or peripheral pain.',
          process: 'Hands-on joint mobilization and soft-tissue pressure or stretching to support healthier joint mechanics.',
          notes: 'Mild soreness during release is adjusted to tolerance; contraindicated in acute fractures or unstable joints.',
        },
        {
          id: 'myofascial-release',
          num: '02',
          title: 'Myofascial Release',
          suitable: 'Desk-posture tightness, myofascial overload, or restricted movement glide.',
          process: 'Sustained, controlled manual tension paired with guided breathing and movement to ease tissue restriction.',
          notes: 'Temporary mild post-session soreness may occur; stay hydrated and avoid intense overload the same day.',
        },
        {
          id: 'dynamic-cupping',
          num: '03',
          title: 'Dynamic Cupping',
          suitable: 'Localized fascial stiffness in shoulders, back, thighs, or calves limiting mobility.',
          process: 'Decompressive cups applied over target muscles while guiding controlled active joint motion.',
          notes: 'Temporary circular marks usually fade over several days to a week; avoided on broken skin or varicosities.',
        },
        {
          id: 'acupuncture',
          num: '04',
          title: 'Acupuncture',
          suitable: 'Persistent myofascial trigger points, muscle guarding, and deep tendon irritation.',
          process: 'Registered physiotherapists trained in acupuncture apply single-use sterile needles to targeted tissue.',
          notes: 'A dull ache sensation may occur; inform your therapist beforehand if fasting, fatigued, or prone to bruising/fainting.',
        },
        {
          id: 'modalities',
          num: '05',
          title: 'Electro-Physical Modalities',
          suitable: 'Acute soft-tissue swelling, muscle spasm, or early pain-modulation support.',
          process: 'Targeted use of TENS/interferential therapy, therapeutic ultrasound, or thermal therapy at no extra charge.',
          notes: 'Screened for contraindications such as pacemakers, pregnancy regions, metal implants, or impaired skin sensation.',
        },
        {
          id: 'msk-ultrasound',
          num: '06',
          title: 'MSK Ultrasound Assessment',
          suitable: 'Suspected superficial tendonitis (e.g., tennis elbow, rotator cuff), sprains, or joint effusion.',
          process: 'On-site skin gel and probe scanning to observe superficial soft tissues at rest and during gentle motion.',
          notes: 'Radiation-free observation tool only; does not replace physician diagnosis, X-ray, or MRI. Included at no extra charge.',
        },
        {
          id: 'exercise-rehab',
          num: '07',
          title: 'Individualized Exercise Rehab',
          suitable: 'Post-pain strengthening, posture & motor-control deficits, post-op recovery, or return to sport.',
          process: 'One-on-one progressive resistance and movement-control coaching in our clinic rehab space.',
          notes: 'Wear comfortable sportswear and trainers; stop immediately and notify your therapist if sharp pain or numbness occurs.',
        },
        {
          id: 'home-exercise',
          num: '08',
          title: 'Home Exercise Guidance',
          suitable: 'Maintaining progress between clinic visits and building sustainable daily movement habits.',
          process: 'Live demonstration and form check of 2–4 manageable drills with clear tempo, sets, and safety cues.',
          notes: 'Prioritize form over intensity; stop and message the clinic if pain noticeably escalates or new symptoms develop.',
        },
      ],
    },
    ultrasound: {
      chapter: '02 / MSK Ultrasound Assessment',
      heading: 'Visualize target tissues\nin clinical context.',
      subheading:
        'Our clinic uses real-time Musculoskeletal (MSK) Ultrasound when clinically indicated—helping observe superficial tendons, ligaments, and joint effusion dynamically so assessment findings and rehab goals are clearer.',
      compareTitle: 'Sample Clinical Comparison: Tennis Elbow vs. Healthy Elbow',
      compareHint:
        'Drag the warm-amber divider up or down to compare sample Tennis Elbow effusion (top) vs. Healthy Elbow (bottom)',
      leftLabel: 'Tennis Elbow Example (Tendon Fluid)',
      rightLabel: 'Healthy Left Elbow Example',
      leftCaption:
        'Sample image showing common extensor tendon thickening with hypoechoic fluid region (yellow box) for visual education.',
      rightCaption:
        'Reference sample showing organized extensor tendon fibers with no visible effusion.',
      livePhotoLabel: 'In-Clinic Dynamic Ultrasound Scan',
      livePhotoDesc:
        'Live scanning during gentle joint motion to explain tissue findings clearly',
      diffTitle:
        'Knowing the Difference: MSK Diagnostic Ultrasound vs. Therapeutic Ultrasound',
      comparison: {
        msk: {
          badge: 'ASSESSMENT IMAGING · MSK',
          title: 'Musculoskeletal (MSK) Ultrasound Assessment',
          points: [
            'Diagnostic imaging tool that renders real-time grayscale pictures on screen.',
            'Allows observation of superficial tendon glide, thickening, or fluid during motion.',
            'Used at Yuitsu when clinically indicated during physiotherapy at no extra charge.',
          ],
        },
        therapeutic: {
          badge: 'TREATMENT MODALITY · ELECTRO',
          title: 'Therapeutic Electro-Ultrasound',
          points: [
            'A treatment device delivering acoustic energy for localized thermal or micro-mechanical effects.',
            'Aims to assist soft-tissue comfort and recovery, with no live imaging screen.',
            'Often paired alongside manual therapy or exercise in physical therapy clinics.',
          ],
        },
      },
      guidanceCards: [
        {
          num: '01',
          title: 'When It May Be Helpful',
          items: [
            'Suspected superficial tendon irritation (e.g., tennis elbow, Achilles, rotator cuff) or joint/bursal fluid.',
            'Checking whether tendon glide or impingement occurs during active movement.',
            'Providing an objective visual reference alongside functional tests when pacing rehab loads.',
          ],
        },
        {
          num: '02',
          title: 'When It May Not Be Needed',
          items: [
            'Straightforward muscle fatigue or postural neck/back stiffness already clarified by clinical examination.',
            'Cases where live imaging would not change immediate manual therapy or exercise selection.',
            'Never performed unnecessarily or as a mandatory add-on.',
          ],
        },
        {
          num: '03',
          title: 'Limitations & Referral Principles',
          items: [
            'Ultrasound cannot penetrate bone cortex, so it cannot evaluate spinal discs, deep menisci, cartilage, or bone marrow.',
            'Cannot replace medical diagnosis, X-rays, or MRI scans.',
            'If fracture, full-thickness tear, neurological deficit, or medical red flags are suspected, prompt medical referral is recommended.',
          ],
        },
      ],
    },
    sportsRehab: {
      chapter: '03 / Exercise × Physiotherapy',
      heading: 'Sports rehabilitation in TST,\ndesigned for every body.',
      subheading:
        'Inside our dedicated clinic exercise space, Registered Physiotherapists and Sports Therapists collaborate seamlessly—supporting competitive athletes, desk workers managing persistent pain, and older adults maintaining balance and strength.',
      audienceTags: [
        'Competitive & Recreational Athletes',
        'Desk Posture & Chronic Spine Pain',
        'Senior Strength & Balance Rehab',
        'Post-Operative Conditioning',
      ],
      cards: [
        {
          tag: 'Rehab Exercise Space',
          title: 'Dedicated 1-on-1 Rehab Zone',
          desc: 'Move beyond passive bed care into supervised resistance and motor-control training inside our studio once acute irritability settles.',
          image: IMAGES.rehabGym,
        },
        {
          tag: 'Myofascial Decompression',
          title: 'Dynamic Cupping',
          desc: 'Combines decompressive negative pressure with active joint motion to release restricted fascia and prepare tissue for loading.',
          image: IMAGES.dynamicCupping,
        },
        {
          tag: 'Functional Control',
          title: 'Dynamic Stability Training',
          desc: 'Rebuild joint control from foundational squats and single-leg balance to sport-specific stability under graded load.',
          image: IMAGES.stabilityTraining,
        },
      ],
    },
    team: {
      chapter: '04 / Clinical Team',
      heading: 'National-team experience,\nclear team collaboration.',
      subheading:
        'Bringing pitchside and clinical rigor from the HK Representative Football Team, HK Judo Team, and UK clubs to Tsim Sha Tsui.',
      credentialsLabel: 'Qualifications',
      fieldLabel: 'Team & Pitchside Experience',
      directWa: 'WhatsApp',
      divisionEyebrow: 'TEAM COLLABORATION · CLEAR ROLE DIVISION',
      divisionTitle:
        'Physiotherapists & Sports Therapists Working Together Around Your Recovery',
      roleDivision: [
        {
          num: '01',
          role: 'Physiotherapist',
          title: 'Clinical Assessment, Pain Care & Treatment Direction',
          desc: 'Responsible for clinical assessment and treatment—managing pain, injuries, and functional limitations and setting the overall treatment plan (with doctor referral as required in HK).',
        },
        {
          num: '02',
          role: 'Shared Rehab Progression',
          title: 'Coordinated Exercise Adjustment',
          desc: 'Exercise rehabilitation is collaboratively guided by both the Physiotherapist and Sports Therapist, adjusting load and drills according to your recovery progress.',
        },
        {
          num: '03',
          role: 'Sports Therapist',
          title: 'Functional Performance, Strength & Conditioning',
          desc: 'Focuses on movement performance and physical conditioning through strength, motor control, and functional training to help restore capacity and return to sport.',
        },
      ],
    },
    pricing: {
      chapter: '05 / Fees, Insurance & First Visit Flow',
      heading: 'Transparent single-session fees.\nNever any packages.',
      subheading:
        'Clear pricing upfront with zero hard-selling or prepaid packages. Your therapist explains your plan and expected arrangement before every session.',
      plans: [
        {
          id: 'physio',
          badge: 'Registered Physiotherapist',
          name: 'Physiotherapy',
          price: '$1,200',
          unit: 'HKD / Session',
          duration: 'Duration: approx. 45–60 mins',
          summary:
            'Includes clinical history & physical assessment, MSK ultrasound imaging when indicated, targeted treatment (manual therapy, myofascial release, dynamic cupping, acupuncture or modalities), and home exercises.',
          highlights: [
            'Approx. 45–60 mins one-on-one session',
            'MSK ultrasound & physical modalities included at no extra fee',
            'Pay-per-visit only — strictly no prepaid packages',
            'Official HK Registered Physiotherapist receipt provided',
          ],
          note: 'Note: Physiotherapy in HK generally requires a valid registered medical doctor referral letter. Message us on WhatsApp with questions.',
        },
        {
          id: 'sports-rehab',
          badge: 'Performance & Functional Rehab',
          name: 'Sports Rehab & Functional Training',
          price: '$700',
          unit: 'HKD / Session',
          duration: 'Duration: approx. 45–60 mins',
          summary:
            'Ideal once pain stabilizes to rebuild muscle strength, motor control, posture, and conditioning for daily activity or a safe return to sport.',
          highlights: [
            'Approx. 45–60 mins in clinic rehab exercise space',
            'Graded progression coordinated with your physiotherapy plan',
            'Pay-per-visit only — strictly no prepaid packages',
            'Practical movement coaching & home program alignment',
          ],
          note: 'Note: Coverage for sports rehabilitation & training varies by individual insurance policy terms.',
        },
      ],
      feeGuaranteesTitle: 'Confirmed Fees & Items Pending Clinic Confirmation',
      feeGuarantees: [
        { label: 'Physiotherapy (approx. 45–60 mins)', value: 'HK$1,200 / session' },
        { label: 'Sports Rehab & Functional Training (approx. 45–60 mins)', value: 'HK$700 / session' },
        { label: 'MSK Ultrasound & Modalities', value: 'No extra charge' },
        { label: 'Prepaid Packages', value: 'Strictly no packages (pay-per-visit)' },
        { label: 'Other Additional Items / Initial Assessment Diff (if any)', value: '[To be confirmed by clinic]' },
        { label: 'Accepted Payment Methods (e.g. Cash / FPS / Card)', value: '[To be confirmed by clinic]' },
      ],
    },
    insurance: {
      eyebrow: 'MEDICAL CARD & INSURANCE · THREE CLEAR SCENARIOS',
      title: 'Medical Cards, Claims & Official Receipts',
      sub: 'Below we clearly distinguish direct-billing medical cards, pay-and-claim reimbursement, and official receipts. Unconfirmed operational details are explicitly marked.',
      scenarios: [
        {
          num: '01',
          badge: 'Direct Settlement',
          title: 'Medical Card / Direct Billing',
          desc: 'Selected corporate medical cards or panel plans allow direct settlement with the insurer/network, with patients paying only any applicable co-pay or balance.',
          fields: [
            { k: 'Supported Insurers / Medical Panel List', v: '[To be confirmed by clinic] (Send card details on WhatsApp prior to booking)' },
            { k: 'Co-Pay / Pre-Authorization Requirements', v: '[To be confirmed by clinic]' },
          ],
        },
        {
          num: '02',
          badge: 'Pay & Claim',
          title: 'Pay First & Claim Reimbursement',
          desc: 'For personal, accident, or corporate plans without direct billing, pay the single-session fee at the clinic and submit our official receipt plus referral letter to your insurer.',
          fields: [
            { k: 'Accepted Payment Methods', v: '[To be confirmed by clinic]' },
            { k: 'Referral Letter & Policy Window Rules', v: 'Doctor referral generally needed; insurer validity details [To be confirmed by clinic]' },
          ],
        },
        {
          num: '03',
          badge: 'Claim Documentation',
          title: 'Official Receipt Provided',
          desc: 'After sessions with a HK Registered Physiotherapist, an official stamped receipt showing practitioner registration number, treatment date, and fee is issued.',
          fields: [
            { k: 'Receipt Format (Paper / Digital PDF)', v: '[To be confirmed by clinic]' },
            { k: 'Insurance Claim Form / Report Signing Fee (if any)', v: '[To be confirmed by clinic]' },
          ],
        },
      ],
    },
    firstVisit: {
      eyebrow: 'FIRST VISIT JOURNEY · 7 CLEAR STEPS',
      title: 'What to Expect on Your First Visit',
      sub: 'Our clinic receptionist replies personally on WhatsApp or phone to confirm appointment times, fees, and referral details before you arrive.',
      steps: [
        {
          num: '01',
          title: 'Inquiry & Booking',
          desc: 'Message us on WhatsApp or call; clinic staff reply personally to schedule your preferred time.',
        },
        {
          num: '02',
          title: 'Referral Letter Check',
          desc: 'Confirm whether a registered doctor referral letter is needed under HK rules or for your insurance claim.',
        },
        {
          num: '03',
          title: 'Clinical Assessment',
          desc: 'Detailed history intake alongside joint, muscle, and biomechanical movement screening.',
        },
        {
          num: '04',
          title: 'MSK Ultrasound (If Indicated)',
          desc: 'On-site dynamic soft-tissue imaging when helpful for superficial tendon/fluid clarity (no extra charge).',
        },
        {
          num: '05',
          title: 'Immediate Treatment',
          desc: 'Targeted hands-on therapy, myofascial release, dynamic cupping, acupuncture, or modalities as appropriate.',
        },
        {
          num: '06',
          title: 'Home Exercises',
          desc: 'Coached review of 2–4 safe home drills with clear form and safety precautions.',
        },
        {
          num: '07',
          title: 'Follow-Up Plan',
          desc: 'Discuss next review timing or transition into Sports Rehab ($700); pay-per-visit with no packages.',
        },
      ],
      policyLabel: 'Cancellation, Late Arrival & Rescheduling Policy',
      policyValue: '[To be confirmed by clinic] — Please notify clinic staff via WhatsApp ahead of time if you need to reschedule.',
    },
    events: {
      chapter: '07 / Media Interviews & Field Highlights',
      heading: 'On air and pitchside,\nsharing evidence-based care.',
      subheading:
        'Featuring invited media articles, Instagram educational reels, and Hong Kong representative team pitchside highlights.',
      interviewsEyebrow: 'MEDIA INTERVIEWS · ARTICLES & VIDEOS',
      interviewsTitle: 'Media Features & Interviews',
      interviewsSub: 'Click any card to open the external media feature or official Instagram reel.',
      articleBadge: 'Article',
      videoBadge: 'Video Feature',
      archiveTitle: 'More Archived Features & Interviews',
      photosEyebrow: 'FIELD & EVENT GALLERY · PITCHSIDE HIGHLIGHTS',
      photosTitle: 'National Team Coverage & Event Moments',
      photosSub: 'Authentic pitchside support for HK Football and HK Judo teams (hover to pause).',
    },
    faq: {
      chapter: '08 / Frequently Asked Questions',
      heading: 'Clear answers before\nyour first appointment.',
      subheading:
        'Everything new patients ask most—from Hong Kong doctor referrals and medical insurance receipts to confirmed single-session fees.',
      quickAskTitle: 'Have a specific question?',
      quickAskDesc: 'Message our clinic receptionist directly on WhatsApp for personal assistance before booking.',
      quickAskCta: 'WhatsApp Clinic Staff',
      items: [
        {
          q: 'Do I need a doctor’s referral letter for physiotherapy in Hong Kong?',
          a: 'Under Hong Kong physiotherapy registration rules, a valid referral letter from a registered medical practitioner is generally required for physiotherapy (requirements for Sports Rehab & Functional Training may vary). Specific validity details: [To be confirmed by clinic]. Message us on WhatsApp if you need guidance before booking.',
        },
        {
          q: 'What are your treatment fees and session duration? Do you sell packages?',
          a: 'We charge strictly per visit with zero packages: Physiotherapy is HK$1,200 per session and Sports Rehab & Functional Training is HK$700 per session, each lasting approx. 45–60 minutes. MSK ultrasound imaging and electro-physical modalities carry no extra fee. Accepted payment methods & any special-item fees: [To be confirmed by clinic].',
        },
        {
          q: 'Do you accept medical cards or issue receipts for insurance claims?',
          a: 'Yes—official receipts issued by HK Registered Physiotherapists are provided for reimbursement claims. For direct-billing medical cards, our confirmed list of supported insurers/panels is [To be confirmed by clinic]; send us your card on WhatsApp before visiting so our receptionist can check for you.',
        },
        {
          q: 'What happens during my first 45–60 minute visit?',
          a: 'Your appointment follows 7 clear steps: Booking inquiry & referral check → Clinical & biomechanical assessment → MSK Ultrasound if clinically indicated (no extra fee) → Immediate targeted relief treatment → Home exercise coaching → Collaborative follow-up planning.',
        },
        {
          q: 'What are your hours and rescheduling/cancellation policy?',
          a: 'We operate by appointment: Mon–Fri 12:00 PM – 9:00 PM and Saturday 10:00 AM – 3:00 PM (15:00). Sunday & Public Holiday hours: [To be confirmed by clinic]. Cancellation, late arrival, and rescheduling policy: [To be confirmed by clinic].',
        },
      ],
    },
    booking: {
      chapter: '09 / Tsim Sha Tsui Clinic & Booking',
      heading: 'Steps from K11 in TST,\neasy booking with our team.',
      subheading:
        'Located at 6/F, Yes & Right House, 1-3 Mody Road, Tsim Sha Tsui. Reach us via WhatsApp or phone—clinic staff reply personally without complicated online booking forms.',
      badgeHours: 'Mon–Fri 12–21 · Sat 10–15',
      addressLabel: 'Exact Clinic Address & Transit',
      addressLine1: '6/F, Yes & Right House, 1-3 Mody Road, Tsim Sha Tsui',
      addressLine2: 'Next to K11 Art Mall · ~2 min walk from MTR Tsim Sha Tsui Exit D2',
      hoursLabel: 'Opening Hours (By Appointment)',
      hoursRows: [
        { day: 'Monday – Friday', time: 'By Appointment · 12:00 PM – 9:00 PM' },
        { day: 'Saturday', time: 'By Appointment · 10:00 AM – 3:00 PM (15:00)' },
        { day: 'Sunday & Public Holidays', time: '[To be confirmed by clinic]' },
      ],
      mapTitle: 'Clinic Location Map (Yes & Right House, 1-3 Mody Rd, TST)',
      mapInteractEnable: 'Tap to Interact with Map',
      mapInteractHint: 'Scroll-safe mode enabled by default to avoid trapping page scrolling',
      mapInteractLock: 'Lock Map While Scrolling',
      mapsCta: 'Open Google Maps Directions',
      directCard: {
        eyebrow: 'SIMPLE WHATSAPP & PHONE BOOKING',
        title: 'Personal Receptionist Reply · Simple Booking',
        subtitle:
          'No automated intake forms. Message on WhatsApp or call our clinic directly—our receptionist answers personally regarding fees, referrals, and available slots.',
        bookCta: 'Book Assessment on WhatsApp',
        bookMsg:
          'Hello Yuitsu Physiotherapy! I would like to book an initial assessment. Could you share available appointment times?',
        inquireMsg:
          'Hello Yuitsu Physiotherapy! I would like to inquire about fees ($1,200 Physio / $700 Sports Rehab), referral letters, and medical card/insurance coverage.',
        qrTitle: 'Scan to Follow Instagram',
        qrDesc: 'Rehab exercise insights, MSK case notes & clinic updates',
        tiles: {
          whatsapp: {
            name: 'WhatsApp Inquiry',
            handle: '+852 9454 9211',
            caption: 'Fees · Referrals · Staff reply personally',
          },
          phone: {
            name: 'Call Clinic Hotline',
            handle: '+852 9454 9211',
            caption: 'Direct phone booking',
          },
          instagram: {
            name: 'Instagram',
            handle: '@YUITSU_PHYSIO',
            caption: 'Educational reels & updates',
          },
          facebook: {
            name: 'Facebook Search',
            handle: 'Yuitsu Physio',
            caption: 'Official Page URL [To be confirmed by clinic]',
          },
        },
      },
    },
    footer: {
      disclaimerBadge: 'General Medical Disclaimer (Draft · Pending Clinic Legal Review)',
      disclaimerShort:
        'Information on this website is for general public education and service introduction only and cannot replace an individual assessment or medical diagnosis by a registered physiotherapist or physician. Stop self-exercise immediately and contact a therapist or seek medical care if severe pain, numbness, weakness, dizziness, or unusual warning symptoms occur.',
      legalLinks: {
        disclaimer: 'Medical Disclaimer',
        privacy: 'Privacy Policy & Consent',
        terms: 'Terms of Use',
      },
      copyright:
        '© 2026 Yuitsu Spine & Sports Physiotherapy Centre. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
} as const
