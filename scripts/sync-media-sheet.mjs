import { mkdir, readdir, unlink, writeFile } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = resolve(__dirname, '..')
const OUTPUT_JSON = resolve(ROOT_DIR, 'src/data/mediaSynced.json')
const COVERS_DIR = resolve(ROOT_DIR, 'public/media-covers')

const DEFAULT_SHEET_CSV_URL =
  'https://docs.google.com/spreadsheets/d/12U9FJQVgouJMbggxbYW6vC8qQYNbmOl4S0saIPJ0-uw/export?format=csv'

const SHEET_CSV_URL = (process.env.MEDIA_SHEET_CSV_URL || DEFAULT_SHEET_CSV_URL).trim()

const BLOCKED_TITLES = new Set([
  'instagram',
  'login • instagram',
  'log in to instagram',
  'just a moment...',
  'attention required!',
  'access denied',
  '403 forbidden',
  'page not found',
  'robot or human?',
])

/**
 * Curated bilingual English equivalents & clean titles for confirmed media items
 * so switching the site to English never leaks untranslated Chinese paragraphs.
 */
const BILINGUAL_MEDIA_OVERRIDES = {
  'https://www.instagram.com/share/QL4fWZM4t': {
    titleZh: 'HoyTV 專訪｜EP1 Part 2：匹克球肌肉痠痛與 Stick Mobility 伸展兩式',
    titleEn: 'HoyTV Interview · EP1 Part 2: Pickleball Muscle Soreness & Two Stick Mobility Stretches',
    summaryZh:
      '應 HOY TV《Be+》邀請接受專訪，示範打匹克球引致肌肉繃緊時可採用的兩式 Stick Mobility 筋膜伸展動作與注意事項。',
    summaryEn:
      'Featured on HOY TV Be+: demonstrating two practical Stick Mobility exercises and safety cues for muscle tightness after pickleball.',
    outletEn: 'Instagram · HOY TV',
  },
  'https://www.instagram.com/share/IBYe3xeZs': {
    titleZh: 'HoyTV 專訪｜EP1 Part 1：甚麼是筋膜伸展棍 Stick Mobility？',
    titleEn: 'HoyTV Interview · EP1 Part 1: What Is Stick Mobility Training?',
    summaryZh:
      '應 HOY TV《Be+》邀請介紹筋膜伸展棍（Stick Mobility）的原理及應用概念，如何配合槓桿支撐練習活動度與肌力控制。',
    summaryEn:
      'Featured on HOY TV Be+: introducing Stick Mobility principles and how leverage-assisted drills support joint mobility and motor control.',
    outletEn: 'Instagram · HOY TV',
  },
  'https://www.stheadline.com/exercise/3551447/%E6%97%A5%E6%9C%AC%E6%89%81%E5%B9%B3%E8%B6%B3%E6%95%91%E6%98%9F%E9%9E%8B%E5%A2%8A%E6%97%A5%E8%B5%B0%E8%90%AC%E6%AD%A5%E4%B9%9F%E4%B8%8D%E7%B4%AF-%E7%89%A9%E7%90%86%E6%B2%BB%E7%99%82%E5%B8%AB%E9%95%B7%E6%9C%9F%E4%BE%9D%E8%B3%B4%E6%9C%83%E4%BB%A4%E8%B6%B3%E9%83%A8%E8%82%8C%E8%82%89%E8%AE%8A%E6%87%B6': {
    titleZh: '星島頭條專訪｜日本「扁平足救星」鞋墊日走萬步也不累？物理治療師解析長期依賴影響',
    titleEn: 'Sing Tao Headline · Physiotherapist Perspective on Arch-Support Insoles for Flat Feet',
    summaryZh:
      '受訪解析市面足弓支撐鞋墊的適用情況及局限，說明鞋墊雖能暫時輔助承托足弓，但不宜單靠鞋墊而忽略足部內在肌群訓練。',
    summaryEn:
      'Physiotherapy commentary in Sing Tao Headline explaining when arch-support insoles may assist comfort, and why intrinsic foot muscle conditioning still matters.',
    outletEn: 'Sing Tao Headline',
  },
  'https://onetwohk.net/2025/12/22/dennis-physio/': {
    titleZh: '盧浩鏘（Dennis）：由單打獨鬥到團隊作戰，物理治療師見證港隊醫療變化',
    titleEn: 'OneTwo.hk Feature · Dennis Lo on Hong Kong Football Squad Medical Evolution',
    summaryZh:
      '盧浩鏘（Dennis）於專訪分享自 2018 年擔任港隊隨隊物理治療師以來的經歷，見證代表隊醫療逐步發展為醫生、物理治療師及運動按摩師跨專業協作模式。',
    summaryEn:
      'Team physiotherapist Dennis Lo reflects on joining Hong Kong representative squads since 2018 and the evolution into integrated multidisciplinary matchday support.',
    outletEn: 'OneTwo.hk',
  },
  'https://ol.mingpao.com/ldy/cultureleisure/culture/20240806/1722879937200/%E7%89%A9%E7%90%86%E6%B2%BB%E7%99%82%E5%B8%AB%E7%9B%A7%E6%B5%A9%E9%8F%98-%E9%9A%A8%E7%8E%8B%E5%98%89%E8%8E%89%E5%87%BA%E6%88%B0%E5%B7%B4%E5%A5%A7%E5%A3%93%E5%8A%9B%E5%B7%A8%E5%A4%A7': {
    titleZh: '明報專訪｜物理治療師盧浩鏘：隨港隊柔道代表王嘉莉出戰巴黎奧運背後壓力與經歷',
    titleEn: 'Ming Pao Interview · Physiotherapist Dennis Lo Supporting HK Judoka Wong Ka Lee at Paris Olympics',
    summaryZh:
      '《明報》人物專訪回顧盧浩鏘自甲組、港超聯起步至成為香港代表隊物理治療師，並隨港隊柔道代表王嘉莉出戰巴黎奧運期間的備戰及場邊保障歷程。',
    summaryEn:
      'Ming Pao feature tracing Dennis Lo’s clinical journey from local clubs to Hong Kong national squads, including sideline support at the Paris Olympic Games.',
    outletEn: 'Ming Pao',
  },
}

