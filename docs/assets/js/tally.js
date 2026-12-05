import { resolveTallyForm } from './contact-config.js';

export function initializeTally() {
  const status = document.querySelector('#tally-status');
  const frameHost = document.querySelector('#tally-frame');
  const directLink = document.querySelector('#tally-direct-link');
  if (!status || !frameHost || !directLink) return false;

  const form = resolveTallyForm();
  if (!form) return false;

  const frame = document.createElement('iframe');
  frame.title = 'Formulario de solicitud de propuesta de Zuirix, alojado en Tally';
  frame.loading = 'lazy';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.width = '100%';
  frame.height = '1100';
  frame.src = form.embedUrl;
  frame.addEventListener('error', () => {
    status.textContent = 'No se pudo cargar el formulario incrustado. Usa el enlace directo a Tally.';
  }, { once: true });

  frameHost.replaceChildren(frame);
  frameHost.hidden = false;
  directLink.href = form.directUrl;
  directLink.hidden = false;
  status.textContent = 'Intentando cargar el formulario alojado en Tally. También puedes abrirlo directamente.';
  return true;
}
