import createMDX from '@next/mdx'
import type { NextConfig } from 'next'
import { REDIRECTED_CASE_SLUGS } from './src/lib/constants'

// Proxy PostHog through /ingest to the region in NEXT_PUBLIC_POSTHOG_HOST: us.i.posthog.com or eu.i.posthog.com
const posthogApiHost = new URL(
  process.env.NEXT_PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com'
).hostname
const posthogAssetHost = posthogApiHost.replace('.i.posthog.com', '-assets.i.posthog.com')

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      {
        source: '/ingest/static/:path*',
        destination: `https://${posthogAssetHost}/static/:path*`,
      },
      {
        source: '/ingest/array/:path*',
        destination: `https://${posthogAssetHost}/array/:path*`,
      },
      {
        source: '/ingest/:path*',
        destination: `https://${posthogApiHost}/:path*`,
      },
    ]
  },
  // Cas clients non publiables : on conserve les pages (.mdx) mais on redirige en 301
  // permanent vers l'accueil. Le redirect intercepte la route statique avant le rendu.
  async redirects() {
    return REDIRECTED_CASE_SLUGS.map((slug) => ({
      source: `/cas-clients/${slug}`,
      destination: '/',
      statusCode: 301,
    }))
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
              "script-src 'self' 'unsafe-inline' https://tally.so https://connect.facebook.net https://va.vercel-scripts.com",
              "style-src 'self' 'unsafe-inline'",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https:",
              "connect-src 'self' https://vitals.vercel-insights.com https://connect.facebook.net https://www.facebook.com",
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
