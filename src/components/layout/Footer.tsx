import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Linkedin, Youtube } from 'lucide-react'
import { FooterBookingLink, FooterTagline } from '@/components/layout/FooterMetier'
import { INSTAGRAM_URL, LINKEDIN_URL, TIKTOK_URL, YOUTUBE_URL } from '@/lib/constants'

// Lucide n'a pas d'icône TikTok : tracé « brand-tiktok » de Tabler Icons (licence MIT),
// même grille 24 px et même trait de 2 px que les icônes Lucide voisines.
function TiktokIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
    </svg>
  )
}

// Les métiers qui ont leur propre page, puis la page commune à tous les autres.
const sites = [
  { label: 'Avocats', href: '/avocats' },
  { label: 'Métiers de bouche', href: '/metiers-de-bouche' },
  { label: 'Éleveurs, producteurs, vignerons', href: '/producteurs' },
  { label: 'Clubs, sorties, locations', href: '/loisirs' },
  { label: 'Pensions, écoles, centres équestres', href: '/ecoles-et-pensions' },
  { label: 'Artisans, créateurs, loueurs', href: '/artisans' },
  { label: 'Site sur mesure', href: '/site-sur-mesure' },
]

export default function Footer() {
  return (
    <footer className="tone-dark bg-dark text-fg py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">
          <div>
            <Link href="/" aria-label="Appvise Consulting — accueil" className="inline-flex items-center justify-center md:justify-start">
              <Image
                src="/images/wordmark-appvise.png"
                alt="Appvise Consulting"
                width={1944}
                height={200}
                className="h-7 w-auto"
              />
            </Link>
            <p className="text-text-muted text-sm mt-2">
              <FooterTagline />
            </p>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.2em] mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-text-muted hover:text-fg transition-colors text-sm">Accueil</Link></li>
              <li><Link href="/cas-clients" className="text-text-muted hover:text-fg transition-colors text-sm">Cas clients</Link></li>
              <li><Link href="/quiz" className="text-text-muted hover:text-fg transition-colors text-sm">Quiz (2 min)</Link></li>
              <li><FooterBookingLink className="text-text-muted hover:text-fg transition-colors text-sm">Appel gratuit</FooterBookingLink></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.2em] mb-4">Sites internet</h3>
            <ul className="space-y-2">
              {sites.map((site) => (
                <li key={site.href}>
                  <Link href={site.href} className="text-text-muted hover:text-fg transition-colors text-sm">{site.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-[0.2em] mb-4">Suivez-moi</h3>
            <div className="flex gap-4 justify-center md:justify-start">
              {LINKEDIN_URL && (
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-text-muted hover:text-fg transition-colors">
                  <Linkedin size={20} />
                </a>
              )}
              {YOUTUBE_URL && (
                <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-text-muted hover:text-fg transition-colors">
                  <Youtube size={20} />
                </a>
              )}
              {INSTAGRAM_URL && (
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-text-muted hover:text-fg transition-colors">
                  <Instagram size={20} />
                </a>
              )}
              {TIKTOK_URL && (
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-text-muted hover:text-fg transition-colors">
                  <TiktokIcon size={20} />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-fg/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <div className="flex gap-4">
            <Link href="/mentions-legales" className="hover:text-fg transition-colors">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-fg transition-colors">Politique de confidentialité</Link>
          </div>
          <span>&copy; 2026 Appvise Consulting</span>
        </div>
      </div>
    </footer>
  )
}