function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let inQuotes = false

  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    const next = text[i + 1]

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"'
        i++
      } else if (ch === '"') {
        inQuotes = false
      } else {
        cell += ch
      }
      continue
    }

    if (ch === '"') {
      inQuotes = true
    } else if (ch === ',') {
      row.push(cell.trim())
      cell = ''
    } else if (ch === '\r' && next === '\n') {
      row.push(cell.trim())
      if (row.some((c) => c !== '')) rows.push(row)
      row = []
      cell = ''
      i++
    } else if (ch === '\n' || ch === '\r') {
      row.push(cell.trim())
      if (row.some((c) => c !== '')) rows.push(row)
      row = []
      cell = ''
    } else {
      cell += ch
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim())
    if (row.some((c) => c !== '')) rows.push(row)
  }
  return rows
}

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_, dec) => {
      const cp = Number(dec)
      return cp <= 0x10ffff ? String.fromCodePoint(cp) : _
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const cp = parseInt(hex, 16)
      return cp <= 0x10ffff ? String.fromCodePoint(cp) : _
    })
    .trim()
}

function cleanTitle(rawTitle = '') {
  return rawTitle
    .replace(/\s*-\s*\d{8}\s*-\s*CULTURE\s*&\s*LEISURE\s*-\s*明報.*$/i, '')
    .replace(/\s*\|\s*星島頭條.*$/i, '')
    .replace(/\s*-\s*OneTwo\.hk.*$/i, '')
    .trim()
}

