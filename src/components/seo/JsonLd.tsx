'use client'

import { usePathname } from 'next/navigation'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/lib/constants'
import { METIER_TAGLINE, isMetierPage } from '@/lib/metiers'

export default function JsonLd() {
  // Les pages métier n'emploient pas les mots du reste du site, même ici (src/lib/metiers.ts).
  const description = isMetierPage(usePathname()) ? METIER_TAGLINE : SITE_DESCRIPTION
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/images/wordmark-appvise.png`,
        description,
        founder: {
          '@type': 'Person',
          name: 'Guillaume Occuly',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          availableLanguage: 'French',
        },
      },
      {
        '@type': 'LocalBusiness',
        name: SITE_NAME,
        url: SITE_URL,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'FR',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026') }}
    />
  )
}
