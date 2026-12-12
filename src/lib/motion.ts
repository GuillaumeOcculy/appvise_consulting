// Entrée en vague des hauts de page (.hero-enter dans globals.css), partagée par
// l'accueil, /avocats et /geometres pour qu'elles bougent toutes de la même façon.
// Le titre mène et monte le plus ; le reste suit avec des écarts qui raccourcissent
// (0 → 120 → 200 → 260 ms) ; les notes et la ligne d'arguments ne font qu'un fondu.
export const heroEnter = {
  eyebrow: 'hero-enter [--enter-dur:400ms]',
  title: 'hero-enter [--enter-dur:600ms] [--enter-rise:12px]',
  body: 'hero-enter [--enter-delay:120ms] [--enter-rise:8px]',
  // Sur le conteneur des boutons, pas sur les boutons : Button a déjà sa propre transition sur transform.
  actions: 'hero-enter [--enter-delay:200ms] [--enter-rise:6px]',
  closing: 'hero-enter [--enter-delay:260ms] [--enter-rise:6px]',
  note: 'hero-enter [--enter-delay:260ms] [--enter-dur:400ms]',
}