function cleanFetchedDescription(desc = '') {
  const igMatch = desc.match(/^\d+\s+likes?,\s+\d+\s+comments?\s+-\s+[^:]+:\s*"?([\s\S]*?)"?\.?$/i)
  let cleaned = igMatch ? igMatch[1].trim() : desc.trim()
  cleaned = cleaned
    .replace(/^【[^】]{2,10}】\s*/g, '')
    .replace(/#\S+/g, '')
    .replace(/\n{2,}/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  // Truncate cleanly at sentence boundary if overly long (> 150 chars), never cutting mid-word
  if (cleaned.length > 165) {
    const slice = cleaned.slice(0, 165)
    const lastPunct = Math.max(
      slice.lastIndexOf('。'),
      slice.lastIndexOf('！'),
      slice.lastIndexOf('？'),
      slice.lastIndexOf('. '),
    )
    if (lastPunct >= 75) {
      return slice.slice(0, lastPunct + 1).trim()
    }
    return `${slice.trim()}…`
  }
  return cleaned
}

function extractMeta(html, keys) {
  const metaTags = html.match(/<meta\b[^>]*>/gi) || []
  for (const tag of metaTags) {
    const propMatch = tag.match(/(?:property|name)\s*=\s*["']([^"']+)["']/i)
    if (!propMatch) continue
    const prop = propMatch[1].toLowerCase()
    if (!keys.includes(prop)) continue
    const contentMatch = tag.match(/content\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    const val = decodeHtmlEntities(contentMatch?.[1] ?? contentMatch?.[2] ?? '')
    if (val) return val
  }
  return ''
}

function extractTitleTag(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)
  return m ? decodeHtmlEntities(m[1].replace(/\s+/g, ' ')) : ''
}

function isUsableTitle(title) {
  if (!title) return false
  const norm = title.trim().toLowerCase()
  if (norm.length < 2) return false
  return !BLOCKED_TITLES.has(norm)
}

async function fetchPageMetadata(targetUrl) {
  const userAgents = [
    'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  ]

  let best = { title: '', description: '', image: '', siteName: '' }

  for (const ua of userAgents) {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 12000)
      const res = await fetch(targetUrl, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent': ua,
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'zh-HK,zh-TW;q=0.9,en-US;q=0.8,en;q=0.7',
        },
      })
      clearTimeout(timer)
      if (!res.ok) continue

      const contentType = res.headers.get('content-type') || ''
      if (!contentType.includes('text/html') && !contentType.includes('application/xhtml')) continue

      const html = await res.text()
      const rawTitle =
        extractMeta(html, ['og:title', 'twitter:title']) || extractTitleTag(html)
      const rawDesc = extractMeta(html, [
        'og:description',
        'twitter:description',
        'description',
      ])
      const rawImage = extractMeta(html, ['og:image:secure_url', 'og:image', 'twitter:image'])
      const siteName = extractMeta(html, ['og:site_name'])

      if (!best.title && isUsableTitle(rawTitle)) best.title = cleanTitle(rawTitle)
      if (!best.description && rawDesc && !BLOCKED_TITLES.has(rawDesc.toLowerCase())) {
        best.description = cleanFetchedDescription(rawDesc)
      }
      if (!best.image && rawImage && /^https?:\/\//i.test(rawImage)) {
        best.image = rawImage
      }
      if (!best.siteName && siteName) best.siteName = siteName

      if (best.title && best.image) break
    } catch {
      // Try next UA or fall back gracefully
    }
  }

  return best
}

