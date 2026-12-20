import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section aria-labelledby="cta-heading" className="text-fg py-16 lg:py-24">
      <div className="max-w-3xl mx-auto text-center px-4">
        <h2 id="cta-heading" className="font-heading font-semibold text-2xl md:text-4xl">
          Voyons ce qui peut tourner sans vous.
        </h2>
        <p className="text-text-muted mt-4 text-lg">
          Diagnostic gratuit &middot; 30 min &middot; Écrit sous 48&nbsp;h &middot; Sans engagement
        </p>
        <p className="text-text-muted mt-3 text-[15px] max-w-xl mx-auto">
          Vous choisissez un créneau. Pendant l&apos;appel, on regarde ensemble votre semaine.
        </p>
        <div className="flex flex-col items-center gap-1 mt-10">
          <Button variant="primary" href="/rendez-vous">
            Réserver mon diagnostic gratuit
          </Button>
          <Link
            href="/quiz"
            className="inline-block py-3 text-sm text-text-muted underline underline-offset-4 decoration-fg/30 hover:text-fg hover:decoration-primary transition-colors"
          >
            Pas encore prêt ? Faites le quiz (2&nbsp;min)
          </Link>
        </div>
      </div>
    </section>
  )
}
