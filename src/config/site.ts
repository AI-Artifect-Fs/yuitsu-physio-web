const RAW_SITE_URL =
  (typeof import.meta !== 'undefined' &&
    import.meta.env &&
    typeof import.meta.env.VITE_SITE_URL === 'string' &&
    import.meta.env.VITE_SITE_URL.trim().replace(/\/+$/, '')) ||
  ''

export const SITE_URL = RAW_SITE_URL

/**
 * Returns the configured custom domain URL if set, otherwise derives dynamically
 * from the active browser location so no GitHub Pages URL is ever hardcoded.
 */
export function getRuntimeCanonicalUrl(): string {
  if (SITE_URL) return `${SITE_URL}/`
  if (typeof window !== 'undefined' && window.location) {
    return `${window.location.origin}${window.location.pathname}`
  }
  return '/'
}

export function buildClinicStructuredData(canonicalUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['MedicalClinic', 'LocalBusiness'],
    '@id': `${canonicalUrl}#clinic`,
    name: '夕一脊椎及運動物理治療中心 Yuitsu Spine & Sports Physiotherapy Centre',
    alternateName: [
      '夕一物理治療',
      'Yuitsu Physiotherapy',
      'Yuitsu Spine & Sports Physiotherapy Centre',
    ],
    url: canonicalUrl,
    telephone: '+852 9454 9211',
    priceRange: 'HK$700 - HK$1,200',
    currenciesAccepted: 'HKD',
    medicalSpecialty: 'Physiotherapy',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '6/F, Yes & Right House, 1-3 Mody Road',
      addressLocality: 'Tsim Sha Tsui',
      addressRegion: 'Kowloon',
      addressCountry: 'HK',
    },
    areaServed: {
      '@type': 'City',
      name: 'Hong Kong',
    },
    // Clinic opening hours: Mon-Fri 12:00-21:00, Sat 10:00-15:00; closed Sundays & public holidays
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '12:00',
        closes: '21:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '15:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/yuitsu_physio/',
      'https://www.facebook.com/p/%E5%A4%95%E4%B8%80%E7%89%A9%E7%90%86%E6%B2%BB%E7%99%82-Yuitsu-Physio-100087416420884/',
    ],
  }
}
