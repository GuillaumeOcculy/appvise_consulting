import MetierPage from '@/components/metier/MetierPage'
import { artisans } from '@/content/metiers/artisans'
import { createMetadata } from '@/lib/metadata'

const { meta, path } = artisans

export const metadata = {
  ...createMetadata({ ...meta, path, ownImage: true }),
  title: { absolute: meta.title },
}

export default function ArtisansPage() {
  return <MetierPage content={artisans} />
}
