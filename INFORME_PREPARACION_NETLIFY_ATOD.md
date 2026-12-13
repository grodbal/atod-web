# Informe final de preparación para despliegue de prueba — ATOD

Fecha: 12 de diciembre de 2026  
Proyecto: `WEB COMPLETA ATOD`  
Estado: preparado para staging; sin publicación en el dominio oficial.

## Alcance confirmado

Los cambios se realizaron únicamente dentro de:

`/Users/user/Library/CloudStorage/GoogleDrive-baldassarigustavo@gmail.com/Mi unidad/GRB DISCO DURO/ATOD/WEB COMPLETA ATOD`

No se modificaron repositorios independientes de la landing de asistencia técnica ni de la landing de cursos.

## Rutas definitivas

Se normalizaron rutas con mayúsculas, tildes, Unicode descompuesto, guion bajo o errores ortográficos:

- `/curso-unidad-odontologica.html`
- `/curso-reparacion-pieza-mano.html`
- `/curso-compresora-dental.html`
- `/curso-perifericos.html`
- `/curso-diseno-tecnico-ergonomia.html`
- `/servicio-fabricacion-cobertor.html`
- `/servicio-tablero-electrico.html`

Se actualizaron enlaces internos, canonical, Open Graph, sitemap y el mensaje contextual del curso de ergonomía. Las rutas anteriores tienen redirecciones 301 de un solo salto en `_redirects`.

## Netlify

- `netlify.toml` define `publish = "."`.
- `_redirects` contiene las rutas heredadas y sus destinos finales.
- El formulario `contacto` mantiene `data-netlify="true"`, `name="contacto"`, `method="POST"`, `form-name`, honeypot y campos UTM.
- `info@atod.com.pe` está centralizado en `js/site-config.js`, confirmado como operativo y reflejado en enlaces `mailto`, footer, contacto y JSON-LD.
- El newsletter permanece deshabilitado.
- No se añadieron políticas legales ni datos corporativos no confirmados.

Información corporativa/legal que continúa pendiente: razón social y RUC publicables, dirección y horario oficiales, Instagram y YouTube, aviso de privacidad, base legal y texto de consentimiento del formulario, términos y condiciones, garantías documentales y derechos de uso de imágenes/logos. El responsable confirmado del tratamiento es WILFREDO RODRIGUEZ CARRRION. No se inventó ni publicó ninguno de esos datos.

Para probar Forms en staging:

1. Crear un sitio de prueba en Netlify apuntando a este proyecto.
2. Desplegar la rama de staging.
3. Abrir `Forms` y confirmar la detección de `contacto`.
4. Configurar notificaciones solo al destinatario corporativo confirmado.
5. Enviar un registro de prueba y comprobar los campos de origen, servicio/curso y UTM.
6. Verificar que un 2xx muestra éxito y un error de red permite reintentar.

## Validaciones realizadas

- 32 páginas HTML presentes.
- 32 páginas nuevas respondieron HTTP 200 en servidor local.
- Recursos principales (`js/site-config.js`, `js/main.js`, `css/style.css`, `robots.txt`, `sitemap.xml`, `_redirects`, `netlify.toml`) respondieron HTTP 200.
- `node --check js/main.js` aprobado.
- Sin referencias internas a las rutas antiguas.
- Perfiles conservados: Wilfredo Rodriguez, Carmen Baldassari y Jhonar Quispe.
- Precios, garantías y promesas comerciales no fueron modificados en esta preparación.
- Footer responsive mantiene padding lateral de `1.25rem`; logo de `140px` hasta 768px y `120px` hasta 480px.

## Capturas y pruebas visuales pendientes

No se generaron capturas porque el navegador integrado continúa indisponible y el entorno local no tiene Playwright, Puppeteer ni Chromium instalados. No se fabricaron imágenes sustitutivas ni se marcó la revisión visual como aprobada.

Con Chromium disponible, ejecutar una prueba visual en las páginas principales (`index.html`, `servicios.html`, `cursos.html`, `contacto.html`, `blog.html` y una landing de servicio) a 375, 390, 768, 1024, 1440 y 1920 px. Comprobar también consola, menú móvil, slider, galería, WhatsApp y formulario.

No realizar despliegue al dominio oficial hasta completar esas pruebas y autorizar la publicación.
