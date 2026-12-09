// Menu mobile : le bouton ouvre / ferme la navigation.
const bouton = document.querySelector('.menu-bouton');
const nav = document.querySelector('#navigation');

if (bouton && nav) {
  const basculer = (ouvert) => {
    bouton.setAttribute('aria-expanded', String(ouvert));
    nav.classList.toggle('ouvert', ouvert);
  };
  bouton.addEventListener('click', () => {
    basculer(bouton.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') basculer(false);
  });
}
