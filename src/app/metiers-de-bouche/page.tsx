import MetierPage from '@/components/metier/MetierPage'
import { metiersDeBouche } from '@/content/metiers/metiers-de-bouche'
import { createMetadata } from '@/lib/metadata'

const { meta, path } = metiersDeBouche

export const metadata = {
  ...createMetadata({ ...meta, path, ownImage: true }),
  title: { absolute: meta.title },
}

export default function MetiersDeBouchePage() {
  return <MetierPage content={metiersDeBouche} />
}
