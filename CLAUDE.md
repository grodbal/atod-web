# CLAUDE.md — ATOD

Las reglas generales están en AGENTS.md y son obligatorias. Este archivo solo añade detalles del proyecto; si algo se contradice, prevalece AGENTS.md.

@AGENTS.md

## Autorizaciones

- Desde el 20 de diciembre de 2026 `staging` ya no existe: se trabaja directamente sobre `main`, y lo que se integre en `main` se publica en producción (autorizado por el responsable). Comprobar la rama antes de editar.
- No ejecutar `commit`, `push`, merge ni despliegues sin autorización expresa. Una autorización vale solo para esa acción.
- `main` es producción: los cambios se hacen sobre ella con cuidado y se prueban en local antes de subirlos.
- Si aparece un problema fuera de lo solicitado, informarlo en lugar de corregirlo por cuenta propia.

## Arquitectura

Sitio estático de HTML, CSS y JavaScript, sin framework, dependencias ni compilación. Netlify publica la raíz del repositorio (`publish = "."`).

- Cada página es un HTML independiente en la raíz. El encabezado, el menú y el pie están repetidos en todas: un cambio en ellos debe aplicarse a todas las páginas.
- `js/site-config.js` debe cargarse antes que `js/main.js` en todas las páginas.
- `css/style.css` es la hoja compartida. Un cambio de selector puede afectar a todo el sitio.
- Todo archivo versionado en la raíz puede quedar accesible en la web, incluidos los `.md`. No escribir en ellos secretos ni datos privados.

## Formularios y UTM

Hay tres formularios operativos, todos con Netlify Forms: `contacto`, en `contacto.html`; `libro-reclamaciones`, en `libro-reclamaciones.html`; e `inscripcion`, en las seis páginas `inscripcion-curso-*.html`: una por curso y otra para el Programa Integral.

En `contacto`, conservar:

- `name="contacto"`, `method="POST"`, `data-netlify="true"`, `netlify-honeypot="bot-field"` y `action="/contacto.html"`.
- El campo oculto `form-name` con valor `contacto` y el campo trampa `bot-field`, oculto para las personas.
- Los campos ocultos `pagina_origen`, `servicio_interes`, `curso_interes`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` y `utm_term`.
- Los identificadores que usa `js/main.js`: `formContacto`, `mensajeExito`, `mensajeErrorContacto`, `btnEnviar`, `spinner` y `textoBtn`.
- El comportamiento de envío: validación, bloqueo de doble envío, éxito solo con respuesta 2xx y posibilidad de reintentar.

`js/main.js` rellena los UTM desde la URL de `contacto.html`; no se conservan al navegar entre páginas. También rellena `curso_interes` o `servicio_interes` con la página de ATOD desde la que llegó el visitante.

`inscripcion` reutiliza el código de envío y UTM de `contacto` en `js/main.js`, por lo que debe mantener los mismos identificadores, incluido `formContacto`. Las seis páginas comparten el mismo formulario: deben tener los mismos campos, y solo cambian el campo oculto `curso`, el `action` y los importes. Si cambia el precio o el temario de un curso, actualizar también su página de inscripción y, para el temario, las dos del Programa Integral, que reúne los cinco cursos.

En `libro-reclamaciones`, conservar los mismos atributos de Netlify, `form-name`, el campo trampa y los campos ocultos `subject`, `numero_hoja`, `fecha` y `menor_de_edad`. Todo campo que se envíe debe existir en el HTML. La copia para el consumidor solo se muestra tras una respuesta 2xx.

El newsletter usa Netlify Forms (formulario `newsletter`, con honeypot `bot-field`, `form-name` y el campo oculto `pagina_origen`). Está en el pie de todas las páginas y debe ser idéntico en todas. El aviso a `info@atod.com.pe` se configura en el panel de Netlify (Forms → Notifications), no en el código. Pendiente: crear esa notificación y actualizar la política de privacidad, que aún dice que la suscripción está deshabilitada.

## Datos corporativos

- Cambiar los datos primero en `js/site-config.js` y después buscar sus copias en el HTML y el JSON-LD, que no se actualizan solas.
- Un valor `null` significa «sin confirmar»: no completarlo ni mostrarlo.
- No cambiar precios, garantías, promesas comerciales ni perfiles del equipo sin confirmación. Los precios de los cursos aparecen varias veces en cada página: mantenerlos iguales.

## SEO, rutas y redirecciones

- Cada página lleva en el propio HTML su título, descripción, canonical, Open Graph y Twitter Card. `canonical` y `og:url` deben coincidir y usar `https://atod.com.pe`.
- Todos los pies de página enlazan a `politica-privacidad.html`, `terminos-condiciones.html` y `libro-reclamaciones.html`.
- Conservar el JSON-LD donde exista y comprobar que sea JSON válido.
- Al crear, renombrar o retirar una página, actualizar a la vez: archivo, enlaces internos, canonical, `og:url`, JSON-LD, `sitemap.xml`, `_redirects` y, si es un curso, `courseNames` en `js/main.js`.
- Las redirecciones son 301 de un solo salto. No eliminar las existentes ni crear bucles.
- Windows no distingue mayúsculas en los nombres de archivo, pero otros servidores sí. Comprobar el nombre real con `git ls-files`; que un enlace abra en Windows no basta.

## Netlify

- El contexto `staging` de `netlify.toml` copia `netlify/staging/_headers` y `netlify/staging/robots.txt` a la raíz durante el despliegue, para impedir la indexación.
- No ejecutar esa copia en local: sobrescribe el `robots.txt` público.
- `/_headers` está en `.gitignore` porque se genera. No versionarlo ni llevar el `noindex` a producción.

## Verificación

Servidor local, desde la raíz (`python3` en macOS y Linux):

```bash
python -m http.server 4174 --bind 127.0.0.1
```

Este servidor no aplica `_redirects`, cabeceras ni Netlify Forms; eso solo se puede probar en un despliegue.

Antes de dar un cambio por terminado, según lo que afecte:

- `git diff --check` y revisión del diff completo.
- `node --check js/main.js` y `node --check js/site-config.js`, con Node 8 o posterior.
- Enlaces, recursos, canonical, sitemap y JSON-LD, respetando mayúsculas y minúsculas.
- Anchos de 375, 390, 768, 1024, 1440 y 1920 px: sin desbordamiento horizontal, con menú móvil, sliders y galerías funcionando y sin errores en consola.
- Formulario y UTM sin envío real: abrir `contacto.html?utm_source=prueba` y comprobar los campos ocultos.

Informar qué se probó, dónde y qué quedó sin probar.

## Pendientes conocidos (15 de diciembre de 2026)

Retirar cada punto cuando se resuelva.

- Comprobar en un despliegue de staging que Netlify detecta los tres formularios, que llegan los envíos y que las redirecciones `Curso-*` funcionan.
- Los textos legales (política, términos y libro de reclamaciones) están pendientes de aprobación del responsable.
