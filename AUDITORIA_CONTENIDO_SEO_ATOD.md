# Auditoría integral de contenido, SEO y datos provisionales de ATOD

Fecha de revisión: 12 de diciembre de 2026  
Referencia de contacto usada para detectar discrepancias: `+51 904 105 051`  
Dominio objetivo indicado: `atod.com.pe`

## Alcance y método

Se revisó recursivamente el proyecto disponible en esta carpeta:

- 32 páginas HTML.
- 1 archivo JavaScript (`js/main.js`).
- 1 hoja de estilos (`css/style.css`).
- 598 recursos rasterizados (`jpg`, `jpeg`, `png`, `webp`), incluyendo logos, fotografías, banners y recursos generados.
- Archivos ocultos y configuraciones presentes. No existen `package.json`, `tsconfig`, `.env`, `robots.txt` ni `sitemap.xml` en el proyecto.
- Referencias `href`, `src`, formularios, scripts, metadatos, JSON-LD, contenido visible y contenido no visible.

Se hicieron búsquedas por patrones y revisión semántica. Los datos marcados como “validar” no se consideran verdaderos solo por estar publicados. No se modificó ningún archivo.

## Estado posterior a la implementación

La implementación posterior está documentada en [INFORME_CORRECCIONES_ATOD.md](INFORME_CORRECCIONES_ATOD.md). En términos de seguimiento: contacto y placeholders principales están resueltos; formularios están parcialmente resueltos porque requieren despliegue y prueba real en Netlify; datos legales, correo receptor, redes sociales y derechos de imágenes siguen pendientes de confirmación.

## Dictamen ejecutivo

El proyecto no debe publicarse ni promocionarse todavía. Hay información claramente ficticia o de plantilla mezclada con datos aparentemente oficiales, y varios elementos comerciales no tienen una integración real detrás.

Los bloqueadores principales son:

1. El contacto visible de referencia aparece junto a otros teléfonos y correos distintos.
2. El contacto de WhatsApp usado en cinco páginas de cursos es `51999888777`, no el número de referencia ATOD.
3. Hay datos estructurados de una empresa genérica, una academia distinta, España y “equipos colombológicos”.
4. Las cinco páginas de cursos apuntan al mismo canonical y al mismo `og:url` de `tudominio.com`, por lo que se canibalizan y no representan URLs reales de ATOD.
5. Los formularios de contacto muestran éxito después de una espera de dos segundos, pero no envían datos a ningún endpoint.
6. Hay numerosos enlaces `#`, rutas inexistentes, documentos legales ausentes y botones sin destino.
7. Se muestran precios, garantías, tiempos de respuesta, cupos, visitas, bonos y resultados comerciales que requieren confirmación documental.

## Hallazgos críticos — prioridad P0

| ID | Hallazgo | Evidencia | Acción requerida |
|---|---|---|---|
| P0-01 | Schema de proveedor genérico y teléfono ficticio | `reparacion-compresoras.html:20-35`, también páginas de servicios equivalentes: `"Servicio Técnico Dental Especializado"`, `+1234567890`, España | Sustituir por la identidad legal/comercial real, teléfono oficial y área de servicio real; validar antes de indexar. |
| P0-02 | Schema de otra denominación y término incorrecto | `reparacion-unidades-odont.html:316-354` y repetido en páginas de servicios: `"Servicio Técnico de Equipos Colombológicos"`, `"equipos médicos colombológicos"` | Eliminar la plantilla y crear JSON-LD específico por página. “Colombológico” no corresponde al servicio odontológico descrito. |
| P0-03 | Curso con proveedor ficticio y dominio de prueba | `Curso-unidad-odontologica.html:12-40`, repetido en los cinco cursos: `Academia Técnica Dental`, `https://www.tudominio.com` | Confirmar proveedor real, URL definitiva y nombre comercial oficial. |
| P0-04 | Canonical y Open Graph incorrectos y duplicados | Los cinco cursos tienen el mismo canonical y `og:url`: `https://www.tudominio.com/curso-reparacion-unidades-odontologicas` | Definir una URL canónica real por curso bajo `atod.com.pe`. Añadir canonical a las demás páginas. |
| P0-05 | Formulario de contacto simulado | `js/main.js:850-866`: `setTimeout`, comentario “Simulación de petición real” y fetch comentado | Implementar endpoint seguro o integración real, validación servidor, protección anti-spam y confirmación verificable. |
| P0-06 | Contactos contradictorios | `contacto.html:279` usa `+51 999 999 999`; `contacto.html:289` usa `soporte@atod.com`; footer general usa `+51 904105051` e `info@atod.com.pe` | Confirmar un teléfono, WhatsApp, correo receptor y horarios oficiales; retirar los demás hasta validación. |
| P0-07 | WhatsApp de cursos no coincide con ATOD | `Curso-*.html` alrededor de las líneas 2478-2771: `https://wa.me/51999888777` | Confirmar el número comercial; actualizar mensajes por curso solo después de validarlo. |
| P0-08 | Rutas inexistentes y documentos legales ausentes | Menús de cursos/servicios enlazan `membresia.html`, `planes.html`, `politica-privacidad.html`, `terminos-condiciones.html` y otras rutas que no existen | Crear las páginas o retirar los enlaces. No publicar formularios sin política de privacidad y términos aplicables. |

