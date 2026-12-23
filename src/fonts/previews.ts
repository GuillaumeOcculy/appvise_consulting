import localFont from 'next/font/local'

// Polices des aperçus de /styles, dans un fichier à part : Next.js précharge
// sinon ces polices sur toutes les pages du site : preload: false les réserve
// aux pages d'aperçu.
export const archivoCalque = localFont({ src: './archivo-100-900.woff2', weight: '100 900', variable: '--font-calque', preload: false })
export const archivoPochette = localFont({ src: './archivo-100-900.woff2', weight: '100 900', variable: '--font-pochette', preload: false })
export const redHatMono = localFont({ src: './red-hat-mono-300-700.woff2', weight: '300 700', variable: '--font-calque-mono', preload: false })
export const spectral = localFont({
  src: [
    { path: './spectral-400.woff2', weight: '400' },
    { path: './spectral-500.woff2', weight: '500' },
    { path: './spectral-600.woff2', weight: '600' },
  ],
  variable: '--font-lettre', preload: false,
})
export const barlow = localFont({
  src: [
    { path: './barlow-500.woff2', weight: '500' },
    { path: './barlow-600.woff2', weight: '600' },
  ],
  variable: '--font-semainier', preload: false,
})
export const barlowCondensed = localFont({
  src: [
    { path: './barlow-condensed-500.woff2', weight: '500' },
    { path: './barlow-condensed-600.woff2', weight: '600' },
  ],
  variable: '--font-semainier-label', preload: false,
})
export const libreFranklin = localFont({ src: './libre-franklin-100-900.woff2', weight: '100 900', variable: '--font-registre', preload: false })
