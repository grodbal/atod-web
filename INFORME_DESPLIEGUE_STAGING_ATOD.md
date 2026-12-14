# Informe de despliegue controlado de staging — ATOD

Fecha: 2026-12-13  
Repositorio: `grodbal/atod-web`  
Rama de trabajo: `integration/atod-unified`  
Commit integrado: `7b075e216cfcb3ad1c184fd7183da23e27288d2d`

## Estado de GitHub

- `origin/main`: `329b8decece93059e4a8222867f95a264c101140`.
- `origin/staging`: `7b075e216cfcb3ad1c184fd7183da23e27288d2d`.
- `origin/integration/atod-unified`: `7b075e216cfcb3ad1c184fd7183da23e27288d2d`.
- La actualización de `staging` fue fast-forward desde la integración; no se utilizó force push.
- Se conserva la referencia local `refs/backup/atod-staging-before-unified-2026-12-13` apuntando a `5b00b618e07b12e3905be0cc8c56399e17bbaf8e`.
- No se modificó `main`.

El primer push HTTPS quedó esperando respuesta, pero terminó publicando la rama de integración. La verificación posterior confirmó la referencia remota y permitió actualizar staging normalmente.

## Netlify

`netlify.toml` define `publish = "."`. En el contexto `staging`, el comando configurado es:

```text
cp netlify/staging/_headers _headers && cp netlify/staging/robots.txt robots.txt
```

Esto hace que el despliegue de staging genere un `robots.txt` raíz con `Disallow: /` y publique el header:

```text
X-Robots-Tag: noindex, nofollow, noarchive
```

La URL exacta del branch deploy y el estado HTTP de Netlify no pudieron verificarse porque no hay acceso al proyecto Netlify ni a su identificador de sitio en las herramientas disponibles. No se declara el despliegue como confirmado ni se inventa una URL.

## Investigación de robots.txt en producción

Comprobación real:

- `https://atod.com.pe/`: HTTP 200, servidor Netlify.
- `https://atod.com.pe/robots.txt`: HTTP 404.

Comparación del repositorio:

- `origin/main` no contiene `netlify.toml` ni `robots.txt`.
- `origin/staging` y `integration/atod-unified` contienen `netlify.toml`.
- La integración contiene `robots.txt` público y `netlify/staging/robots.txt` protegido.
- El archivo raíz de integración permite rastreo y referencia el sitemap de producción.

Causa: el sitio de producción continúa construyéndose desde `main`, que no tiene un `robots.txt` raíz ni una regla de build que lo genere. Por eso Netlify devuelve 404. La causa está documentada; no se aplicó corrección en producción por restricción expresa.

## Producción

No se ejecutó ningún push a `main`, no se modificó DNS, dominio ni correo y no se inició un despliegue manual de producción. El dominio principal siguió respondiendo desde Netlify con el contenido anterior. La respuesta de producción no muestra el header `X-Robots-Tag` de staging.

## Pruebas de staging pendientes

No se pudieron ejecutar todavía contra una URL real:

- Verificación HTTP de `X-Robots-Tag` y `robots.txt`.
- Navegación de las 33 páginas en los cuatro viewports.
- Consola, solicitudes fallidas, Lighthouse/PageSpeed y Core Web Vitals.
- Validación externa de Netlify Forms y UTM.
- Revisión de CTA, sliders, galerías y WebP sobre el deploy.

Las pruebas locales y estáticas están documentadas en `INFORME_AUDITORIA_CALIDAD_ATOD_UNIFIED.md`.

## Recomendación

Proporcionar acceso al proyecto Netlify o la URL exacta del branch deploy para completar la verificación HTTP. Antes de publicar en producción deberá añadirse, con autorización separada, un `robots.txt` raíz a la rama `main` o una configuración equivalente de producción.

La política de privacidad continúa pendiente de aprobación legal.
