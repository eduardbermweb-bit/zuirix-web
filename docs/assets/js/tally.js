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
  frame.height = '200';
  frame.dataset.tallySrc = form.embedUrl;
  frame.addEventListener('error', () => {
    status.textContent = 'No se pudo cargar el formulario incrustado. Usa el enlace directo a Tally.';
  }, { once: true });

  frameHost.replaceChildren(frame);
  frameHost.hidden = false;
  directLink.href = form.directUrl;
  directLink.hidden = false;
  status.textContent = 'Intentando cargar el formulario alojado en Tally. También puedes abrirlo directamente.';

  const useFixedHeightFallback = () => {
    if (!frame.hasAttribute('src')) {
      frame.height = '1900';
      frame.src = form.embedUrl;
      status.textContent = 'El formulario está disponible en el marco; si no se muestra completo, usa el enlace directo a Tally.';
    }
  };
  const activateEmbed = () => {
    if (window.Tally?.loadEmbeds) window.Tally.loadEmbeds();
    else useFixedHeightFallback();
  };
  const loadEmbed = () => {
    if (window.Tally?.loadEmbeds) {
      window.Tally.loadEmbeds();
      return;
    }

    const existingScript = document.querySelector('script[src="https://tally.so/widgets/embed.js"]');
    if (existingScript) {
      existingScript.addEventListener('load', activateEmbed, { once: true });
      existingScript.addEventListener('error', useFixedHeightFallback, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://tally.so/widgets/embed.js';
    script.async = true;
    script.addEventListener('load', activateEmbed, { once: true });
    script.addEventListener('error', useFixedHeightFallback, { once: true });
    document.head.append(script);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(({ isIntersecting }) => isIntersecting)) {
        observer.disconnect();
        loadEmbed();
      }
    }, { rootMargin: '300px' });
    observer.observe(frameHost);
  } else {
    loadEmbed();
  }
  return true;
}
