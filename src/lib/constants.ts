export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.appvise-consulting.com'
export const TALLY_QUIZ_URL = process.env.NEXT_PUBLIC_TALLY_QUIZ_URL ?? 'https://tally.so/r/7RXkg6'
// Version "embed" (iframe) du quiz, dérivée de l'URL publique du formulaire.
export const TALLY_QUIZ_EMBED_URL =
  process.env.NEXT_PUBLIC_TALLY_QUIZ_EMBED_URL ??
  TALLY_QUIZ_URL.replace('/r/', '/embed/') +
    (TALLY_QUIZ_URL.includes('?') ? '&' : '?') +
    'alignLeft=1&hideTitle=1&transparentBackground=1'
// Lien de réservation Zcal. Ce doit être un lien d'invitation (zcal.co/i/…) : l'adresse
// publique du profil (zcal.co/<compte>/<événement>) répond « X-Frame-Options: DENY » et
// ne s'affiche donc jamais dans une iframe.
export const ZCAL_URL = process.env.NEXT_PUBLIC_ZCAL_URL ?? ''
// Version « embed » (iframe) du calendrier, dérivée du lien de réservation. `embedType=inline`
// est le mode du script d'intégration officiel de Zcal : la page annonce sa hauteur au site,
// qui ajuste le cadre (voir EmbedWrapper, `autoResizeOrigin`).
export const ZCAL_EMBED_URL =
  !ZCAL_URL || ZCAL_URL.includes('embed=')
    ? ZCAL_URL
    : ZCAL_URL + (ZCAL_URL.includes('?') ? '&' : '?') + 'embed=1&embedType=inline'
export const ZCAL_ORIGIN = 'https://zcal.co'
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? ''
export const SITE_NAME = 'Appvise Consulting'
export const SITE_DESCRIPTION = 'Intégrateur IA & automatisation pour indépendants et dirigeants'
export const LINKEDIN_URL = process.env.NEXT_PUBLIC_LINKEDIN_URL ?? ''
export const YOUTUBE_URL = process.env.NEXT_PUBLIC_YOUTUBE_URL ?? ''
export const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? 'https://www.instagram.com/guillaumeocculy/'
export const TIKTOK_URL = process.env.NEXT_PUBLIC_TIKTOK_URL ?? 'https://www.tiktok.com/@guillaume_occuly'

// Cas clients non publiables : pages conservées (fichiers .mdx non supprimés) mais
// redirigées en 301 vers l'accueil et exclues du listing /cas-clients + du sitemap.
export const REDIRECTED_CASE_SLUGS = ['addotour-229', 'mhd-assur', 'sidecare'] as const

// Pages métier regroupées dans /site-sur-mesure (demande de Guillaume, 23/12/2026) : fichiers
// conservés, mais leurs adresses y mènent en 301. Hors du sitemap et du pied de page.
export const MERGED_PAGES = ['/geometres', '/expertise-comptable'] as const
