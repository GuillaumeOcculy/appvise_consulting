import { ShieldCheck } from 'lucide-react'
import Button from '@/components/ui/Button'
import CheckItem from '@/components/ui/CheckItem'

// `href` : une page métier peut envoyer vers sa propre variante de /rendez-vous.
export default function GuaranteeBlock({ href = '/rendez-vous' }: { href?: string }) {
  return (
    <section aria-labelledby="guarantee-heading" className="text-fg py-16 lg:py-24 px-4">
      <div className="text-center max-w-2xl mx-auto px-5 sm:px-8 bg-surface border border-border rounded-[24px] py-12 lg:py-16 lg:px-12 shadow-[var(--shadow-panel)]">
        <div className="bg-primary/15 p-4 rounded-full inline-flex mx-auto mb-6">
          <ShieldCheck size={56} className="text-primary" />
        </div>
        <h2 id="guarantee-heading" className="font-heading font-semibold text-2xl md:text-4xl">
          Vous ne réglez le solde que lorsque l&apos;outil fait ce qu&apos;on a défini ensemble.
        </h2>
        <p className="text-fg/80 mt-4 text-lg leading-relaxed">
          Avant de commencer, on écrit ce que l&apos;outil doit faire, cas par cas, et le prix est fixé. À la livraison, on vérifie chaque point ensemble. Tant qu&apos;un point ne fonctionne pas, je corrige sans frais.
        </p>
        <div className="text-left inline-block mt-8 space-y-3">
          <CheckItem>Périmètre écrit et prix fixe avant de commencer</CheckItem>
          <CheckItem>Acompte au démarrage, solde à la livraison vérifiée</CheckItem>
          <CheckItem>Rendez-vous d&apos;ajustement inclus six mois après</CheckItem>
          <CheckItem>Toute nouvelle demande est chiffrée à part, avant d&apos;être faite</CheckItem>
        </div>
        <p className="text-text-muted mt-6 text-[15px] leading-relaxed">
          Le prix dépend de ce qu&apos;il faut construire. Vous le recevez par écrit après le diagnostic, avant tout engagement.
        </p>
        <p className="text-fg/80 mt-8 text-lg leading-relaxed border-t border-border pt-8">
          Et ce qui me convient, à moi, ce n&apos;est pas que vous payiez. C&apos;est que <span className="text-primary">six mois plus tard,</span>{' '}l&apos;outil fasse encore partie de votre quotidien.
        </p>
        <div className="mt-8">
          <Button variant="primary" href={href} className="max-sm:!px-5">
            Réserver mon diagnostic gratuit
          </Button>
        </div>
      </div>
    </section>
  )
}