function expandCoverCandidates(imageUrl) {
  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) return []
  const driveIdMatch =
    imageUrl.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i) ||
    imageUrl.match(/drive\.google\.com\/open\?id=([a-zA-Z0-9_-]+)/i) ||
    imageUrl.match(/drive\.google\.com\/uc\?(?:[^#]*&)?id=([a-zA-Z0-9_-]+)/i)

  if (driveIdMatch?.[1]) {
    const id = driveIdMatch[1]
    return [
      `https://drive.google.com/uc?export=download&id=${id}`,
      `https://lh3.googleusercontent.com/d/${id}=w1600`,
    ]
  }
  return [imageUrl]
}

async function downloadCoverImage(imageUrl, fileBaseName, existingFiles) {
  const candidates = expandCoverCandidates(imageUrl)
  for (const candidate of candidates) {
    try {
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), 12000)
      const res = await fetch(candidate, {
        redirect: 'follow',
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        },
      })
      clearTimeout(timer)
      if (!res.ok) continue

      const contentType = (res.headers.get('content-type') || '').toLowerCase()
      if (!contentType.startsWith('image/')) continue

      let ext = 'jpg'
      if (contentType.includes('png')) ext = 'png'
      else if (contentType.includes('webp')) ext = 'webp'
      else if (contentType.includes('jpeg') || contentType.includes('jpg')) ext = 'jpg'

      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length < 1500) continue

      await mkdir(COVERS_DIR, { recursive: true })
      const filename = `${fileBaseName}.${ext}`
      await writeFile(resolve(COVERS_DIR, filename), buf)
      return `./media-covers/${filename}`
    } catch {
      // Try next candidate
    }
  }

  // Fallback: preserve already-cached cover image for this slot if network/remote temporarily failed
  const cached = existingFiles.find((f) => f.startsWith(`${fileBaseName}.`))
  return cached ? `./media-covers/${cached}` : ''
}

function classifyType(rawType, url) {
  const t = (rawType || '').toLowerCase()
  if (
    t.includes('video') ||
    t.includes('ig') ||
    t.includes('影片') ||
    t.includes('短片') ||
    t.includes('reel')
  ) {
    return 'video'
  }
  if (t.includes('article') || t.includes('報道') || t.includes('新聞') || t.includes('專欄')) {
    return 'article'
  }
  if (/youtube\.com|youtu\.be|vimeo\.com|instagram\.com\/reel/i.test(url)) {
    return 'video'
  }
  return 'article'
}

function isPublishedStatus(rawStatus) {
  const s = (rawStatus || '').trim().toLowerCase()
  if (!s) return true
  if (
    s === '草稿' ||
    s === 'draft' ||
    s === '隱藏' ||
    s === 'hidden' ||
    s === '停用' ||
    s === 'false' ||
    s === 'no' ||
    s === '否'
  ) {
    return false
  }
  return true
}

function padIndex(rawIndex, fallbackNum) {
  const cleaned = (rawIndex || '').trim()
  if (/^\d+$/.test(cleaned)) return cleaned.padStart(2, '0')
  if (cleaned) return cleaned
  return String(fallbackNum).padStart(2, '0')
}

function containsCjk(text = '') {
  return /[\u4e00-\u9fff]/.test(text)
}

