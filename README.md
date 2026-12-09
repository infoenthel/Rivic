# Rivic Control de Plagas — paquete web

El ZIP contiene dos carpetas principales:

- `PARA_SUBIR/`: archivos públicos del sitio. Sube **el contenido** de esta carpeta a la raíz web del hosting (por ejemplo, `public_html`). Conserva `assets/css`, `assets/js` y `assets/images`, además del archivo `.htaccess`.
- `DOCUMENTACION/`: instrucciones. No hace falta subirla al sitio.

## Cambiar el número de WhatsApp

El formulario abre WhatsApp, no el correo electrónico. El número configurado actualmente es **+34 623 416 991**. Para cambiarlo por el número definitivo, edita un único archivo: `PARA_SUBIR/assets/js/rivic-settings.js`. Sustituye el valor de `whatsappNumber` por el número final, incluido el prefijo internacional. Se aceptan `+`, espacios o guiones; el sitio los quita al preparar el enlace. Guarda y vuelve a subir ese archivo. El visitante revisa el texto en WhatsApp y pulsa enviar.

## Seguridad y alojamiento

`PARA_SUBIR/.htaccess` está preparado para hosting Apache: desactiva el listado de directorios, añade cabeceras de seguridad y bloquea archivos ocultos y archivos de documentación, copias y bases de datos. La regla de cabeceras se ejecuta si el módulo `mod_headers` está habilitado. Si el alojamiento no usa Apache, `.htaccess` no se aplica; configura las cabeceras y el listado de directorios en el panel del proveedor o en la configuración Nginx.

El número configurado será visible públicamente en el código de la web, porque el navegador lo necesita para abrir WhatsApp. No pongas contraseñas, claves ni secretos en los archivos de `PARA_SUBIR`. El formulario no envía correo, no guarda datos ni usa una base de datos. Activa HTTPS en el alojamiento antes de compartir el enlace.


## Preparación para Google

La página incluye títulos y descripción específicos, contenido visible en el HTML, `robots.txt`, metadatos para compartir y datos estructurados de negocio local. No se añade una URL canónica ni un sitemap con dominio inventado: cuando la web tenga dominio y HTTPS definitivos, fija allí la URL canónica y crea un sitemap con esa dirección. Las tres tarjetas de reseñas son una captura estática del orden visible al consultar la ficha de Google Maps; sus textos y la puntuación deben actualizarse manualmente si cambian. Cada tarjeta lleva a la ficha de Rivic en Google Maps. Después, verifica el dominio en [Google Search Console](https://search.google.com/search-console/about) y envía el sitemap. Google indica que los cambios pueden tardar desde horas hasta varios meses en reflejarse; no se garantiza una posición concreta ni una subida rápida ([guía SEO de Google](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)).


## Código QR para dejar una reseña

La sección «Opiniones» muestra un QR que abre la ficha de Rivic en Google Maps. Allí, el visitante puede pulsar «Escribir una reseña». El PNG está en `PARA_SUBIR/assets/images/google-review-qr.png`; también puedes imprimirlo o compartirlo por separado. El enlace incluido abre la ficha de Rivic, no un formulario de reseña directo.


## Accesibilidad y uso

La web incluye enlaces para saltar al contenido, foco visible al navegar con teclado, menú móvil que se cierra con Escape, preguntas frecuentes desplegables y una alternativa de contacto cuando JavaScript está desactivado. La tipografía y el contraste se han aumentado tomando los verdes oliva y amarillos del logotipo como referencia.
