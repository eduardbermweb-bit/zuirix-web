# Captación mediante Tally

## Estado verificado — 5 de diciembre de 2026

- Formulario oficial: **Zuirix — Solicitud de propuesta gratuita**, ID `ladp2p`, publicado en <https://tally.so/r/ladp2p>.
- La cuenta existente permanece intacta. Tally Settings muestra como correo de registro una dirección Gmail interna distinta del contacto público `hola@zuirix.com`. La notificación propia del formulario está activa y el plan gratuito la permite para el correo de la cuenta creadora; no se contrató Pro ni se cambió titularidad.
- Una solicitud claramente sintética se completó en el formulario real. Tally mostró su confirmación, registró una respuesta completa y envió una notificación que se encontró en el buzón interno. No se usaron datos de clientes ni se envió comunicación a terceros. El registro sintético se conserva como evidencia y no debe confundirse con un prospecto.
- El candidato local ya configura `https://tally.so/r/ladp2p`, incorpora el formulario mediante iframe y mantiene un enlace directo visible sin JavaScript. La suite local y el preview aislado comprobaron el iframe; producción no se ha actualizado.
- `hola@zuirix.com` sigue siendo el contacto empresarial público. No se comprobó el reenvío al buzón interno: el DNS público anuncia MX de Zoho, no de Cloudflare, y el correo sintético enviado a `hola@` no apareció en Gmail. No se modificaron MX ni configuración de correo. La recepción en Zoho y el reenvío/flujo real deben confirmarse antes de afirmar que el alias redirige.

## Campos del formulario

1. Nombre y apellido (obligatorio).
2. Nombre del negocio (opcional).
3. Correo electrónico (obligatorio).
4. WhatsApp (opcional).
5. Tipo de proyecto (obligatorio): presentación, sitio empresarial, catálogo, herramienta personalizada, reservas o pedidos, asesoramiento u otra necesidad.
6. Presupuesto aproximado (opcional).
7. Descripción del proyecto (obligatoria).
8. Aceptación obligatoria del aviso de privacidad enlazado.

El formulario confirma en pantalla la recepción. La web no simula una confirmación propia. El correo empresarial y WhatsApp permanecen como alternativas.

## Notificaciones y respuesta comercial

- Tally usa la notificación gratuita al creador del formulario; el mensaje de prueba se recibió en el correo interno de la cuenta, no en el alias público de Zuirix.
- La dirección de registro de Tally se conserva en los registros privados del propietario y no se expone en código ni documentación pública.
- La lista de remitentes de Gmail no incluye `hola@zuirix.com`. El buzón Zoho abierto con la identidad empresarial es la ruta que debe usarse para responder como Zuirix; no se envió ninguna respuesta a visitantes. La recepción/reenvío de los mensajes enviados a `hola@` requiere una prueba adicional en Zoho.
- Tally indica que las notificaciones contienen todas las respuestas por defecto y que su proveedor de correo (SendGrid, EE. UU.) puede procesarlas. Google procesa el mensaje al recibirlo en la cuenta interna. La política pública describe estos destinatarios sin publicar la dirección interna.
- No se activa confirmación automatizada por correo al visitante ni otra prestación de pago.

## Privacidad y conservación

La política pública `docs/privacy.html` describe los campos, finalidad, Tally, la notificación interna, el correo y WhatsApp como canales y la confirmación en pantalla. El formulario no pide datos sensibles ni archivos.

Conservación aprobada:

- Solicitudes no convertidas: 90 días después del último contacto.
- Clientes activos: información necesaria durante la relación comercial.
- Clientes anteriores: información necesaria para obligaciones contractuales y legales.

No existe borrado automático confirmado en el plan actual. Revisar manualmente Tally y las copias de notificación de acuerdo con esta política; no borrar ni purgar respuestas existentes sin autorización específica. Solicitudes de acceso o eliminación se reciben por `hola@zuirix.com`.

## Integración técnica

`docs/index.html` contiene la URL oficial en `meta[name="tally-form-url"]`. `contact-config.js` acepta únicamente HTTPS en `tally.so`, rutas `/r/<id>` o `/embed/<id>`, sin query ni fragmentos; genera el embed con `dynamicHeight=1`. `tally.js` crea el iframe con título accesible, carga diferida y `referrerPolicy` restrictiva, y solicita el script oficial solo cuando el formulario se acerca al viewport. Si el script no carga, el iframe se abre con altura fija de respaldo. El enlace directo está presente en HTML para el caso sin JavaScript o si falla la carga. La CSP y el iframe se probaron en el preview aislado.

El formulario ha cargado y recibido el envío de prueba en su URL pública. El primer preview confirmó el iframe, pero midió contenido de 1.257–1.826 px con una ventana fija de 1.100 px, que dejaba el botón de envío fuera del área inicial. Se implementó la altura dinámica según las opciones estándar gratuitas de Tally. En el alias aislado, Chromium confirmó que la altura se ajusta al contenido a 320 px y 1440 px y que el botón queda dentro del área visible. El gate aún requiere reconciliar el registro de deployment del panel Cloudflare con el HEAD actual.

## Prueba sintética registrada

Completada el 5 de diciembre de 2026 con nombre y negocio etiquetados como prueba y correo reservado bajo `.example`. Se confirmó: pantalla de agradecimiento visible, una respuesta completa en Tally y una notificación nueva en el correo interno. No registrar el contenido ni usar los datos sintéticos como cliente. Mantener el registro conforme al procedimiento del propietario; no automatizar eliminación.

## Fuentes

[Notificaciones propias](https://tally.so/help/self-email-notifications), [notificaciones a visitantes](https://tally.so/help/respondent-email-notifications), [privacidad y retención](https://tally.so/help/gdpr), [integración embebida y altura dinámica](https://tally.so/help/embed-your-form).
