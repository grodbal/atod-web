# Informe de correcciones ATOD

Fecha: 12 de diciembre de 2026  
Alcance: web completa de ATOD, sin commit, push ni despliegue.

## Resumen

Se implementaron correcciones de contacto, formularios, contenido ficticio, SEO técnico, navegación y recursos provisionales conservando la estructura visual existente. Las landings de servicios y cursos no fueron rediseñadas; solo recibieron las correcciones explícitamente solicitadas de datos, SEO, enlaces y contacto.

## Cambios implementados

### Contacto y WhatsApp

- Se centralizaron los datos compartidos en `js/site-config.js`.
- Se normalizó el teléfono oficial a `+51 904 105 051` y `https://wa.me/51904105051`.
- Se retiraron teléfonos ficticios y un correo provisional anterior.
- Se añadieron marcadores `data-atod-phone`, `data-atod-email` y `data-atod-whatsapp` para evitar cambios manuales repetidos.
- Los planes enlazan a WhatsApp con el nombre del plan.
- Los cinco cursos tienen mensajes de WhatsApp específicos por curso.
- Los artículos enlazan a WhatsApp oficial en lugar de `web.whatsapp.com`.
- `info@atod.com.pe` está confirmado oficialmente como correo corporativo operativo y receptor de solicitudes.

### Formularios

- `contacto.html` quedó preparado para Netlify Forms con nombre único `contacto`.
- Se incorporaron campos ocultos de procedencia, servicio/curso y UTM.
- Se incorporó honeypot `bot-field`.
- Se reemplazó el `setTimeout` de éxito ficticio por un `fetch` POST real compatible con Netlify Forms.
- El éxito solo se muestra después de una respuesta HTTP exitosa.
- Se mantiene estado de carga, bloqueo contra doble envío, validación nativa, error comprensible y reintento.
- Los 32 newsletters quedan desactivados hasta confirmar proveedor, consentimiento y destinatario; ya no muestran una suscripción falsa.

### Equipo y confianza

- Se eliminaron referencias, enlaces y etiquetas de Carlos Mendoza, Laura Vargas y Andrés Rivera.
- Se conservaron los perfiles restantes visibles: Wilfredo Rodriguez, Carmen Baldassari y Jhonar Quispe.
- Se retiraron los comentarios/testimonios no verificados de los tres artículos.
- Se retiraron de la pantalla de contacto las redes sociales sin URL confirmada.

### Contenido ficticio y provisional

- Se sustituyeron `Tu Empresa`, `Logo Empresa`, `tudominio.com`, proveedores genéricos, “Academia Técnica Dental”, España y “equipos colombológicos”.
- Se eliminaron/reemplazaron teléfonos de ejemplo y referencias a imágenes de Picsum, Unsplash y Placehold.
- Los tres planes usan recursos locales de `img/imagenes-plan-mantenimiento/`.
- Los artículos próximos quedaron como “Contenido próximamente” sin enlaces falsos.
- No se eliminaron archivos multimedia originales.

### SEO

- Las 32 páginas HTML tienen title y meta description específicos.
- Las 32 tienen canonical bajo `https://atod.com.pe`.
- Las 32 tienen `og:url`, `og:title`, `og:description`, `og:image` y Twitter Card.
- Los cursos tienen canonical y metadatos propios.
- Se retiraron schemas de proveedor/catálogo genéricos y se mantuvieron schemas parseables con identidad ATOD.
- Se eliminaron datos empresariales no confirmados del schema de inicio.
- Se añadieron `robots.txt` y `sitemap.xml` con rutas existentes.

### Navegación

- Se corrigieron rutas internas antiguas hacia los archivos reales.
- Se corrigieron dobles prefijos generados durante la normalización.
- Se retiraron referencias a políticas legales inexistentes sin crear textos legales ficticios.
- Los `href="#"` restantes corresponden a controles de submenú operados por JavaScript; se retiraron los CTAs comerciales que no tenían destino.

## Archivos modificados

- Las 32 páginas HTML del proyecto.
- `css/style.css`.
- `js/main.js`.
- `js/site-config.js` — nuevo archivo de configuración central.
- `robots.txt` — nuevo.
- `sitemap.xml` — nuevo.
- `AUDITORIA_CONTENIDO_SEO_ATOD.md` queda como auditoría base; sus hallazgos deben interpretarse junto con este informe.

## Pruebas ejecutadas

- `node --check js/main.js`: aprobado.
- Parseo de todos los bloques JSON-LD de las 32 páginas: aprobado.
- Verificación de canonical y `og:url` en las 32 páginas: aprobada.
- Servidor HTTP local temporal: todas las 32 páginas respondieron `HTTP 200`.
- `sitemap.xml` y `robots.txt`: respondieron `HTTP 200`.
- Verificación de referencias locales HTML, CSS, JS e imágenes: sin destinos inexistentes.
- Búsqueda de placeholders principales (`tudominio`, `Tu Empresa`, teléfonos ficticios, Picsum, Unsplash, Placehold, `web.whatsapp.com`): sin resultados activos.

## Pruebas pendientes

- Recepción real del formulario en el panel Forms de Netlify.
- Notificación por correo a un destinatario confirmado.
- Validación visual responsive en Chrome/Safari a 375, 768, 1280 y 1920 px. El host de automatización del navegador no estuvo disponible durante esta sesión.
- Prueba de consola JavaScript en navegador real.
- Validación externa de Schema.org, Open Graph y rastreo después del despliegue.

## Configuración pendiente en Netlify

1. Desplegar el sitio en un entorno de staging.
2. Confirmar que Netlify detecte el formulario con nombre `contacto`.
3. En Netlify, abrir `Forms` y verificar una recepción real con datos de prueba.
4. Configurar `Forms > Notifications > Email notification` hacia el destinatario oficial confirmado por ATOD.
5. Configurar dominio principal y HTTPS para `atod.com.pe`.
6. Publicar `robots.txt` y `sitemap.xml` en el dominio definitivo.
7. Probar que el nombre de archivo con tilde del curso de ergonomía se sirva con la codificación definida; idealmente renombrarlo en una futura tarea explícita a una ruta ASCII estable.

## Información aún pendiente de confirmar

- La operatividad de `info@atod.com.pe` y la recepción/notificación de Netlify Forms fueron confirmadas oficialmente.
- Dirección física, horario y enlace de Google Maps.
- Instagram y YouTube; Facebook quedó confirmado como único perfil oficial.
- Aviso de privacidad, términos y condiciones y base legal de captación. El responsable confirmado del tratamiento es WILFREDO RODRIGUEZ CARRRION.
- URLs de producción finales si se eliminará `.html` mediante reglas de Netlify.
- Derechos de uso y relación comercial de logos, fotografías, imágenes de equipo, clientes y marcas.
- Fechas, precios, cupos, pagos y condiciones específicas de cada curso.

## Problemas no resueltos

- No se habilitaron legalmente los documentos de privacidad ni términos porque ATOD no proporcionó el contenido oficial.
- La entrega y notificación de correo de Netlify Forms fueron confirmadas oficialmente.
- No se cambiaron precios ni promesas comerciales confirmadas.
- No se hizo commit, push ni despliegue.
