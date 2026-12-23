// PostHog (région Europe). La clé du projet n'est pas secrète : elle part dans le
// navigateur de chaque visiteur. NEXT_PUBLIC_POSTHOG_KEY la remplace si besoin.
export const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY || ''

// Les événements passent par le domaine du site (/ingest, voir next.config.ts) :
// moins bloqués par les bloqueurs de publicité, et la CSP reste sur 'self'.
export const POSTHOG_API_HOST = '/ingest'
export const POSTHOG_UI_HOST = 'https://eu.posthog.com'

// Seul le vrai site envoie des données : ni le serveur local, ni les versions
// d'essai de Vercel ne se mélangent aux statistiques.
export function isProductionSite(hostname: string): boolean {
  return hostname === 'appvise-consulting.com' || hostname.endsWith('.appvise-consulting.com')
}
