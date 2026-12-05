# Cabeceras de seguridad — Cloudflare Workers Static Assets

## Alcance actual

El candidato local contiene `docs/_headers` con una política CSP, cabeceras de seguridad y `X-Robots-Tag: noindex` acotado al hostname de preview. El Worker conectado sirve recursos estáticos desde la carpeta configurada en Wrangler. La preview todavía falla y producción sigue en el commit base; las cabeceras candidatas no se consideran desplegadas ni verificadas en el sitio.

Cloudflare Workers Static Assets admite un archivo de texto `_headers` dentro del directorio de assets. Cloudflare interpreta sus reglas y no sirve el propio archivo como recurso. No se incorporan cabeceras de Pages ni se presupone que una respuesta pública 200 valide TLS de extremo a extremo.

## Política propuesta para revisión

- `Content-Security-Policy`: limitar por defecto a `'self'`; permitir `frame-src https://tally.so` solo para el iframe aprobado; usar `object-src 'none'`, `base-uri 'self'`, `form-action 'self' https://tally.so` y `frame-ancestors 'none'`. Mantener scripts, estilos, fuentes e imágenes propios salvo excepción demostrada.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`: deshabilitar capacidades que el sitio no usa (cámara, micrófono, ubicación, pago y USB).
- `X-Frame-Options: DENY` como compatibilidad adicional con navegadores antiguos.
- `Strict-Transport-Security`: no añadir hasta comprobar HTTPS estable en dominio canónico y subdominios; no activar preload.
- `X-Robots-Tag: noindex` para el hostname de preview, nunca para el dominio de producción.

La CSP permite únicamente `https://tally.so` como frame externo; el formulario oficial se cargó en una prueba sintética real. No añadir `unsafe-inline` ni dominios amplios para silenciar errores. Workers procesa `_headers` en assets estáticos. Las cabeceras aún deben verificarse en la respuesta del Worker preview antes de producción.

## Aplicación y rollback

El archivo `_headers` sería un cambio versionado bajo `docs/`, con alcance limitado a respuestas estáticas. Antes de publicarlo, validar la sintaxis del archivo, probar la preview y comprobar CSP, iframe, MIME y cabeceras en todas las rutas. Si un encabezado rompe una función, revertir el cambio mediante un PR que restaure el archivo anterior y volver a verificar la versión del Worker. No cambiar reglas globales de Cloudflare ni DNS para aplicar esta política.

## Fuente

[Cloudflare Workers Static Assets: Headers](https://developers.cloudflare.com/workers/static-assets/headers/).