## Inventario de datos de contacto

### Detectados

| Dato | Apariciones / ubicación | Estado |
|---|---|---|
| `+51 904 105 051` / `+51 904105051` | Footer de prácticamente todo el sitio; schemas de varias páginas | Es la referencia proporcionada para la auditoría, pero debe confirmarse como teléfono y WhatsApp oficiales. |
| `+51-904105051` | JSON-LD de varias páginas de servicios, por ejemplo `servicio-mantenimiento.html:30` | Misma referencia con formato inconsistente. Normalizar a formato internacional válido. |
| `+51 999 999 999` / `+51999999999` | `contacto.html:246`, `contacto.html:279` | Placeholder explícito; retirar. |
| `51999888777` | CTA de WhatsApp de cinco páginas de cursos | Número alternativo no documentado; validar o retirar. |
| `info@atod.com.pe` | Footer de las páginas | Parece correo oficial, pero requiere confirmación de recepción. |
| `soporte@atod.com` | `contacto.html:289` | Dominio distinto a `atod.com.pe`; probablemente provisional o incorrecto. |
| `tu@correo.com` | `contacto.html:241` | Placeholder de formulario; no es un destinatario, pero evidencia plantilla. |
| `012345678` | `servicio-plan-mantenimiento.html:1114,1145` y `servicio-plan-membresia.html:949,980` | Cadena de ejemplo dentro de lógica/recursos; revisar y eliminar si es visible o funcional. |
| `123456789` | `reparacion-compresoras.html:30`, `reparacion-piezas-mano.html:30`, `reparacion-unidades-odont.html:30` | Teléfono ficticio en JSON-LD. |

No se identificaron direcciones físicas, coordenadas, horarios operativos ni enlaces de Google Maps implementados de forma verificable. Deben confirmarse antes de completar `LocalBusiness`.

## Información empresarial y afirmaciones que requieren respaldo

### Repetidas en múltiples páginas

- “Más de 25 años de experiencia” en inicio, nosotros, cursos, servicios, footer y metadatos.
- “28 años de experiencia” en perfiles de equipo en `index.html:647` y `nosotros.html:370`.
- Contadores de “1200 reparaciones exitosas” y “450 clientes satisfechos”, por ejemplo `reparacion-unidades-odont.html:297-306`; los valores se cargan desde `data-target`.
- “Garantía escrita de 6 meses” en `reparacion-unidades-odont.html:257`.
- “Garantía de satisfacción de 30 días” y “sin cláusulas de permanencia” en `servicio-plan-mantenimiento.html:889`.
- Garantía extendida de 5 años, respuesta en 48/12 horas y respuesta en sitio de hasta 4 horas en `servicio-plan-mantenimiento.html:729-889`.
- “Visitas guiadas a consultorios con pacientes”, “clases bonus gratuitas”, grupos máximos de seis alumnos y atención posterior en las páginas de cursos.
- “Repuestos originales y compatibles con las principales marcas” en los carruseles de marcas.
- Logos de aproximadamente 27 marcas en `img/imagens_logos_SEO/`, que pueden interpretarse como representación, compatibilidad, alianza o autorización comercial. Deben verificarse individualmente.

### Identidad y redacción a validar