async function main() {
  console.log(`Fetching Google Sheet CSV: ${SHEET_CSV_URL}`)
  const res = await fetch(SHEET_CSV_URL, { redirect: 'follow' })
  if (!res.ok) {
    throw new Error(`Failed to fetch Google Sheet CSV (${res.status})`)
  }
  const csvText = await res.text()
  const rows = parseCsv(csvText)
  if (rows.length < 2) {
    throw new Error('Google Sheet CSV has no data rows')
  }

  const [, ...dataRows] = rows
  const col = (row, idx) => (row[idx] || '').trim()

  const publishedRows = dataRows.filter((row) => isPublishedStatus(col(row, 3)))
  console.log(`Found ${publishedRows.length} published row(s) out of ${dataRows.length} total row(s).`)

  await mkdir(COVERS_DIR, { recursive: true })
  const existingCoverFiles = await readdir(COVERS_DIR).catch(() => [])
  const usedCoverFiles = new Set()
  const seenUrls = new Set()
  const items = []

  for (let i = 0; i < publishedRows.length; i++) {
    const row = publishedRows[i]
    const index = padIndex(col(row, 0), i + 1)
    const type = classifyType(col(row, 1), col(row, 2))
    const url = col(row, 2)
    const date = col(row, 4) || new Date().toISOString().slice(0, 7).replace('-', '.')
    const customOutlet = col(row, 5)
    const customTitle = col(row, 6)
    const customSummary = col(row, 7)
    const customCover = col(row, 8)
    const customTitleEn = col(row, 9)
    const customSummaryEn = col(row, 10)

    if (!/^https?:\/\//i.test(url)) continue
    const normUrlKey = url.replace(/\/+$/, '')
    if (seenUrls.has(normUrlKey)) continue
    seenUrls.add(normUrlKey)

    const fetched = await fetchPageMetadata(url)
    const coverCandidate = customCover || fetched.image
    const localCover = await downloadCoverImage(coverCandidate, `media-${index}`, existingCoverFiles)
    if (localCover) {
      usedCoverFiles.add(localCover.replace('./media-covers/', ''))
    }

    const override = BILINGUAL_MEDIA_OVERRIDES[url]
    const isVideo = type === 'video'

    const outletZh =
      customOutlet || fetched.siteName || (isVideo ? `專題影片 · ${index}` : `媒體報道 · ${index}`)
    const outletEn =
      override?.outletEn ||
      (!containsCjk(outletZh) ? outletZh : isVideo ? `Video Feature · ${index}` : `Media Feature · ${index}`)

    const rawTitleZh =
      customTitle ||
      override?.titleZh ||
      fetched.title ||
      (isVideo ? `夕一物理治療專訪影片 ${index}` : `夕一物理治療媒體報道 ${index}`)
    const titleZh = cleanTitle(rawTitleZh)

    const rawTitleEn =
      customTitleEn ||
      override?.titleEn ||
      (!containsCjk(titleZh)
        ? titleZh
        : isVideo
          ? `Yuitsu Physiotherapy Interview Video (${outletEn} · ${date})`
          : `Yuitsu Physiotherapy Media Feature (${outletEn} · ${date})`)

    const summaryZh =
      customSummary ||
      override?.summaryZh ||
      fetched.description ||
      (isVideo
        ? '點擊卡片前往觀看相關專訪或復康主題影片完整內容。'
        : '點擊卡片前往原報道網站瀏覽完整專訪及文字內容。')

    const summaryEn =
      customSummaryEn ||
      override?.summaryEn ||
      (!containsCjk(summaryZh)
        ? summaryZh
        : `Chinese-language ${isVideo ? 'video feature' : 'media article'} published on ${outletEn} (${date}). Open the card link to view the original item.`)

    items.push({
      id: `media-${index}`,
      index,
      type,
      url,
      coverImage: localCover || undefined,
      outlet: { zh: outletZh, en: outletEn },
      date,
      title: { zh: titleZh, en: rawTitleEn },
      summary: { zh: summaryZh, en: summaryEn },
      ctaLabel: {
        zh: isVideo ? '前往觀看影片' : '前往閱讀報道',
        en: isVideo ? 'Watch Video' : 'Read Article',
      },
    })
  }

  // Sort newest first (by date descending, then index descending)
  items.sort((a, b) => {
    const dateCmp = b.date.localeCompare(a.date)
    if (dateCmp !== 0) return dateCmp
    return b.index.localeCompare(a.index, undefined, { numeric: true })
  })

  try {
    const existing = await readdir(COVERS_DIR)
    for (const file of existing) {
      if (!usedCoverFiles.has(file)) {
        await unlink(resolve(COVERS_DIR, file))
      }
    }
  } catch {
    // Ignore cleanup errors
  }

  await writeFile(OUTPUT_JSON, JSON.stringify(items, null, 2) + '\n', 'utf8')
  console.log(`Wrote ${items.length} synced media item(s) to ${OUTPUT_JSON}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
