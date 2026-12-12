// Solo per GitHub Pages, che non ha riscritture: un link a un vino aperto
// senza l'app installata arriva qui come 404 e va alla pagina dei link.
const basePath = '';
const { pathname, search, hash } = window.location;
const sitePath = pathname.startsWith(`${basePath}/`)
  ? pathname.slice(basePath.length)
  : pathname;

if (/^\/wines\/series\/[^/]+\/?$/.test(sitePath)) {
  window.location.replace(`${basePath}/wine-link/`);
} else if (sitePath === '/auth/callback') {
  window.location.replace(`${basePath}/auth/callback/${search}${hash}`);
}
