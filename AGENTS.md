# Guía de agentes — Zuirix Web

## Límites

- La carpeta publicable es `docs/`; conserva una sola copia activa del sitio allí.
- Usa HTML, CSS y JavaScript nativos y módulos ES. No añadas React, Next.js, Astro, Remotion, bundlers ni dependencias de runtime sin una decisión nueva.
- Los SVG en `docs/assets/` son derivados exactos de recursos maestros aprobados. No edites ni copies los maestros de marca o Lex. No incorpores audio, renders ni código del motor a este repositorio.
- Usa rojo `#FF4436`, negro `#0A0A0A`, Space Grotesk e Inter conforme a los tokens y guías de marca. No construyas el logotipo con texto o CSS.
- Usa únicamente servicios y precios confirmados en la oferta de Notion. No inventes clientes, métricas, testimonios, plazos, garantías, ubicación o condiciones comerciales.
- El WhatsApp empresarial aprobado es +507 6971-5647; usa solo el destino canónico `#business-whatsapp` en `docs/index.html`. El correo empresarial es `hola@zuirix.com`.
- Tally es el canal aprobado. El formulario oficial `https://tally.so/r/ladp2p` está publicado e integrado como iframe con enlace directo alternativo. La recepción sintética y la notificación al buzón interno de la cuenta creadora se verificaron el 5 de diciembre de 2026. El correo público empresarial sigue siendo `hola@zuirix.com`; no expongas el correo interno de la cuenta en el repositorio ni afirmes que existe reenvío hasta probarlo. Nunca uses datos de prospectos reales.
- `mailto:` solo prepara un borrador; nunca afirma que se recibió una solicitud.
- No añadas secretos, datos de clientes, notas internas de negocio o rutas privadas de usuario al repositorio público.

## Implementación

- Conserva el contenido comercial en HTML para que la página sea útil sin JavaScript.
- Usa APIs seguras del DOM (`textContent`, nodos y atributos verificados); no uses `innerHTML` con datos dinámicos o externos.
- Comprueba que cualquier módulo resiste elementos opcionales ausentes; un fallo de Lex o formulario no debe ocultar el contenido principal.
- Mantén navegación por teclado, `:focus-visible`, labels, estados accesibles, reduced motion y contraste en temas claros y oscuros.
- Usa scripts y recursos del mismo origen. No cambies cabeceras, DNS, permisos ni infraestructura desde el repositorio.
- El prototipo de nacimiento de Lex es opcional y vive separado. No lo muevas a la experiencia principal sin aprobación visual.

## Flujo de trabajo

- Trabaja en ramas candidatas, preserva todas las ramas y no hagas push, merge en `main`, publicación, cambio de DNS, Pages, Cloudflare o permisos sin autorización específica.
- Revisa `git status`, `git diff`, referencias y riesgo antes de mover o retirar archivos. Preserva entregables maestros e historial; describe explícitamente cada movimiento o eliminación en el changelog.
- Ejecuta `npm ci`, `npm run test:all` y `git diff --check`; para QA de release ejecuta `npm run test:lighthouse` y `npm run test:lighthouse:desktop`.
- Comprueba manualmente el sitio en localhost limitado a `127.0.0.1`; nunca envíes formularios reales durante pruebas.
- No describas los checks estáticos como certificación WCAG o prueba completa de seguridad.
