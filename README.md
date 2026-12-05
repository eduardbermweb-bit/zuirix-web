# Zuirix Web

Sitio estático de Zuirix para presentar servicios y recibir solicitudes de propuesta. Zuirix Web v2.0.0 está publicado en `main`; Cloudflare Workers sirve exclusivamente `docs/` como directorio público. No se usa framework ni paquete de runtime.

## Desarrollo local

Desde la raíz del repositorio, sirve directamente la carpeta publicable `docs/`:

```sh
python3 -m http.server 8768 --bind 127.0.0.1 --directory docs
```

- Sitio local: <http://127.0.0.1:8768/>
- Nacimiento opcional de Lex: <http://127.0.0.1:8768/prototypes/lex-birth/>

Para ver la maqueta local de contacto, usa otro servidor en un terminal separado desde la raíz del repositorio: `python3 -m http.server 8769 --bind 127.0.0.1`. Luego abre <http://127.0.0.1:8769/prototypes/contact-mock/>. La maqueta no envía ni almacena datos.

Detén el servidor con Ctrl-C. Usa HTTP local, no `file://`, para probar módulos ES y referencias SVG.

## Arquitectura

- `docs/`: única raíz pública; Cloudflare Workers la sirve como recursos estáticos. GitHub Pages sigue configurado históricamente, pero no es la ruta de producción observada.
- `docs/assets/brand/`: derivados de SVG oficial, inventariados por hash.
- `docs/assets/fonts/`: Inter y Space Grotesk más licencias OFL.
- `docs/assets/css/`: tokens, layout, contenido, contraste y componentes por responsabilidad.
- `docs/assets/js/`: módulos ES para Lex, configuración canónica de canales y formulario Tally.
- `docs/assets/lex/`: SVG aprobados derivados; no incluye audio ni código del motor audiovisual.
- `prototypes/`: pruebas locales fuera de la raíz publicada.
- `scripts/`, `tests/`, `.github/`: validación y CI, fuera de la raíz publicada.

La web publicada se mantiene íntegra bajo `docs/`. La base remota previa `04d4912` solo contenía `docs/CNAME`, por lo que no es un rollback web funcional. El Safe Fallback aprobado se conserva fuera de la raíz pública en el espacio privado de Zuirix.

## Contenido comercial y contacto

Los precios base confirmados son Básico $150, Negocio $280 y Pro desde $450, negociables según alcance y presupuesto. Cada propuesta precisa los entregables, costos de terceros, revisiones, hosting y demás condiciones. La página presenta Lex Motion Engine como proyecto propio y dos demos funcionales identificadas como ficticias: Fonda del Patio y Casa Marea. No presenta estas demos como trabajos para clientes.

Los canales aprobados son `hola@zuirix.com` y WhatsApp empresarial `+507 6971-5647`. El CTA principal solicita una propuesta gratuita. El formulario oficial publicado [Zuirix — Solicitud de propuesta gratuita](https://tally.so/r/ladp2p) está integrado mediante iframe y conserva un enlace directo. Una solicitud sintética completó el formulario, mostró la confirmación y generó una notificación recibida en el buzón interno de la cuenta creadora. Las notificaciones internas de Tally llegan al buzón creador de la cuenta; `hola@zuirix.com` recibe correo en Zoho Mail. No se configuró ni se afirma un reenvío entre ambos buzones. La configuración técnica está en `documentation/TALLY-INTEGRATION.md`; la información para visitantes está en `docs/privacy.html`.

## Incorporar futuras demos

Añade cada demo funcional con fuente aprobada bajo docs/demos/<nombre>/, con su propio index.html y recursos locales de CSS/JavaScript compatibles con la CSP del sitio. Inclúyela en el portafolio solo cuando su fuente esté aprobada y sus interacciones funcionen. Identifica claramente las demos ficticias; no recopiles datos, envíes formularios o mensajes ni proceses pagos. Las ideas y carpetas vacías no se muestran al público.

## Validación

Instala las dependencias fijadas y los tres navegadores con:

```sh
npm ci
npx playwright install chromium firefox webkit
```

Comandos de validación:

```sh
npm run check:static        # integridad de docs/, rutas, recursos, CSS, JS y SEO
npm run check:a11y          # contrato estático de navegación, formularios, Lex y motion
npm run check:tally         # host permitido y activación explícita de la integración
npm run test:browser        # Chromium, Firefox y WebKit; viewport y temas
npm run test:responsive     # únicamente matriz responsive
npm run test:accessibility  # escaneo axe automatizado
npm run test:lighthouse     # Lighthouse de laboratorio, móvil
npm run test:lighthouse:desktop
npm run test:all            # checks estáticos más suite de navegador
```

La suite de navegador sirve `docs/` directamente como raíz HTTP en loopback `127.0.0.1`, comprueba los anchos 320, 375, 390, 768, 1024 y 1440 px, los temas claro/oscuro, navegación, correo y WhatsApp, contenido sin JavaScript, las nueve expresiones de Lex, reduced motion, página 404 y axe. Las capturas y reportes Lighthouse van a `~/Downloads/Zuirix-Web-v2-QA/`, nunca a `docs/` ni al repositorio. Lighthouse es una medición de laboratorio; axe y los contratos estáticos no sustituyen revisión manual ni certificación WCAG.

GitHub Actions ejecuta checks en pull requests y no despliega. No se envían formularios ni mensajes reales durante pruebas. La versión fijada de herramientas está en `package-lock.json`; Playwright es solo dependencia de desarrollo.

Dependabot revisa semanalmente el lockfile npm y las versiones de GitHub Actions. En el repositorio están activas las alertas de vulnerabilidades y las protecciones de secretos y push protection.

## Publicación

1. Comprueba en Cloudflare Workers Builds el repositorio, rama `main`, raíz del proyecto `/`, y los comandos; `wrangler.jsonc` debe servir exclusivamente `./docs`.
2. Ejecuta las validaciones y revisa una preview aislada de la rama candidata, incluido el contenido 404 y que no se expongan documentos técnicos.
3. Integra únicamente mediante PR después de superar el gate de release y la verificación sintética de Tally. Workers Builds es el mecanismo de publicación; no habilites un segundo deploy de Pages.
4. Comprueba que el deployment corresponde al commit integrado y verifica HTTPS, redirecciones, contenido, MIME, cabeceras, Tally y caché. GitHub Pages continúa habilitado desde `main/docs` como alojamiento redundante; el dominio público se atiende mediante el Worker de Cloudflare. No se modificó Pages ni DNS.

## Rollback

Para recuperar la web, crea un nuevo PR que restaure el Safe Fallback o el commit estático completo aprobado en `docs/`; no reescribas el historial ni dependas de `04d4912`. Verifica primero el artefacto, sus recursos y CNAME. Espera la nueva versión del Worker, comprueba el dominio, sus rutas y el formulario. Restaura configuraciones Cloudflare solo desde la referencia privada guardada y purga únicamente URLs afectadas si procede.
