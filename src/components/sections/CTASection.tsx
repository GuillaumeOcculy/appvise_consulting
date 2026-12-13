import Button from '@/components/ui/Button'

export default function CTASection() {
  return (
    <section aria-labelledby="cta-heading" className="text-white py-16 lg:py-24">
      <div className="max-w-3xl mx-auto text-center px-4">
        <h2 id="cta-heading" className="font-heading font-semibold text-2xl md:text-4xl">
          Parlons de votre projet.
        </h2>
        <p className="text-text-muted mt-4 text-lg">
          Diagnostic gratuit &middot; 30 min &middot; Écrit sous 48&nbsp;h &middot; Sans engagement
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
          <Button variant="primary" href="/rendez-vous">
            Réserver mon diagnostic gratuit
          </Button>
          <Button variant="secondary" href="/quiz">
            Faire le quiz (2 min)
          </Button>
        </div>
      </div>
    </section>
  )
}
