# Integración de captación con Tally

## Estado verificado — 5 de diciembre de 2026

- Formulario oficial: **Zuirix — Solicitud de propuesta gratuita**, ID `ladp2p`, estado publicado: <https://tally.so/r/ladp2p>.
- El propietario confirmó que el correo creador verificado es `hola@zuirix.com`; las notificaciones propias del formulario están activadas. La recepción efectiva de correo aún no está probada.
- No se cambió la titularidad ni los ajustes globales de la cuenta conectada, que contiene formularios de otros proyectos.
- El formulario conserva cero respuestas conocidas. No se ha enviado una respuesta sintética.
- La integración del sitio permanece apagada: `meta[name="tally-form-url"]` en `docs/index.html` está vacío. Chrome mostró la página pública en blanco tras una recarga; no se verificaron carga, respuesta, notificación ni funcionamiento desde una preview.
- El sitio mantiene correo y WhatsApp como canales activos. El fallback `mailto:` solo redacta un mensaje y nunca afirma que se recibió.

## Campos presentes en el formulario

1. Nombre y apellido (obligatorio).
2. Nombre del negocio (opcional).
3. Correo electrónico (obligatorio).
4. WhatsApp (opcional).
5. Tipo de proyecto (obligatorio): página de presentación, sitio empresarial, catálogo digital, herramienta personalizada, reservas o pedidos, asesoramiento, otra necesidad.
6. Presupuesto aproximado (opcional).
7. Descripción del proyecto (obligatoria).
8. Aceptación obligatoria del aviso de privacidad enlazado.

La pantalla de agradecimiento explica que la solicitud se recibió y podrá contactarse por correo o WhatsApp. No declarar esa confirmación verificada hasta completar una prueba sintética en el formulario real.

## Notificaciones, costos y conservación

- La notificación al propietario es gratuita y está activada para el formulario. El correo creador se confirmó como `hola@zuirix.com`; aún falta verificar entrega con una solicitud sintética.
- La personalización del destinatario requiere un plan superior según la herramienta conectada. No es necesaria mientras el correo creador verificado siga siendo el buzón empresarial.
- La confirmación automatizada por correo al visitante requiere Tally Pro; no contratarla. La confirmación en pantalla es suficiente cuando se pruebe en Tally.
- Tally indica que las notificaciones propias contienen todas las respuestas por defecto y que SendGrid (EE. UU.) puede procesar los datos de correo. Limitar el formulario a los campos aprobados y revisar/limpiar las copias de correo según la misma política de conservación.
- Retención aprobada: solicitudes no convertidas, 90 días tras el último contacto; clientes activos durante la relación comercial; clientes anteriores durante el tiempo necesario para obligaciones contractuales y legales aplicables. Solicitudes de acceso/eliminación a `hola@zuirix.com`.
- Si el plan no automatiza la retención, revisar manualmente respuestas y copias de correo. No crear automatizaciones destructivas ni borrar respuestas existentes sin autorización.

## Integración del sitio y privacidad

El módulo `docs/assets/js/contact-config.js` acepta solo enlaces HTTPS de `tally.so` con ruta `/r/<id>` o `/embed/<id>`, sin query ni fragmentos. `tally.js` crea un iframe bajo demanda con título accesible, carga diferida y un enlace directo alternativo. El modo desactivado no debe realizar solicitudes a Tally.

Tras verificar el formulario, configurar la URL oficial en el meta `tally-form-url`, habilitar CSP `frame-src https://tally.so`, probar el iframe y enlace directo en móvil y escritorio y revisar estados accesibles. La confirmación debe ser la que muestra el Tally real; la página Zuirix no debe simular recepción. Mantener `hola@zuirix.com` y WhatsApp como alternativas.

El aviso de privacidad público está en `docs/privacy.html`. Describe los campos, finalidad de respuesta, Tally como proveedor, procesamiento de notificaciones, período aprobado, eliminación manual y copias de correo. No recopilar datos sensibles ni usar analítica.

## Próxima prueba sintética

Solo cuando Chrome u otro navegador funcional cargue el formulario:

1. Enviar una solicitud claramente identificada como prueba, con datos sintéticos, nunca de un cliente o tercero.
2. Confirmar la pantalla final de Tally y el registro de esa respuesta.
3. Verificar la notificación en `hola@zuirix.com` sin reenviar ni contactar a terceros.
4. Revisar la integración desde la preview, en móvil y escritorio.
5. Aplicar el procedimiento manual de eliminación de la respuesta sintética y sus copias de notificación; no purgar la papelera ni borrar otros registros.

## Fuentes

[Notificaciones propias](https://tally.so/help/self-email-notifications), [notificaciones a visitantes](https://tally.so/help/respondent-email-notifications), [privacidad y retención](https://tally.so/help/gdpr), [integración embebida](https://tally.so/help/embed-your-form).
