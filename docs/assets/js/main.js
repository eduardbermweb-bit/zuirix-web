import { initializeLex } from './lex.js';
import { initializeTally } from './tally.js';

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

try {
  initializeLex();
} catch (error) {
  console.error('No se pudo iniciar Lex; el resto del contenido sigue disponible.', error);
}
try {
  initializeTally();
} catch (error) {
  console.error('No se pudo iniciar el formulario Tally; los canales directos siguen disponibles.', error);
}
