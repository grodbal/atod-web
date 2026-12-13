# QA final posterior a correcciones — ATOD

Fecha: 12 de diciembre de 2026  
Alcance: 32 páginas HTML, recursos compartidos, navegación, contacto, SEO y contenidos comerciales.  
Estado: revisión estática y HTTP completada; revisión visual/interactiva pendiente por indisponibilidad del navegador.

## Resumen ejecutivo

| Área | Resultado |
|---|---|
| Páginas HTML revisadas | 32/32 revisadas individualmente |
| Rutas HTTP locales | 32/32 respondieron HTTP 200 |
| Referencias locales HTML/CSS/JS/imagen | 0 referencias faltantes |
| JavaScript | `node --check js/main.js` aprobado |
| SEO directo en HTML | Title, description, canonical y `og:url` presentes en 32/32 |
| Sitemap | 32/32 rutas corresponden a archivos existentes |
| Configuración central | `js/site-config.js` incluido en 32/32 páginas |
| Perfiles reales | Conservados: Wilfredo Rodriguez, Carmen Baldassari y Jhonar Quispe |
| Precios/promesas comerciales | No se detectaron cambios de importes en esta auditoría |
| Pruebas visuales responsive | Pendientes: navegador no disponible |
| Consola del navegador | Pendiente: navegador no disponible |

## Resultado por página

Todas las páginas de la tabla pasaron las verificaciones estáticas de estructura, scripts compartidos, SEO básico, referencias locales y respuesta HTTP. “Pendiente visual” significa que no se pudo comprobar mediante captura/render real, no que la página se considere visualmente aprobada.

| Página | HTTP / rutas | SEO / configuración | Contacto / contenido | Visual e interacción |
|---|---|---|---|---|
| `index.html` | OK | OK | Equipo real y enlaces centralizados OK | Pendiente visual |
| `nosotros.html` | OK | OK | Equipo real conservado OK | Pendiente visual |
| `servicios.html` | OK | OK | Navegación de servicios OK | Pendiente visual |
| `contacto.html` | OK | OK | Netlify Forms, honeypot, UTM y error/reintento OK | Pendiente formulario real |
| `cursos.html` | OK | OK | Enlaces a los cinco cursos OK | Pendiente visual |
| `blog.html` | OK | OK | Artículos próximos sin CTA falso OK | Pendiente visual |
| `galeria.html` | OK | OK | Referencias de imágenes OK | Pendiente galería visual |
| `clientes.html` | OK | OK | Contenido y contactos centralizados OK | Pendiente visual |
| `reparacion-unidades-odont.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `reparacion-compresoras.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `reparacion-piezas-mano.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `reparacion-perifericos.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `retapizado-sillones.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-asesoria-especializada.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-desarrollo-proyectos.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-elaboracion-centro-estudio.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-mantenimiento.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-muebles-melamina.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-plan-mantenimiento.html` | OK | OK | Tres CTAs de plan apuntan al WhatsApp oficial | Pendiente visual |
| `servicio-plan-membresia.html` | OK | OK | Precios y beneficios existentes conservados | Pendiente visual |
| `servicio-repotenciacion.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio-repuestos-venta-instalacion.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servicio_fabricacion_cobertor.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `servico_tablero_electrico.html` | OK | OK | Landing independiente conservada; contacto OK | Pendiente visual |
| `Curso-unidad-odontologica.html` | OK | OK | WhatsApp específico del curso OK | Pendiente visual/interacción |
| `Curso-reparacion-pieza-mano.html` | OK | OK | WhatsApp específico del curso OK | Pendiente visual/interacción |
| `Curso-compresora-dental.html` | OK | OK | WhatsApp específico del curso OK | Pendiente visual/interacción |
| `Curso-perifericos.html` | OK | OK | WhatsApp específico del curso OK | Pendiente visual/interacción |
| `Curso-Diseño-tecnico-ergonomia.html` | OK | OK | WhatsApp específico del curso OK | Pendiente visual/interacción |
| `articulo-blog1.html` | OK | OK | CTA WhatsApp oficial; testimonios no verificados retirados | Pendiente visual |
| `articulo-blog2.html` | OK | OK | CTA WhatsApp oficial; testimonios no verificados retirados | Pendiente visual |
| `articulo-blog3.html` | OK | OK | CTA WhatsApp oficial; testimonios no verificados retirados | Pendiente visual |

## Verificaciones técnicas ejecutadas

### Contacto, WhatsApp y mensajes

- La configuración central mantiene `+51 904 105 051`, `tel:+51904105051` y `https://wa.me/51904105051`.
- Los enlaces directos de cursos usan mensajes específicos para unidades odontológicas, piezas de mano, compresoras, periféricos y diseño/ergonomía.
- Los planes usan mensajes contextualizados con el plan básico, profesional o premium.
- No quedan referencias a `web.whatsapp.com`, teléfonos ficticios ni números anteriores.
- La normalización dinámica se carga después de `js/site-config.js` y antes de la lógica de `js/main.js`.

