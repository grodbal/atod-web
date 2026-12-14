# Informe de integración ATOD Unified

## Estado

- Rama: `integration/atod-unified`
- Base: `staging` (`5b00b61`)
- `main` y `staging`: sin modificaciones.
- Push, commits y despliegues: no realizados.

## Implementación

Se utilizó la versión A como base técnica y se incorporaron selectivamente mejoras de la versión B:

- Contenido actualizado de páginas, servicios, cursos, blog, galería y equipo.
- Metadatos editoriales, Open Graph, Twitter Cards, `alt`, dimensiones y `loading` selectivo.
- Recursos WebP y favicon/Apple Touch Icon de B.
- Nueva página `politica-privacidad.html`, marcada como propuesta pendiente de validación legal.
- CTA de artículos, cursos y planes enlazados a páginas existentes.
- Rutas antiguas normalizadas a los nombres públicos de A.
- Imágenes externas de Unsplash/Picsum sustituidas por recursos locales.
- Datos ficticios sustituidos por los datos corporativos confirmados.

## Funcionalidades preservadas

- `js/site-config.js` y datos centralizados.
- Netlify Forms.
- Honeypot `bot-field`.
- Campos ocultos de procedencia, servicio y curso.
- Captura UTM.
- Newsletter deshabilitado hasta nueva autorización.
- WhatsApp y correo corporativos.
- `netlify.toml`, `_redirects` y protección de staging.
- Canonicales, JSON-LD existente, sitemap y robots.

## Correcciones aplicadas

- Endpoint provisional de Formspree eliminado; se conserva Netlify Forms.
- `info@empresa.com` eliminado.
- Enlaces a `planes.html`, `plan-mantenimiento.html` y `membresia.html` corregidos.
- Rutas de cursos con mayúsculas/acentos normalizadas.
- Dirección ficticia y horarios no confirmados sustituidos por cobertura y estado pendiente.
- Enlaces sociales no confirmados convertidos en contacto o eliminados como perfiles ficticios.
- CTA con `href="#"` corregidos cuando representaban acciones sin destino.
- Datos estructurados de cursos sin ubicación no verificada.

## Recursos

Se incorporaron 211 imágenes WebP en el árbol integrado. Los originales no fueron eliminados. La equivalencia se verificó por ruta y uso en HTML/CSS; las imágenes que no correspondían a recursos locales fueron sustituidas por alternativas locales existentes.

## Pruebas ejecutadas

- Auditoría de referencias locales HTML/CSS: 0 recursos faltantes.
- Canonicales: 33 páginas con canonical válido.
- `site-config.js`: 33 referencias HTML.
- Netlify Forms: marcador válido en `contacto.html`.
- Parámetros UTM: cinco campos preservados.
- JavaScript: `node --check` válido para `js/main.js` y `js/site-config.js`.
- Formato: `git diff --check` válido.
- Marcadores ficticios, Formspree, Picsum y Unsplash: no encontrados.

## Pruebas pendientes

- Revisión visual real en escritorio, tablet y móvil.
- Verificación de consola en navegador.
- Envío controlado del formulario en un despliegue de staging protegido.
- Validación externa de Netlify Forms y headers efectivos.
- Revisión legal y aprobación de la política de privacidad.
- Confirmación de calidad visual de cada equivalencia WebP.

Estas pruebas requieren navegador disponible y/o despliegue; no se ejecutaron en producción.

## Instrucciones locales

Desde la raíz del proyecto:

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4173/`. El formulario no debe probarse contra producción desde local; la validación de Netlify Forms requiere un despliegue de staging autorizado.

## Archivos nuevos principales

- `politica-privacidad.html`
- `favicon.ico`
- Recursos WebP en `img/`
- `INFORME_INTEGRACION_ATOD_UNIFIED.md`

No se eliminaron recursos originales ni se modificaron `main` o `staging`.
