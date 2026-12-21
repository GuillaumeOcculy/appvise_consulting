import { createMetadata } from '@/lib/metadata'
import { SITE_URL, CONTACT_EMAIL } from '@/lib/constants'

export const metadata = createMetadata({
  title: 'Mentions légales',
  description: 'Mentions légales du site Appvise Consulting.',
  path: '/mentions-legales',
})

export default function MentionsLegalesPage() {
  const email = CONTACT_EMAIL || 'guillaume@appvise-consulting.com'

  return (
    <>
      {/* En-tête sur le fond signature, puis le contenu sur une feuille claire (tons : globals.css). */}
      <header className="text-fg pt-28 pb-10 lg:pt-36 lg:pb-14">
        <div className="max-w-prose mx-auto px-4">
        <a href="/" className="text-primary hover:underline text-sm">
          &larr; Retour à l&apos;accueil
        </a>

        <h1 className="font-heading font-semibold text-3xl md:text-4xl mt-8">Mentions légales</h1>
        </div>
      </header>

      <div className="tone-paper text-fg pt-10 pb-24 lg:pt-14 lg:pb-32">
        <div className="max-w-prose mx-auto px-4">
        <div className="prose prose-lg prose-a:text-primary prose-headings:font-semibold">
          <h2>Éditeur du site</h2>
          <p>
            Le site <strong>{SITE_URL}</strong> est édité par :
          </p>
          <ul>
            <li><strong>Dénomination sociale :</strong> Appvise Consulting</li>
            <li><strong>Forme juridique :</strong> société par actions simplifiée à associé unique (SASU)</li>
            <li><strong>Capital social :</strong> 1&nbsp;000&nbsp;€</li>
            <li><strong>Siège social :</strong> 62 rue des Grands Moulins, 75013 Paris, France</li>
            <li><strong>Immatriculation :</strong> RCS Paris 918&nbsp;882&nbsp;614</li>
            <li><strong>SIRET du siège :</strong> 918&nbsp;882&nbsp;614&nbsp;00012</li>
            <li><strong>TVA intracommunautaire :</strong> FR04&nbsp;918882614</li>
            <li><strong>Président :</strong> OGEE Investments, représentée par Guillaume Occuly</li>
            <li><strong>Téléphone :</strong> <a href="tel:+33618666612">+33&nbsp;6&nbsp;18&nbsp;66&nbsp;66&nbsp;12</a></li>
            <li><strong>Email :</strong> <a href={`mailto:${email}`}>{email}</a></li>
          </ul>

          <h2>Directeur de la publication</h2>
          <p>Guillaume Occuly.</p>

          <h2>Hébergeur</h2>
          <p>
            Le site est hébergé par :
          </p>
          <ul>
            <li><strong>Vercel Inc.</strong></li>
            <li>440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis</li>
            <li>Site web : <a href="https://vercel.com" target="_blank" rel="noopener noreferrer">vercel.com</a></li>
          </ul>

          <h2>Propriété intellectuelle</h2>
          <p>
            L&apos;ensemble du contenu de ce site (textes, images, logos, icônes, mise en page) est la propriété
            exclusive d&apos;Appvise Consulting, sauf mention contraire. Toute reproduction,
            représentation, modification ou distribution, même partielle, est interdite sans autorisation
            écrite préalable.
          </p>

          <h2>Responsabilité</h2>
          <p>
            Les informations fournies sur ce site le sont à titre indicatif. Appvise Consulting s&apos;efforce
            de les maintenir à jour mais ne saurait garantir leur exactitude, complétude ou actualité.
            L&apos;utilisation des informations et contenus disponibles sur ce site se fait sous la pleine
            responsabilité de l&apos;utilisateur.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Le traitement de vos données et vos droits sont décrits dans
            la <a href="/confidentialite">politique de confidentialité</a>.
          </p>

          <h2>Liens externes</h2>
          <p>
            Ce site peut contenir des liens vers des sites tiers. Appvise Consulting n&apos;exerce aucun
            contrôle sur le contenu de ces sites et décline toute responsabilité quant à leur contenu
            ou aux éventuels dommages résultant de leur utilisation.
          </p>

          <h2>Contact</h2>
          <p>
            Pour toute question relative aux mentions légales, vous pouvez nous contacter
            à l&apos;adresse : <a href={`mailto:${email}`}>{email}</a>.
          </p>
        </div>
        </div>
      </div>
    </>
  )
}
