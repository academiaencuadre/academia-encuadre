// Menú en móvil
const botonMenu = document.querySelector('.boton-menu');
const menu = document.querySelector('.menu');

function abrirMenu(abierto) {
  menu.classList.toggle('abierto', abierto);
  botonMenu.setAttribute('aria-expanded', String(abierto));
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
}
const menuAbierto = () => botonMenu.getAttribute('aria-expanded') === 'true';

botonMenu.addEventListener('click', () => abrirMenu(!menuAbierto()));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuAbierto()) { abrirMenu(false); botonMenu.focus(); }
});

// Tres encuadres de la misma foto
const toma = document.querySelector('.toma');
const texto = document.querySelector('#plano-texto');
const botones = document.querySelectorAll('.planos button');
botones.forEach((boton) => boton.addEventListener('click', () => {
  toma.dataset.plano = boton.dataset.plano;
  texto.textContent = boton.dataset.texto;
  botones.forEach((b) => b.setAttribute('aria-pressed', String(b === boton)));
}));
