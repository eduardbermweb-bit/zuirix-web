# Cabeceras de seguridad — propuesta de preproducción

El sitio no recibe secretos ni almacena solicitudes. La integración de Tally está desactivada hasta que el propietario apruebe una URL real. Esta política es una propuesta para probar en preproducción; no se ha aplicado a Pages, Cloudflare ni al dominio.

## Política inicial para validar

```text
Content-Security-Policy: default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self' mailto:; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src https://tally.so
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
```

`frame-src https://tally.so` solo habilita el iframe del formulario, si se activa. No autoriza scripts, fuentes, imágenes ni conexiones de Tally en la página principal. Mantener `frame-ancestors 'none'` en cabecera HTTP para impedir que terceros incrusten el sitio. No declarar estas cabeceras como instaladas: Pages no ofrece configuración de cabeceras arbitrarias por archivo; habría que probar una regla de respuesta limitada en Cloudflare o elegir un alojamiento compatible.

Antes de activar la integración, revisar que la URL aprobada usa el host `tally.so`, comprobar la consola y la carga desde móvil, y ajustar la política solo si el formulario demuestra necesitar un origen adicional. No usar `*`, `unsafe-inline` ni `unsafe-eval` como solución rápida.

## HSTS y TLS

No activar HSTS hasta verificar la ruta de TLS desde el navegador a Cloudflare y desde Cloudflare al origen, y confirmar que todos los subdominios usan HTTPS. Probar primero `Strict-Transport-Security: max-age=300`; después evaluar un periodo mayor. No añadir `includeSubDomains` ni `preload` sin inventariar los subdominios y aprobar el riesgo. `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy` son cabeceras HTTP; no se consideran configuradas por añadir etiquetas HTML.

## Publicación y verificación

1. Guardar el commit actual de Pages y comprobar que el artefacto publicado corresponde a `main/docs`.
2. Desplegar primero en un entorno de preproducción aislado y añadir una regla de respuesta por hostname, sin editar DNS ni cambiar SSL/TLS global.
3. Verificar todas las páginas, la consola, los recursos locales, el formulario desactivado y los encabezados recibidos desde el navegador.
4. Activar `frame-src` solo al conectar el formulario aprobado y comprobar enlace alternativo, teclado y dimensiones móviles.
5. Confirmar certificado del origen y redirecciones antes de probar HSTS.

Sin un entorno de staging o una regla de prueba no invasiva, la política no debe aplicarse directamente al sitio público en esta fase.

## Rollback de cabeceras

Desactivar únicamente la regla de respuesta creada para staging o restaurar su versión previa. Mantener intactos DNS y la configuración global de Cloudflare. Para el rollback del sitio, restaurar un artefacto completo previamente revisado en `docs/` y verificarlo en Pages; no asumir que el commit remoto actual es un fallback, porque su `docs/` contiene solo `CNAME`. HSTS puede permanecer en caché del navegador tras retirar la cabecera; por ello su activación requiere una prueba corta y una ventana de observación antes de ampliarla.
