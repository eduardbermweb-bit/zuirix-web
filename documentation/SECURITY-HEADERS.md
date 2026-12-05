# Cabeceras de seguridad — Cloudflare Workers Static Assets

## Alcance actual

El candidato local contiene `docs/_headers` con una política CSP, cabeceras de seguridad y `X-Robots-Tag: noindex` acotado al hostname de preview. El Worker conectado sirve recursos estáticos desde la carpeta configurada en Wrangler. El panel aún muestra como último build `Ready` el commit `b8b2788`, mientras que el alias de preview entrega el embed con `dynamicHeight=1` que se añadió en `0476ed7`; falta reconciliar ese registro. Producción no se modificó.

Cloudflare Workers Static Assets admite un archivo de texto `_headers` dentro del directorio de assets. Cloudflare interpreta sus reglas y no sirve el propio archivo como recurso. No se incorporan cabeceras de Pages ni se presupone que una respuesta pública 200 valide TLS de extremo a extremo.

## Política propuesta para revisión

- `Content-Security-Policy`: limitar por defecto a `'self'`; permitir `frame-src https://tally.so` para el iframe aprobado y `script-src https://tally.so` solo para el cargador oficial de altura dinámica que se solicita al acercarse al formulario; usar `object-src 'none'`, `base-uri 'self'`, `form-action 'self' https://tally.so` y `frame-ancestors 'none'`. Mantener estilos, fuentes e imágenes propios.
- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy`: deshabilitar capacidades que el sitio no usa (cámara, micrófono, ubicación, pago y USB).
- `X-Frame-Options: DENY` como compatibilidad adicional con navegadores antiguos.
- `Strict-Transport-Security`: no añadir hasta comprobar HTTPS estable en dominio canónico y subdominios; no activar preload.
- `X-Robots-Tag: noindex` para el hostname de preview, nunca para el dominio de producción.

La CSP permite únicamente `https://tally.so` como frame y origen de script externo; el cargador solo se solicita cuando el formulario entra en proximidad visible. El formulario oficial se cargó y la solicitud sintética llegó. En el preview se verificaron CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: DENY` y `X-Robots-Tag: noindex`. HSTS no está presente y no se habilita hasta consolidar HTTPS de producción. No añadir `unsafe-inline` ni dominios amplios para silenciar errores. Workers procesa `_headers` en assets estáticos.

## Aplicación y rollback

El archivo `_headers` sería un cambio versionado bajo `docs/`, con alcance limitado a respuestas estáticas. Antes de publicarlo, validar la sintaxis del archivo, probar la preview y comprobar CSP, iframe, MIME y cabeceras en todas las rutas. Si un encabezado rompe una función, revertir el cambio mediante un PR que restaure el archivo anterior y volver a verificar la versión del Worker. No cambiar reglas globales de Cloudflare ni DNS para aplicar esta política.

## Fuente

[Cloudflare Workers Static Assets: Headers](https://developers.cloudflare.com/workers/static-assets/headers/).
