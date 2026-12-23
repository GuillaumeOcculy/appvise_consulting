import MetierPage from '@/components/metier/MetierPage'
import { producteurs } from '@/content/metiers/producteurs'
import { createMetadata } from '@/lib/metadata'

const { meta, path } = producteurs

export const metadata = {
  ...createMetadata({ ...meta, path, ownImage: true }),
  title: { absolute: meta.title },
}

export default function ProducteursPage() {
  return <MetierPage content={producteurs} />
}
