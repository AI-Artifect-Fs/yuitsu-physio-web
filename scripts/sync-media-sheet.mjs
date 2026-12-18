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

function cleanFetchedDescription(desc = '') {
  // Strip Instagram's "23 likes, 2 comments - user on Date : \"...\"" wrapper if present
  const igMatch = desc.match(/^\d+\s+likes?,\s+\d+\s+comments?\s+-\s+[^:]+:\s*"?([\s\S]*?)"?\.?$/i)
  const cleaned = igMatch ? igMatch[1].trim() : desc.trim()
  return cleaned.replace(/\n{3,}/g, '\n\n')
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

      if (!best.title && isUsableTitle(rawTitle)) best.title = rawTitle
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

async function downloadCoverImage(imageUrl, fileBaseName) {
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
      if (buf.length < 1500) continue // Skip tiny tracking pixels

      await mkdir(COVERS_DIR, { recursive: true })
      const filename = `${fileBaseName}.${ext}`
      await writeFile(resolve(COVERS_DIR, filename), buf)
      return `./media-covers/${filename}`
    } catch {
      // Try next candidate
    }
  }
  return ''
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

  const [headers, ...dataRows] = rows
  const col = (row, idx) => (row[idx] || '').trim()

  const publishedRows = dataRows.filter((row) => isPublishedStatus(col(row, 3)))
  console.log(`Found ${publishedRows.length} published row(s) out of ${dataRows.length} total row(s).`)

  await mkdir(COVERS_DIR, { recursive: true })
  const usedCoverFiles = new Set()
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

    if (!/^https?:\/\//i.test(url)) continue

    const fetched = await fetchPageMetadata(url)
    const coverCandidate = customCover || fetched.image
    const localCover = await downloadCoverImage(coverCandidate, `media-${index}`)
    if (localCover) {
      usedCoverFiles.add(localCover.replace('./media-covers/', ''))
    }

    const isVideo = type === 'video'
    const outletZh = customOutlet || fetched.siteName || (isVideo ? `專題影片 · ${index}` : `媒體報道 · ${index}`)
    const outletEn = customOutlet || fetched.siteName || (isVideo ? `Video Feature · ${index}` : `Media Article · ${index}`)

    const titleZh =
      customTitle ||
      fetched.title ||
      (isVideo ? `夕一物理治療精選影片 ${index}` : `夕一物理治療精選分享 ${index}`)
    const titleEn =
      customTitle ||
      fetched.title ||
      (isVideo ? `Yuitsu Physiotherapy Video Feature ${index}` : `Yuitsu Physiotherapy Feature ${index}`)

    const summaryZh =
      customSummary ||
      fetched.description ||
      (isVideo
        ? '點擊卡片將直接前往相關影片或官方 Instagram 觀看完整內容。'
        : '點擊卡片將直接前往相關報道網站或官方 Instagram 瀏覽全文詳情。')
    const summaryEn =
      customSummary ||
      fetched.description ||
      (isVideo
        ? 'Click this card to watch the featured video or Instagram reel directly in a new tab.'
        : 'Click this card to open the featured article or Instagram post directly in a new tab.')

    items.push({
      id: `media-${index}`,
      index,
      type,
      url,
      coverImage: localCover || undefined,
      outlet: { zh: outletZh, en: outletEn },
      date,
      title: { zh: titleZh, en: titleEn },
      summary: { zh: summaryZh, en: summaryEn },
      ctaLabel: {
        zh: isVideo ? '前往觀看影片' : '前往閱讀報道',
        en: isVideo ? 'Watch Video' : 'Read Article',
      },
    })
  }

  // Sort newest first (by date descending, then index descending) so newly added rows populate featured slots 01 & 02
  items.sort((a, b) => {
    const dateCmp = b.date.localeCompare(a.date)
    if (dateCmp !== 0) return dateCmp
    return b.index.localeCompare(a.index, undefined, { numeric: true })
  })

  // Clean up stale cover files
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
