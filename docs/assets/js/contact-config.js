const emailLink = document.querySelector('#business-email');
const whatsappLink = document.querySelector('#business-whatsapp');
const tallyMeta = document.querySelector('meta[name="tally-form-url"]');

function isBusinessEmail(value) {
  return typeof value === 'string' && /^mailto:[^\s@]+@[^\s@]+$/i.test(value);
}

function isBusinessWhatsApp(value) {
  return typeof value === 'string' && /^https:\/\/wa\.me\/\d{8,15}\/?$/.test(value);
}

export const contactConfig = Object.freeze({
  emailHref: isBusinessEmail(emailLink?.getAttribute('href')) ? emailLink.getAttribute('href') : null,
  whatsappHref: isBusinessWhatsApp(whatsappLink?.getAttribute('href')) ? whatsappLink.getAttribute('href') : null,
  tallyFormUrl: tallyMeta?.content.trim() || null,
});

export function resolveTallyForm(value = contactConfig.tallyFormUrl) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const match = url.pathname.match(/^\/(?:r|embed)\/([A-Za-z0-9]+)\/?$/);
    if (url.origin !== 'https://tally.so' || url.search || url.hash || !match) return null;
    const formId = match[1];
    return Object.freeze({
      embedUrl: `https://tally.so/embed/${formId}?dynamicHeight=1`,
      directUrl: `https://tally.so/r/${formId}`,
    });
  } catch {
    return null;
  }
}
