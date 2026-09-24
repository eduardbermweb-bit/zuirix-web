# Sitio web de Zuirix

Archivos:
- index.html  -> estructura de la página
- style.css   -> todos los estilos (colores, tipografía, layout, parallax)
- script.js   -> logotipo funcional, parallax, portafolio dinámico y formulario de contacto

## Cómo editar lo básico
- Paquetes y precios: busca "Básico", "Negocio", "Pro" en index.html.
- Demos del portafolio: edita el arreglo `demos` al inicio de script.js.
- Correo y WhatsApp: reemplaza "hola@zuirix.com" y el número "50760000000" en index.html y script.js.
- Colores: cambia los valores dentro de `:root{...}` en style.css (--accent es el color rojo de acento).

## Cómo subirlo a tu dominio
1. Sube los 3 archivos (index.html, style.css, script.js) a la raíz de tu hosting (por FTP, cPanel, Netlify, Vercel o GitHub Pages).
2. Asegúrate de que los tres queden en la misma carpeta; no cambies sus nombres, porque index.html los referencia por nombre.
3. Apunta tu dominio a esa carpeta y listo.
