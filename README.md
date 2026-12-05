# Zuirix Web

Sitio estático para representar los servicios de Zuirix y recibir solicitudes de propuesta. La única copia pública del candidato está en `docs/`, que coincide con el origen observado de GitHub Pages (`main /docs`). No se usa framework ni paquete de runtime.

## Desarrollo local

Desde la raíz del repositorio, sirve directamente la carpeta publicable `docs/`:

```sh
python3 -m http.server 8768 --bind 127.0.0.1 --directory docs
```

- Sitio candidato: <http://127.0.0.1:8768/>
- Nacimiento opcional de Lex: <http://127.0.0.1:8768/prototypes/lex-birth/>

Para ver la maqueta local de contacto, usa otro servidor en un terminal separado desde la raíz del repositorio: `python3 -m http.server 8769 --bind 127.0.0.1`. Luego abre <http://127.0.0.1:8769/prototypes/contact-mock/>. La maqueta no envía ni almacena datos.

Detén el servidor con Ctrl-C. Usa HTTP local, no `file://`, para probar módulos ES y referencias SVG.

## Arquitectura

- `docs/`: sitio que GitHub Pages publica desde `main /docs`.
- `docs/assets/brand/`: derivados de SVG oficial, inventariados por hash.
- `docs/assets/fonts/`: Inter y Space Grotesk más licencias OFL.
- `docs/assets/css/`: tokens, layout, contenido, contraste y componentes por responsabilidad.
- `docs/assets/js/`: módulos ES para Lex, configuración canónica de canales, formulario Tally y borrador de correo.
- `docs/assets/lex/`: SVG aprobados derivados; no incluye audio ni código del motor audiovisual.
- `prototypes/`: pruebas locales fuera de la raíz publicada.
- `scripts/`, `tests/`, `.github/`: validación y CI, fuera de la raíz publicada.

Los archivos de la antigua portada raíz y sus copias de recursos se retiraron de esta rama tras revisar referencias. La versión anterior permanece en el historial de Git y las ramas originales continúan intactas. La base remota `04d4912` tiene solo `docs/CNAME` bajo la fuente de Pages, por lo que no es un artefacto completo y verificado para rollback. Antes de la primera publicación se debe aprobar y comprobar una copia de rollback completa dentro de la raíz de publicación; no confiar en revertir a `04d4912` como recuperación del sitio.

## Contenido comercial y contacto

Los precios base confirmados son Básico $150, Negocio $280 y Pro desde $450, negociables según alcance y presupuesto. Cada propuesta precisa los entregables, costos de terceros, revisiones, hosting y demás condiciones. La página identifica Lex Motion Engine como candidato a caso propio; no muestra clientes ni demos ficticias. Los conceptos de restaurantes, catálogos y reservas aún no están disponibles como demos.

Los canales aprobados son `hola@zuirix.com` y WhatsApp empresarial `+507 6971-5647`. El CTA principal solicita una propuesta gratuita. Tally es el formulario aprobado, pero la cuenta conectada no tiene un formulario de propuestas publicado; la URL sigue vacía y se pide al propietario antes de activar el iframe. El formulario propuesto pide nombre completo, negocio, correo (requerido), WhatsApp (opcional), tipo, descripción, presupuesto opcional y aceptación del aviso. El fallback `mailto:` solo redacta un correo y no confirma recepción. La configuración y privacidad están documentadas en `docs/TALLY-INTEGRATION.md` y `docs/privacy.html`.

## Validación

```sh
node scripts/check.mjs
node tests/accessibility-contract.mjs
node tests/tally-config-contract.mjs
```

El primer comando revisa la integridad de `docs/`, recursos y rutas locales, CSS, JavaScript, manifiesto SEO y que no queden copias del sitio en la raíz. El segundo prueba contratos estáticos de navegación, formularios, reduced motion y Lex. No sustituyen validación semántica HTML, auditoría WCAG manual ni revisión de navegador.

Antes de proponer publicación, inspecciona en Chrome y Safari, móvil y escritorio; revisa consola, foco, teclado, reduced motion y que ninguna prueba envíe datos reales. GitHub Actions ejecuta checks en pull requests y no despliega.

## Publicación

1. Confirma en Settings → Pages que la fuente continúa `main /docs` y que `docs/CNAME` contiene `zuirix.com`.
2. Ejecuta las validaciones y revisión manual; abre un pull request del candidato.
3. Publica solo tras autorización específica y merge aprobado. No hay workflow de deploy nuevo.
4. Verifica el run y commit publicado; comprueba HTTPS, redirecciones, contenido, assets, canonical, sitemap y errores de consola. Cloudflare puede cachear la versión anterior.

## Rollback

Prepara un PR que restaure el artefacto completo de rollback verificado en `docs/`; valida enlaces y recursos, espera el despliegue de Pages y comprueba el dominio. No reviertas a `04d4912` a ciegas: su carpeta `docs/` solo contiene `CNAME`. No uses DNS para volver a una versión previa. Si ya hay un merge de lanzamiento, el PR puede construirse revirtiendo ese merge y añadiendo el artefacto de rollback verificado. Purga solo las URLs afectadas de Cloudflare si el contenido anterior sigue en caché y existe autorización.
