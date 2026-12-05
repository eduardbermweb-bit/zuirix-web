import { contactConfig } from './contact-config.js';

export function initializeContact() {
  const form = document.querySelector('#contact-form');
  const status = document.querySelector('#form-status');
  if (!form || !status) return;
  const method = form.querySelector('#contact-method');
  const emailField = form.querySelector('#email-field');
  const email = form.querySelector('#email');
  const phoneField = form.querySelector('#phone-field');
  const phone = form.querySelector('#phone');
  const consent = form.querySelector('#privacy-consent');
  if (!method || !emailField || !email || !phoneField || !phone || !consent || !contactConfig.emailHref) return;
  const updateContactFields = () => {
    const useWhatsApp = method.value === 'WhatsApp';
    emailField.hidden = useWhatsApp;
    email.required = !useWhatsApp;
    phoneField.hidden = !useWhatsApp;
    phone.required = useWhatsApp;
  };
  method.addEventListener('change', updateContactFields);
  updateContactFields();
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const business = String(data.get('business') || '').trim();
    const email = String(data.get('email') || '').trim();
    const preferredContact = String(data.get('contact-method') || 'Correo electrónico').trim();
    const phone = String(data.get('phone') || '').trim();
    const privacyAccepted = data.get('privacy-consent') === 'accepted';
    const projectType = String(data.get('project-type') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `Solicitud de propuesta — ${projectType || 'Proyecto'} — ${business || name}`;
    const body = `Nombre: ${name}\nNegocio: ${business || 'No indicado'}\nCorreo: ${email || 'No indicado'}\nWhatsApp: ${phone || 'No indicado'}\nMedio de respuesta preferido: ${preferredContact}\nTipo de proyecto: ${projectType}\nPresupuesto orientativo: ${budget || 'No indicado'}\nAviso de privacidad aceptado: ${privacyAccepted ? 'Sí' : 'No'}\n\nDescripción:\n${message}`;
    status.textContent = 'Se intentará abrir tu aplicación de correo. La solicitud no se enviará hasta que la revises y la envíes allí.';
    window.location.href = `${contactConfig.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  form.hidden = false;
}
