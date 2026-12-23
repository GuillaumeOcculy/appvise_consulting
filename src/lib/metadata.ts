import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

interface CreateMetadataParams {
  title: string
  description: string
  path: string
  // La page a sa propre image d'aperçu (`opengraph-image` dans son dossier) : on ne met pas
  // l'image générique, qui passerait devant.
  ownImage?: boolean
}

export function createMetadata({ title, description, path, ownImage = false }: CreateMetadataParams): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Appvise Consulting',
      type: 'website',
      ...(!ownImage && { images: [{ url: '/images/og-image.png', width: 1200, height: 630 }] }),
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}
