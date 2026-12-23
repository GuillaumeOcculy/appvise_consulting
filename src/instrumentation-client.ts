import posthog from 'posthog-js'
import { POSTHOG_API_HOST, POSTHOG_KEY, POSTHOG_UI_HOST, isProductionSite } from '@/lib/posthog'

// PostHog démarre avant que la page devienne interactive (fichier lu par Next.js).
// Pages vues à chaque navigation, clics, cartes de chaleur et enregistrements de
// sessions (champs de saisie masqués). Les enregistrements s'activent aussi dans
// les réglages du projet PostHog.
if (POSTHOG_KEY && isProductionSite(window.location.hostname)) {
  try {
    posthog.init(POSTHOG_KEY, {
      api_host: POSTHOG_API_HOST,
      ui_host: POSTHOG_UI_HOST,
      defaults: '2026-08-30',
      enable_heatmaps: true,
      session_recording: { maskAllInputs: true },
    })

    // Clics vers la prise de rendez-vous et le quiz, avec la page et le texte du
    // bouton : un événement nommé, plus simple à compter que les clics bruts.
    document.addEventListener(
      'click',
      (event) => {
        const link = (event.target as Element | null)?.closest?.('a[href]')
        if (!link) return
        const href = link.getAttribute('href') || ''
        const name = href.startsWith('/rendez-vous') ? 'clic_reservation' : href.startsWith('/quiz') ? 'clic_quiz' : null
        if (!name) return
        posthog.capture(name, {
          page: window.location.pathname,
          bouton: link.textContent?.trim().slice(0, 80),
          destination: href,
        })
      },
      { capture: true },
    )
  } catch {
    // L'analyse ne doit jamais casser le site.
  }
}