- `nosotros.html:225`: “ATOD Asistencia Técnica Odontológica & Desing” contiene una denominación y ortografía que no coinciden con “ATOD”/“Design” usados en otras páginas.
- `servicio-plan-mantenimiento.html:6`: el título usa `TOD`, no `ATOD`.
- Hay autores SEO distintos: “Servicio Técnico Dental Especializado”, “Academia Técnica Dental” y “ATOD”.
- Los schemas usan “Peru”, “España”, “Área de servicio” y “Lima, Perú” en páginas diferentes. Definir una cobertura oficial.

## Servicios técnicos y ofertas comerciales

### Datos que no deben considerarse oficiales sin confirmación

- Precios visibles: S/ 600, S/ 840 y S/ 1,080 en `servicio-plan-mantenimiento.html:737,787,841`.
- Plazos de respuesta de 48 horas, 12 horas y 4 horas.
- Garantías de 6 meses, 30 días y 5 años.
- Cobertura de repuestos, “precios competitivos” y “garantía total” en JSON-LD repetido.
- Atención inmediata, diagnósticos sin costo, traslados técnicos y disponibilidad en Lima/Perú.
- Marcas y equipos atendidos en páginas de reparación, periféricos, compresoras, piezas de mano y repotenciación.

El contenido de algunas páginas de servicio es prácticamente una plantilla común: la meta description, `og:title`, `og:description`, autor, JSON-LD y bloque de ofertas no corresponden al servicio específico. Debe hacerse una ficha de validación por servicio, con alcance, exclusiones, diagnóstico, traslado, garantía y precio solo cuando ATOD lo confirme.

## Cursos — inventario de información publicada

Páginas revisadas:

- `Curso-unidad-odontologica.html`
- `Curso-reparacion-pieza-mano.html`
- `Curso-compresora-dental.html`
- `Curso-perifericos.html`
- `Curso-Diseño-tecnico-ergonomia.html`

La página de listado `cursos.html` además muestra un sexto programa “PROXIMAMENTE”.

### Datos presentes que requieren validación individual

- Nombre, alcance y temario de cada curso.
- Duración; en ergonomía se declara “solo 2 meses” en `Curso-Diseño-tecnico-ergonomia.html:2480`.
- Modalidad presencial/blended; en `cursos.html` hay un typo: “Preencial”.
- Lima y “todo el Perú”.
- Instructor descrito como técnico con más de 25 años de experiencia, pero sin identidad completa verificable en el contenido común.
- Certificado, materiales, instrumentos profesionales, proyecto final y acompañamiento posterior.
- Métodos de pago, requisitos, fechas, horarios, cupos, política de cancelación y descuentos: no están definidos de forma completa y consistente.
- Promesas de clases bonus, visitas guiadas y práctica con pacientes.

### Problemas de consistencia detectados

- Las cinco páginas comparten el mismo title: `ATOD - Asistencia Tecnica odontologica`.
- Las cinco comparten el mismo description, canonical, `og:url`, imagen externa y proveedor schema.
- El CTA de WhatsApp de todas las páginas habla de “curso de piezas de mano”, incluso cuando la página corresponde a compresoras, periféricos, ergonomía o unidad odontológica.
- En el listado, las imágenes/alt no siempre corresponden al curso: por ejemplo, el “Curso de reparación de piezas de mano” aparece asociado a contenido de compresoras en el bloque siguiente.

## Redes sociales, enlaces externos y CTAs

### Enlaces vacíos o sin destino

- `href="#"` aparece de forma recurrente en menús desplegables, perfiles de equipo, redes sociales y CTAs.
- `contacto.html:315-321`: Facebook, Instagram y LinkedIn no tienen URL.
- `index.html` y `nosotros.html`: perfiles de Carlos Mendoza, Laura Vargas y Andrés Rivera tienen LinkedIn en `#`.
- `cursos.html:307`: el sexto curso tiene botón “Ver detalles del curso” con `href="#"`.
- `servicio-plan-mantenimiento.html:772,826,884`: botones “Adquirir plan” tienen `href="#"`.

### Enlaces externos dudosos o de prueba

- `https://www.tudominio.com/...`: dominio de prueba en canonical, Open Graph y schema de cursos.
- `https://web.whatsapp.com/`: compartir en artículos, no un enlace directo de conversación de ATOD.
- `https://wa.me/51999888777`: número no confirmado y mensaje fijo del curso de piezas de mano.
- `https://picsum.photos/...`: tres imágenes de planes de mantenimiento son placeholders remotos.
- `https://images.unsplash.com/...`: imágenes remotas en cursos y CSS; validar licencia, estabilidad y correspondencia con ATOD.
- `https://placehold.co...` en `js/main.js`: generador de placeholder dentro de la lógica de búsqueda/resultado.