### Netlify Forms

`contacto.html` contiene:

- `name="contacto"`.
- `method="POST"`.
- `data-netlify="true"`.
- `netlify-honeypot="bot-field"`.
- Campo oculto `form-name` con valor `contacto`.
- Campos ocultos de página de origen y UTM.
- Validación, estado de carga, bloqueo de doble envío y error solo cuando la respuesta no es 2xx.

No se envió un formulario real porque implicaría una transmisión externa y el navegador no estuvo disponible.

### SEO y rutas

- Las etiquetas SEO principales están directamente en el HTML; no dependen de JavaScript.
- `robots.txt` y `sitemap.xml` responden correctamente.
- Las 32 entradas del sitemap corresponden a archivos existentes.
- Se corrigió una regresión detectada en todos los enlaces al curso de ergonomía: usaban `Curso-Diseño-tecnico-ergonomia.html`, mientras la ruta real es `Curso-Disen%CC%83o-tecnico-ergonomia.html`.
- La corrección se aplicó en menús, tarjeta de cursos y enlace interno de la propia página del curso.

### Precios, promesas y landings independientes

- Se inspeccionaron los cambios comerciales visibles y no se detectaron modificaciones de importes, cuotas, duración, módulos o precios existentes durante esta auditoría.
- Las landings independientes conservaron su estructura y contenido de servicio; la revisión solo corrigió rutas, contacto, SEO y datos provisionales solicitados.
- Las promesas existentes permanecen visibles; las afirmaciones no verificadas retiradas en la corrección anterior quedan documentadas en `INFORME_CORRECCIONES_ATOD.md`.

## Correcciones realizadas durante esta QA

1. Normalización de todos los enlaces al curso de diseño técnico y ergonomía a la ruta Unicode codificada que coincide con el archivo real, canonical y sitemap.
2. Validación posterior de las 32 páginas por HTTP local.
3. Confirmación de cero referencias locales faltantes después de la corrección.

## Pruebas no ejecutadas por limitación del entorno

El host de navegador informó `browser access host is unavailable`. Por ello no se marcaron como aprobadas las siguientes pruebas:

- Capturas y comparación visual a 375, 390, 768, 1024, 1440 y 1920 px.
- Desbordamiento horizontal, textos cortados, alineación y calidad visual de imágenes mediante render.
- Menú móvil, submenús, sliders, galerías, modales, carruseles y navegación por clic.
- Errores de consola del navegador.
- Envío real a Netlify Forms y confirmación del mensaje de éxito.
- Verificación visual de calidad de las imágenes optimizadas.

Las comprobaciones estáticas no sustituyen estas pruebas visuales ni de interacción.

## Estado final y pendientes

