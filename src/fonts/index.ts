import localFont from 'next/font/local'

// Polices servies par le site lui-même (sous-ensemble latin de Google Fonts,
// licence SIL Open Font License). La construction ne dépend plus de Google :
// un téléchargement raté chez Google faisait échouer la mise en ligne.

export const inter = localFont({
  src: './inter-100-900.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
})

// Aperçus de /styles.
export const archivoCalque = localFont({ src: './archivo-100-900.woff2', weight: '100 900', variable: '--font-calque' })
export const archivoPochette = localFont({ src: './archivo-100-900.woff2', weight: '100 900', variable: '--font-pochette' })
export const redHatMono = localFont({ src: './red-hat-mono-300-700.woff2', weight: '300 700', variable: '--font-calque-mono' })
export const spectral = localFont({
  src: [
    { path: './spectral-400.woff2', weight: '400' },
    { path: './spectral-500.woff2', weight: '500' },
    { path: './spectral-600.woff2', weight: '600' },
  ],
  variable: '--font-lettre',
})
export const barlow = localFont({
  src: [
    { path: './barlow-500.woff2', weight: '500' },
    { path: './barlow-600.woff2', weight: '600' },
  ],
  variable: '--font-semainier',
})
export const barlowCondensed = localFont({
  src: [
    { path: './barlow-condensed-500.woff2', weight: '500' },
    { path: './barlow-condensed-600.woff2', weight: '600' },
  ],
  variable: '--font-semainier-label',
})
export const libreFranklin = localFont({ src: './libre-franklin-100-900.woff2', weight: '100 900', variable: '--font-registre' })