## Formularios e integraciones

- `contacto.html` tiene `formContacto` sin `action` ni `method`.
- `js/main.js:850-866` bloquea el envío, espera dos segundos y muestra éxito; el `fetch('/api/contacto', ...)` está comentado.
- Los newsletters de todas las páginas tienen formulario sin endpoint real visible.
- El tracking del newsletter solo hace `console.log` en `js/main.js:675-682`; no hay Google Analytics, Google Tag Manager, Meta Pixel ni CRM configurados.
- No hay webhook, destinatario, almacenamiento, consentimiento explícito ni política de privacidad implementada.
- El script llama a `.appendChild` sobre el primer `.newsletter-form` en `js/main.js`; en páginas sin ese elemento podría producir error de ejecución. Debe probarse en cada plantilla.

## SEO y metadatos

### Fallos generales

- 32 HTML revisados; solo 5 páginas de cursos tienen canonical y solo esas tienen `og:url`; el resto no define canonical.
- Las cinco páginas de cursos comparten canonical/OG URL incorrectos.
- El `index.html` no tiene canonical ni Open Graph completo.
- Las páginas de artículos tienen titles genéricos “Articulo blog1/2/3 - ATOD”, description repetida de “Sobre Nosotros” y dos `<h1>` cada una.
- Las páginas de servicios reutilizan title/description/OG de reparación de unidades, aunque sean muebles, tablero eléctrico, cobertor, asesoría o repuestos.
- Hay keywords y authors que no corresponden al nombre oficial.
- Las imágenes de compartir son externas en cursos y no existe un `og:image` local y estable por página.
- No hay `robots.txt` ni `sitemap.xml`.

### Datos estructurados

El JSON-LD es sintácticamente parseable, pero semánticamente no es confiable todavía:

- Proveedores que no son ATOD.
- Teléfonos ficticios.
- País España en páginas peruanas.
- “Colombológicos”/“colombológicos”.
- `areaServed` genérico “Área de servicio”.
- Catálogo de ofertas genérico aplicado a páginas distintas.
- Cursos todos declarados como el mismo curso y proveedor.

La validez sintáctica del JSON no implica que Google deba aceptarlo como información verdadera.

## Contenido de relleno, plantilla o demostración

### Evidencias claras

- `Tu Empresa` en copyright de numerosas páginas, por ejemplo `servicio-mantenimiento.html:589`.
- `Logo Empresa` como alt en numerosos footers.
- Archivo `img/logos/logo-de-tu-sitio2.png` por nombre de plantilla.
- `tudominio.com` en metadatos y schema.
- `picsum.photos`, Unsplash y Placehold como fuentes de imágenes de prueba o externas.
- Teléfonos `123456789`, `+1234567890`, `+51 999 999 999` y `012345678`.
- Comentarios de desarrollo: “Simulación de petición real”, “Reemplazar con fetch”, “En producción...” y “Crear archivos de políticas si no existen”.
- `css/style.css:662` marca “CONTENIDO DEMO”; `css/style.css:912` marca “Sección de servicios de demostración”.
- `Coming soon`/`PROXIMAMENTE` en el sexto curso: debe confirmarse si es una página comercial o solo un bloque de desarrollo.

### Contenido posiblemente ficticio, no demostrado

- Testimonios escritos en `articulo-blog1.html` y `articulo-blog3.html`, por ejemplo el comentario de una supuesta higienista; no se muestra identidad verificable ni consentimiento.
- Nombres y perfiles de equipo: Carlos Mendoza, Laura Vargas y Andrés Rivera en `index.html`/`nosotros.html`; validar que sean personas reales, cargos y autorización de imagen.
- Fotografías de equipo, clientes, instalaciones, logos de clientes y casos de éxito: confirmar procedencia, derechos y relación real con ATOD.
- Galería y clientes: descriptions declaran “60 proyectos”, pero la auditoría no permite inferir que todas las imágenes representen proyectos reales de ATOD.

## Accesibilidad y calidad editorial relevante para publicación