- No se realizó commit, push ni despliegue.
- Pendiente ejecutar una pasada visual/interactiva en Chrome o Playwright disponible.
- Pendiente probar el formulario en un entorno Netlify/staging real.
- Pendiente confirmar que `info@atod.com.pe` sea una bandeja receptora operativa.
- Pendiente validar externamente enlaces, analítica, políticas legales y servicios de terceros.

## Corrección posterior solicitada: footer responsive

- Se detectó que una regla global responsive de `.container` anulaba el padding del footer en pantallas pequeñas.
- Se añadió un padding lateral específico de `1.25rem` a `.footer-content > .container` para evitar que el contenido quede pegado al borde.
- El logo del footer quedó limitado a `140px` hasta 768px y `120px` hasta 480px.
- Se mantuvo intacto el tamaño de escritorio.
- La corrección fue validada estáticamente en las 32 páginas; la captura visual responsive continúa pendiente mientras el navegador no esté disponible.

## Preparación posterior para despliegue de prueba

- Se normalizaron las rutas públicas con slugs ASCII, minúsculos y separados por guiones:
  - `curso-unidad-odontologica.html`
  - `curso-reparacion-pieza-mano.html`
  - `curso-compresora-dental.html`
  - `curso-perifericos.html`
  - `curso-diseno-tecnico-ergonomia.html`
  - `servicio-fabricacion-cobertor.html`
  - `servicio-tablero-electrico.html`
- Se actualizaron enlaces internos, canonical, Open Graph, sitemap y el mapa de mensajes de cursos.
- `_redirects` contiene redirecciones 301 de un solo salto desde las rutas antiguas. No se configuraron destinos que vuelvan a una ruta antigua.
- `netlify.toml` define el directorio raíz del proyecto como `publish = "."`.
- El trabajo se realizó exclusivamente dentro de `WEB COMPLETA ATOD`. No se accedió ni modificó ningún repositorio independiente de las landings.
- Se conservaron los perfiles de Wilfredo Rodriguez, Carmen Baldassari y Jhonar Quispe.
- No se modificaron precios, garantías ni promesas comerciales confirmadas.
- El newsletter permanece deshabilitado hasta disponer de una integración real.

### Activación y prueba de Netlify Forms

1. Crear un nuevo sitio en Netlify usando como directorio de publicación la raíz de este proyecto.
2. Desplegar una rama de prueba; Netlify detectará el formulario `name="contacto"` por `data-netlify="true"` y el campo oculto `form-name`.
3. En Netlify, abrir `Forms` y confirmar que aparece el formulario `contacto`.
4. Configurar notificaciones hacia el destinatario corporativo confirmado; no usar un correo provisional sin autorización.
5. Probar desde staging con un nombre y correo de prueba, verificando que llegan `pagina_origen`, `servicio_interes`, `curso_interes` y los campos UTM.
6. Confirmar que la interfaz solo muestra éxito con una respuesta HTTP 2xx y que una respuesta fallida permite reintentar.
7. Configurar honeypot, límites anti-spam y consentimiento conforme a la política legal real antes de campañas.

### Capturas y pruebas visuales

No se generaron capturas en esta sesión. El navegador integrado continúa devolviendo `browser access host is unavailable` y no hay instalaciones locales de Playwright, Puppeteer ni Chromium disponibles (`require.resolve`/`command -v` no encontraron un ejecutable). No se instalaron dependencias ni se fabricaron capturas de reemplazo.

Cuando Chromium esté disponible, ejecutar en la raíz del proyecto:

```bash
npx playwright install chromium
npx playwright test
```

La pasada debe capturar como mínimo `index.html`, `servicios.html`, `cursos.html`, `contacto.html`, `blog.html` y una landing de servicio en 375, 390, 768, 1024, 1440 y 1920 px; además debe revisar consola, desbordamiento horizontal, menú móvil, slider, galería, botones WhatsApp y formulario.

No se considera aprobada ninguna prueba visual o interactiva hasta ejecutarla con un navegador real.
