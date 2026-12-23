import createMDX from '@next/mdx'
import type { NextConfig } from 'next'
import { MERGED_PAGES, REDIRECTED_CASE_SLUGS } from './src/lib/constants'

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // PostHog passe par le domaine du site (src/lib/posthog.ts) : /ingest renvoie
  // vers les serveurs européens de PostHog.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: '/ingest/static/:path*', destination: 'https://eu-assets.i.posthog.com/static/:path*' },
      { source: '/ingest/:path*', destination: 'https://eu.i.posthog.com/:path*' },
    ]
  },
  // Cas clients non publiables : on conserve les pages (.mdx) mais on redirige en 301
  // permanent vers l'accueil. Le redirect intercepte la route statique avant le rendu.
  // Même principe pour les pages métier regroupées dans la page commune.
  async redirects() {
    return [
      ...REDIRECTED_CASE_SLUGS.map((slug) => ({
        source: `/cas-clients/${slug}`,
        destination: '/',
        statusCode: 301 as const,
      })),
      ...MERGED_PAGES.map((source) => ({
        source,
        destination: '/site-sur-mesure',
        statusCode: 301 as const,
      })),
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://tally.so https://connect.facebook.net https://eu-assets.i.posthog.com",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self'",
              "img-src 'self' data: https:",
              "connect-src 'self' https://vitals.vercel-insights.com https://connect.facebook.net https://www.facebook.com https://eu.i.posthog.com https://eu.posthog.com",
              "worker-src 'self' blob:",
              "frame-src 'self' https://tally.so https://zcal.co",
            ].join('; '),
          },
        ],
      },
    ]
  },
}

const withMDX = createMDX({
  options: {
    remarkPlugins: [['remark-frontmatter' as never]],
  },
})

export default withMDX(nextConfig)
