# Arquitectura candidata Web v2

## Principios

El sitio es estático, sin framework ni runtime de servidor. Workers Builds toma el repositorio desde la raíz `/`; `wrangler.jsonc` define `docs/` como directorio de recursos estáticos y `404-page` como respuesta a rutas inexistentes. El Worker de producción sirve el sitio en el custom domain `zuirix.com`; Pages permanece configurado, pero no es el origen observado.

## Árbol candidato

```text
docs/
  index.html, 404.html, privacy.html, CNAME, .nojekyll, robots.txt, sitemap.xml
  assets/brand/   logotipos y favicon SVG
  assets/fonts/   Inter y Space Grotesk con OFL
  assets/css/     tokens.css, site.css, services.css, content.css, contrast.css
  assets/js/      main.js, lex.js, contact.js, contact-config.js, tally.js, lex-birth.js
  assets/lex/     SVG Lex derivados aprobados
  prototypes/     prototipo de nacimiento de Lex opcional
prototypes/       maqueta local de formulario (fuera del sitio publicable)
tests/             contratos estáticos del sitio
scripts/           comprobaciones locales sin dependencias
.github/workflows/ validación de Pull Requests (no deploy) y Dependabot de Actions
README.md, AGENTS.md, CHANGELOG.md
```

`docs/assets/images/` no se crea mientras el sitio no necesite imágenes rasterizadas. No se crean carpetas vacías.

## Fuente, identidad y Lex

`documentation/assets/brand-resources.md` registra hashes y usos de los derivados de marca. `documentation/assets/lex-resources.md` registra los recursos aprobados de Lex y sus hashes. Los maestros permanecen fuera de este repositorio. Lex usa el SVG de cuerpo con ID `cuerpo`, nueve comportamientos aprobados y ninguna forma de boca o extremidades. El prototipo de nacimiento permanece fuera del flujo principal.

## Contacto

`docs/index.html` contiene una sola instancia de cada enlace comercial canónico de correo y WhatsApp; `contact-config.js` valida y comparte esos destinos con los módulos. El número de WhatsApp empresarial aprobado es +507 6971-5647. El correo es `hola@zuirix.com`.

Tally es el canal aprobado. El formulario oficial `ladp2p` está publicado y el correo creador empresarial fue confirmado; la integración del sitio sigue desactivada porque Chrome mostró la página del formulario en blanco y no se verificó recepción. `tally.js` acepta únicamente URLs válidas de `tally.so`, crea el iframe bajo demanda y conserva un enlace directo alternativo. La alternativa por correo solo prepara un borrador. Detalles: `documentation/TALLY-INTEGRATION.md`.

## Consolidación completada en `refactor/web-v2`

Cloudflare confirma que el Worker `zuirix-web` está conectado al repositorio y a `main`; las copias raíz del sitio se retiraron de esta rama: `index.html`, `style.css`, `script.js`, `assets/` y `prototypes/lex-birth/`. No eran maestros; los SVG derivados que usa la página siguen en `docs/assets/`. La maqueta de contacto local vive en `prototypes/contact-mock/`, fuera de `/docs`.

No existe segunda copia activa del sitio. Los commits previos, la rama `main` y las ramas candidatas originales se conservan; la copia anterior puede recuperarse con Git. Los movimientos/eliminaciones solo existen en este candidato local hasta que se autorice un PR y publicación.

El candidato conserva una sola raíz pública en `docs/`; los Markdown operativos se movieron a `documentation/` para que no se sirvan como páginas. Cloudflare preview falló porque Wrangler requería un bloque `previews`; `wrangler.jsonc` ahora declara assets en `./docs` y previews vacío. No se ha completado un build nuevo ni se ha cambiado producción.

## Rollback

La reversión se prepara con un nuevo PR que restaure un artefacto completo en `docs/` o con una versión previa funcional del Worker, sin reescribir historial. Verifica antes el CNAME, rutas, recursos y dominio. No uses `04d4912` como único fallback porque solo contiene `docs/CNAME` bajo `docs/`.
