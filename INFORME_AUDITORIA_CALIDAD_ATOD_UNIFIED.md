# Informe de auditoría de calidad — ATOD Unified

Fecha: 2026-12-13  
Rama auditada: `integration/atod-unified`  
Entorno: servidor HTTP local, sin despliegue, sin push y sin envíos reales.

## Resumen ejecutivo

La rama contiene 33 páginas HTML y 211 imágenes WebP. La integración conserva la configuración de versión A para Netlify, formularios, UTM, rutas y SEO técnico, e incorpora contenido y recursos de la versión B.

La auditoría encontró y corrigió un error técnico de JSON-LD en cuatro páginas de cursos: una coma final impedía parsear el objeto `CourseInstance`. Tras la corrección, los 22 bloques JSON-LD auditados son sintácticamente válidos.

La rama queda técnicamente apta para una revisión en staging, pero no se declara aprobada para publicación definitiva. Lighthouse no está instalado/disponible en el entorno, no se hizo despliegue en Netlify y la equivalencia visual exhaustiva de las 211 imágenes con sus originales requiere revisión humana adicional.

## Cobertura ejecutada

- Inventario: 33 HTML, 211 WebP.
- Navegador equivalente: Google Chrome Headless con CDP local.
- Resoluciones solicitadas: 1440×900, 1280×800, 768×1024 y 390×844.
- Capturas generadas: `/private/tmp/atod-qa/screenshots/`.
- Capturas verificadas adicionalmente con servidor estable: `/private/tmp/atod-qa/verified-screenshots/`.
- La primera batería se interrumpió cuando el servidor local perdió disponibilidad; sus métricas de imágenes no se utilizan como resultado aprobado. Se repitieron las comprobaciones funcionales críticas con el servidor estable.

## Resultados visuales

La inspección de capturas representativas confirma:

- Header, logo, navegación de escritorio y hero visibles.
- Menú móvil visible en 390 px y 768 px.
- Hero, breadcrumbs y contenido de contacto/cursos sin deformación evidente en las capturas revisadas.
- No se observó texto cortado ni superposición crítica en las capturas verificadas.
- Las imágenes conservan proporciones en las páginas revisadas.

La métrica de desbordamiento obtenida durante una captura transitoria mostró tracks de marquesina fuera del viewport, pero el documento mantuvo el ancho de viewport; se trata de una pista animada intencionalmente extendida y no se modificó sin un defecto reproducible.

## Resultados funcionales

Ejecutado localmente:

- Apertura y cierre del menú móvil: correcto; `aria-expanded` pasó `false → true → false` y la clase `active` se aplicó y retiró.
- Apertura del submenú de servicios: correcto; se obtuvo `aria-expanded="true"` y clase `show`.
- Formulario de contacto: presente, Netlify Forms activo, método POST, validación inicial inválida con campos vacíos y honeypot presente. No se envió.
- UTM: `utm_source`, `utm_medium` y `utm_campaign` se capturaron en los campos ocultos durante una navegación local con query string.
- Enlaces internos: se validaron estáticamente contra los HTML existentes y se mantuvieron las rutas normalizadas.
- WhatsApp: se conservaron enlaces `wa.me` con el teléfono oficial.
- Sliders y galerías: se observaron controles y estados interactivos en las capturas; no se ejecutó una prueba exhaustiva de cada transición automática.

## Imágenes

- Conteo: 211 archivos `.webp`.
- Validación de formato: 211/211 reconocidos como WebP; 0 archivos con formato ilegible en la comprobación `file`.
- Archivos originales: conservados.
- Peso total de `img`: aproximadamente 209 MB.
- Archivos WebP mayores de 1 MB: 0.

La correspondencia semántica y el recorte se revisaron en páginas representativas. La comparación visual uno-a-uno de las 211 WebP contra todas sus fuentes originales no queda declarada como finalizada y debe completarse durante la revisión visual de staging.

## SEO y calidad estática

- Cada una de las 33 páginas tiene título, descripción y canonical.
- No se detectaron títulos ni descripciones duplicados en el conjunto auditado.
- Sitemap y `robots.txt` presentes.
- Los 22 bloques JSON-LD son JSON válido después de la corrección.
- Staging conserva `X-Robots-Tag: noindex, nofollow, noarchive` y `robots.txt` con `Disallow: /`.
- Producción conserva `robots.txt` público con sitemap de `https://atod.com.pe`.
- No se detectaron referencias a `info@empresa.com`, Formspree, `TU_ID`, Unsplash ni Picsum.
- `node --check` correcto para `js/main.js` y `js/site-config.js`.
- `git diff --check` correcto.

Lighthouse no está disponible localmente y no se instalaron dependencias. No se declaran puntuaciones de rendimiento ni Core Web Vitals como ejecutadas.

## Corrección realizada

Se eliminaron comas finales inválidas en `CourseInstance.courseMode` de:

- `Curso-compresora-dental.html`
- `Curso-perifericos.html`
- `Curso-reparacion-pieza-mano.html`
- `Curso-unidad-odontologica.html`

No se modificaron `main`, `staging`, Netlify remoto ni la landing publicitaria.

## Pendientes y riesgos

Prioridad alta antes de publicación:

- Revisar legalmente la política de privacidad; permanece como candidata pendiente de aprobación.
- Ejecutar Lighthouse/PageSpeed en staging y revisar Core Web Vitals.
- Completar comparación visual de las 211 equivalencias WebP con originales.

Prioridad media:

- Completar prueba individual de sliders, galerías, CTA de los seis cursos y todos los enlaces WhatsApp.
- Revisar errores de consola y solicitudes de red en una ejecución completa con el servidor persistente; la batería inicial se invalidó por la caída del servidor local.
- Confirmar visualmente los cuatro viewports en las 33 páginas durante staging.

## Preparación para staging

Resultado: **apta para pasar a una revisión controlada en staging; no aprobada aún para producción**.

La rama permanece sin commit, sin push y sin despliegue. `main` y `staging` no fueron modificadas por esta auditoría.

## Archivos modificados por esta auditoría

- `Curso-compresora-dental.html`
- `Curso-perifericos.html`
- `Curso-reparacion-pieza-mano.html`
- `Curso-unidad-odontologica.html`
- Este informe: `INFORME_AUDITORIA_CALIDAD_ATOD_UNIFIED.md`

Los demás cambios presentes en la rama corresponden a la integración previa de la versión unificada y se mantienen sin eliminación de recursos originales.

## Recomendación

Solicitar autorización específica para desplegar esta rama a un staging protegido. Después del despliegue deben repetirse Lighthouse, consola/red, navegación completa y revisión visual de las 33 páginas antes de considerar la publicación definitiva.
