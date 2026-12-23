import MetierPage from '@/components/metier/MetierPage'
import { loisirs } from '@/content/metiers/loisirs'
import { createMetadata } from '@/lib/metadata'

const { meta, path } = loisirs

export const metadata = {
  ...createMetadata({ ...meta, path, ownImage: true }),
  title: { absolute: meta.title },
}

export default function LoisirsPage() {
  return <MetierPage content={loisirs} />
}
