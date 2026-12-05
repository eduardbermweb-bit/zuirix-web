# Integración de captación con Tally

## Estado actual

- Tally es el canal de formulario aprobado por la propietaria.
- La cuenta conectada expone tres formularios, todos encuestas de opinión; no hay un formulario oficial de propuestas.
- No se creó, editó ni publicó ningún formulario. No se contrató ningún plan ni se transmitieron datos.
- El sitio tiene una integración local preparada. La URL se deja deliberadamente vacía en el metadato `tally-form-url` de `docs/index.html`; no se inventa un identificador.
- Cuando se configure una URL oficial `https://tally.so/r/<id>` o `https://tally.so/embed/<id>`, el módulo crea un iframe con título accesible, carga diferida, altura inicial fija de 1100 px y enlace directo de respaldo. No añade scripts remotos. La altura dinámica que Tally ofrece requiere seguir sus instrucciones de embed; no se ha habilitado JavaScript remoto en este candidato.
- Hasta entonces, correo y WhatsApp son visibles, y el formulario alternativo por correo explica que solo prepara un borrador.

## Formulario propuesto

Título: **Solicitar una propuesta gratuita**.

1. Nombre y apellido (obligatorio).
2. Nombre del negocio (opcional).
3. Correo electrónico (obligatorio para responder a la solicitud).
4. WhatsApp (opcional; solo se usa si la persona prefiere que la contacten allí).
5. Tipo de proyecto (obligatorio: landing, sitio de hasta cuatro secciones, sitio y herramienta, necesito orientación).
6. Presupuesto aproximado (opcional; campo numérico sin asumir moneda).
7. Descripción breve (obligatoria).
8. Casilla obligatoria de lectura/aceptación del aviso de privacidad enlazado.

No hace falta lógica condicional en la primera versión: email será el canal de respaldo y WhatsApp opcional. Si posteriormente se ofrece selección del canal de respuesta, solo se ocultará el campo de WhatsApp cuando no se elija. La confirmación en pantalla propuesta es: “Gracias, recibimos tu solicitud. Revisaremos la información y responderemos al correo indicado.” Esta frase solo se publicará cuando la pantalla de agradecimiento del formulario real esté configurada y probada.

## Notificaciones y plan

- Activar la notificación del propietario dirigida a `hola@zuirix.com` cuando exista el formulario. La documentación de Tally indica que esta notificación está disponible gratis y, por defecto, incluye todas las respuestas. Mantener el formulario limitado a datos necesarios y el destinatario único empresarial.
- Una notificación de confirmación por correo al visitante requiere Tally Pro según la ayuda de Tally. No se presupone ni se contrata ese plan; el mensaje de agradecimiento en pantalla es la alternativa inicial.
- La integración Tally conectada no expone información de facturación/plan. Verificar el nivel efectivo de la cuenta desde Tally antes de habilitar funciones que lo requieran.
- Tally identifica a SendGrid (EE. UU.) como subprocesador de correo que puede procesar datos de formularios cuando se habilitan notificaciones por email. Debe quedar descrito en el aviso de privacidad antes de activar la notificación; no se ha enviado ningún dato.
- Retención propuesta pendiente de aprobación: solicitudes no convertidas durante 90 días desde el último contacto, con eliminación de las respuestas y copias en correo. Tally requiere borrado manual salvo que se contrate Business; no presupuestar ni contratarlo sin autorización.
- No enviar una respuesta de prueba con datos personales. Una vez que la propietaria apruebe el formulario, probar con una solicitud ficticia claramente identificada como QA y eliminable desde el entorno de Tally; primero confirmar el procedimiento de limpieza.

## Seguridad, privacidad y CSP

- El sitio acepta únicamente URLs `https://tally.so/r/<id>` o `/embed/<id>` y deriva la URL del iframe a `https://tally.so/embed/<id>`. No admite dominios arbitrarios, URLs con parámetros, valores desde query strings ni HTML proporcionado por terceros.
- El iframe se crea con `document.createElement`, propiedades explícitas y texto de estado vía `textContent`. La alternativa directa abre en una pestaña separada con `noopener noreferrer`.
- La propuesta CSP debe permitir solo `frame-src https://tally.so`; no se precisa autorizar scripts, conexiones, imágenes o fuentes de otros dominios de Tally desde la página que contiene el iframe. Hasta recibir la URL y probar el formulario en staging, la política actual sin cabeceras adicionales no debe darse por configurada. Revisar la consola y las directivas requeridas por la página embebida.
- No se pasan parámetros de URL de la página principal al formulario, no se añade analítica ni se almacenan respuestas localmente.
- Al activarlo, el aviso de privacidad debe identificar los campos, su finalidad de responder a la solicitud, Tally como proveedor que almacena las respuestas, el envío de notificaciones a la cuenta empresarial y el período de conservación decidido por Zuirix.

La ayuda de Tally describe la incrustación estándar/dinámica como función gratuita y permite ofrecer la forma directa como fallback. La notificación de nuevas respuestas al propietario está disponible en el plan gratuito; la notificación de confirmación al visitante requiere Pro. Tally indica que procesa respuestas según las instrucciones de quien crea el formulario, aloja los datos en Europa y los cifra en tránsito y reposo. Confirmar esos términos y la retención aplicable antes de activar el formulario: [incrustación](https://tally.so/help/embed-your-form), [notificaciones al propietario](https://tally.so/help/self-email-notifications), [confirmaciones a visitantes](https://tally.so/help/respondent-email-notifications), [privacidad y retención](https://tally.so/help/gdpr).

