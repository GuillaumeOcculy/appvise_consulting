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
