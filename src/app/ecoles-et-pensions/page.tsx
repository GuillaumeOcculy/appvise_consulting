import MetierPage from '@/components/metier/MetierPage'
import { ecolesEtPensions } from '@/content/metiers/ecoles-et-pensions'
import { createMetadata } from '@/lib/metadata'

const { meta, path } = ecolesEtPensions

export const metadata = {
  ...createMetadata({ ...meta, path, ownImage: true }),
  title: { absolute: meta.title },
}

export default function EcolesEtPensionsPage() {
  return <MetierPage content={ecolesEtPensions} />
}
