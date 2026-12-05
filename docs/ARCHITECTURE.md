# Arquitectura candidata Web v2

## Principios

El sitio es estático, alojado bajo `/docs/`, sin runtime de servidor, framework, dependencia de instalación ni paquete de animación. HTML ofrece contenido comercial y el fallback; CSS centraliza tokens y presentación; ES modules mejoran la interacción y evitan generar contenido mediante `innerHTML`.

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

`docs/assets/brand/README.md` registra los hashes y el uso de cada SVG oficial derivado de recursos aprobados. `docs/assets/lex/README.md` registra los recursos SVG aprobados y sus hashes. Los maestros permanecen fuera de este repositorio. Lex usa el SVG de cuerpo con ID `cuerpo`, nueve comportamientos aprobados y ninguna forma de boca o extremidades. El prototipo de nacimiento permanece fuera del flujo principal.

## Contacto

`docs/index.html` contiene una sola instancia de cada enlace comercial canónico de correo y WhatsApp; `contact-config.js` valida y comparte esos destinos con los módulos. El número de WhatsApp empresarial aprobado es +507 6971-5647. El correo es `hola@zuirix.com`.

Tally es el canal aprobado para formularios. No existe un formulario oficial de captación en la cuenta conectada; por eso `meta[name="tally-form-url"]` permanece vacío, el iframe no se carga y se muestra un estado honesto. `tally.js` acepta únicamente URLs `tally.so` con ID válido, crea el iframe bajo demanda y deja un enlace directo alternativo. La alternativa temporal por correo solo prepara un borrador y no confirma recepción. Detalles de campos, notificaciones y privacidad: `docs/TALLY-INTEGRATION.md`.

## Consolidación completada en `refactor/web-v2`

Tras verificar que GitHub Pages usa `main /docs`, se retiraron de esta rama las copias raíz del sitio: `index.html`, `style.css`, `script.js`, `assets/` y `prototypes/lex-birth/`. No eran maestros; los SVG derivados que usa la página siguen en `docs/assets/`. La maqueta de contacto local vive en `prototypes/contact-mock/`, fuera de `/docs`.

No existe segunda copia activa del sitio. Los commits previos, la rama `main` y las ramas candidatas originales se conservan; la copia anterior puede recuperarse con Git. Los movimientos/eliminaciones solo existen en este candidato local hasta que se autorice un PR y publicación.

La migración local de la raíz del sitio se completó en esta rama, con los archivos públicos en `docs/` y sin duplicados activos en la raíz. No se hizo ninguna operación remota ni se cambió la fuente configurada en GitHub Pages.

## Rollback

La reversión técnica recomendada es volver Pages al commit anterior conocido y restaurar desde la rama/tag aprobado, manteniendo DNS y dominio sin cambios. Antes de publicación se comprobarán enlaces absolutos/relativos, CNAME, HTTPS y el artifact descargado desde Pages.
