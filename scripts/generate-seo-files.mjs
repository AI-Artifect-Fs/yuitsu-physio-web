import { readFile, writeFile, readdir } from 'node:fs/promises'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = resolve(__dirname, '..')
const DIST_DIR = resolve(ROOT_DIR, 'dist')

const RAW_SITE_URL = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '')

async function findOgImageAsset() {
  try {
    const assetsDir = resolve(DIST_DIR, 'assets')
    const files = await readdir(assetsDir)
    const reception = files.find((f) => /^clinic-reception-.*\.(webp|jpg|png)$/i.test(f))
    return reception ? `assets/${reception}` : ''
  } catch {
    return ''
  }
}

async function main() {
  const robotsLines = ['User-agent: *', 'Allow: /']
  if (RAW_SITE_URL) {
    robotsLines.push(`Sitemap: ${RAW_SITE_URL}/sitemap.xml`)
  } else {
    robotsLines.push(
      '# Set VITE_SITE_URL (e.g. https://www.yuitsuphysio.com) before building to emit Sitemap URL',
    )
  }
  await writeFile(resolve(DIST_DIR, 'robots.txt'), robotsLines.join('\n') + '\n', 'utf8')

  if (!RAW_SITE_URL) {
    console.log('SEO postbuild: generated dist/robots.txt (VITE_SITE_URL unset; skipped hardcoded domain tags & sitemap.xml).')
    return
  }

  const today = new Date().toISOString().slice(0, 10)
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${RAW_SITE_URL}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
  await writeFile(resolve(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  const indexPath = resolve(DIST_DIR, 'index.html')
  let html = await readFile(indexPath, 'utf8')
  const ogImageRel = await findOgImageAsset()
  const injectedTags = [
    `    <link rel="canonical" href="${RAW_SITE_URL}/" />`,
    `    <meta property="og:url" content="${RAW_SITE_URL}/" />`,
    ...(ogImageRel ? [`    <meta property="og:image" content="${RAW_SITE_URL}/${ogImageRel}" />`] : []),
  ].join('\n')

  if (!html.includes('rel="canonical"')) {
    html = html.replace('</head>', `${injectedTags}\n  </head>`)
    await writeFile(indexPath, html, 'utf8')
  }

  console.log(`SEO postbuild: generated dist/robots.txt, dist/sitemap.xml, and canonical meta for ${RAW_SITE_URL}.`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