- Se detectaron al menos 22 etiquetas `<img>` sin `alt`, principalmente artículos y páginas de servicios. Evidencia representativa: `articulo-blog1.html:243,292,354`, `articulo-blog2.html:267,312,348`, `servicio_fabricacion_cobertor.html:274`.
- Los artículos tienen dos `<h1>`; revisar títulos ocultos, duplicados o versiones desktop/mobile.
- Errores y variantes editoriales: “Asesoría/Aseoría”, “Preencial”, “Repotenciacion”, “mantenimiento,asesoría”, “A desarrollado/A brindado”, “adquision”, “relizar”, “próblermas”, “automáticos” sin coherencia de estilo.
- Nombres de archivo con tildes, espacios, typos y variantes (`servico_tablero_electrico`, `tabelro_electrico`, `bsnner.fw.png`, `iamgen1`) elevan el riesgo de enlaces rotos en hosting Linux.
- Los enlaces con `href="#"` son accesibles como enlaces aunque no tengan destino; deben ser botones o destinos reales.

## Referencias locales rotas o sospechosas

La revisión de referencias locales encontró múltiples rutas que no existen en la carpeta actual. Las más repetidas son:

`membresia.html`, `plan-mantenimiento.html`, `planes.html`, `politica-privacidad.html`, `terminos-condiciones.html`, `reparacion.html`, `reparacion-unidad-dental.html`, `elaboracion.html`, `mantenimiento.html`, `elaboracion-centro-estudio.html`, `elaboracion-tablero-electrico.html`, `fabricacion-muebles-en-melamina.html`, `repotenciacion-unidad-dental.html`, `repuestos-venta-instalacion.html` y `/cursos`.

También existe una referencia con espacios finales que puede romperse en servidor: `servicio-repuestos-venta-instalacion.html` referencia `img/imagenes-repuestos/imagen4.webp  `.

## Matriz de validación solicitada a ATOD

Antes de actualizar el código, ATOD debería proporcionar una fuente oficial para cada bloque:

| Bloque | Datos que faltan o deben confirmarse |
|---|---|
| Identidad | Razón social, nombre comercial exacto, RUC, logo oficial, denominación para schema y copyright. |
| Contacto | Teléfono, WhatsApp, correos receptores, dirección, horarios, cobertura, Maps y redes oficiales. |
| Empresa | Año real de inicio, experiencia, misión, visión, valores, certificaciones, alianzas, garantías y cifras. |
| Servicios | Alcance por servicio, marcas, equipos, tiempos, traslado, diagnóstico, repuestos, garantía, precios y exclusiones. |
| Cursos | Instructor, fechas, horario, duración, modalidad, ubicación, cupos, precio, pago, certificado, materiales, requisitos, cancelación y WhatsApp por curso. |
| Confianza | Testimonios autorizados, clientes publicables, casos reales, fotografías, logos y permisos de uso. |
| SEO | URLs definitivas bajo `atod.com.pe`, titles, descriptions, OG images, schema por tipo, sitemap y robots. |
| Integraciones | Endpoint o proveedor de formularios, destinatarios, consentimiento, anti-spam, analytics, pixel, CRM y políticas legales. |

## Orden recomendado de corrección

1. Congelar publicación y campañas.
2. Confirmar identidad, contacto, legalidad, cobertura y cifras.
3. Retirar inmediatamente placeholders, schemas ajenos, dominios de prueba, teléfonos ficticios y promesas no aprobadas.
4. Resolver formularios y documentos legales antes de captar leads.
5. Rehacer metadatos, canonical, Open Graph y JSON-LD página por página.
6. Reemplazar imágenes externas/provisionales por recursos aprobados y documentar derechos.
7. Corregir enlaces locales, rutas, `href="#"`, alt y jerarquía de encabezados.
8. Ejecutar pruebas de navegación, formularios, responsive, accesibilidad y validación de datos estructurados en un servidor de staging.

## Limitaciones de esta entrega

Esta auditoría es estática sobre los archivos disponibles. No se verificó la existencia real de los teléfonos, correos, empresas, clientes, instructores, marcas, garantías ni testimonios fuera del código. Tampoco se enviaron formularios ni se realizaron cambios. La revisión visual en navegador y la comprobación HTTP de enlaces externos deben ejecutarse en staging cuando se defina el servidor de prueba.
