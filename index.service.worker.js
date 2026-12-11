// Service worker « d'arrêt » d'AMPLIFIED (voir README.md dans ce dossier).
// Il remplace celui du jeu (même nom de fichier). Le navigateur le trouve quand un joueur rouvre le jeu, puis :
//   1. il efface la copie du jeu gardée hors ligne (seulement les caches d'AMPLIFIED) ;
//   2. il se désinstalle ;
//   3. il essaie de recharger les pages du jeu ouvertes (si le navigateur refuse, la maintenance
//      s'affichera à la prochaine ouverture : plus rien ne garde le jeu).

self.addEventListener('install', () => {
	self.skipWaiting();   // pas besoin d'attendre que le jeu soit fermé
});

self.addEventListener('activate', (event) => {
	event.waitUntil((async () => {
		const noms = await caches.keys();
		await Promise.all(noms.filter((nom) => nom.startsWith('AMPLIFIED-sw-cache-')).map((nom) => caches.delete(nom)));
		await self.clients.claim();
		await self.registration.unregister();
		const fenetres = await self.clients.matchAll({ type: 'window' });
		for (const fenetre of fenetres) {
			fenetre.navigate(fenetre.url).catch(() => null);
		}
	})());
});
