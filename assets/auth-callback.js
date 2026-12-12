const openButton = document.querySelector('[data-open-app]');
const status = document.querySelector('[data-callback-status]');

if (openButton && status) {
  const incomingSearch = window.location.search;
  const incomingHash = window.location.hash;
  const callbackUrl = `vinoteca://auth/callback${incomingSearch}${incomingHash}`;

  openButton.setAttribute('href', callbackUrl);
  openButton.removeAttribute('aria-disabled');
  status.textContent =
    'Il collegamento è pronto. Apri Vinoteca per terminare in modo sicuro.';

  window.history.replaceState({}, document.title, window.location.pathname);
}
