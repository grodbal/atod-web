# ATOD — Web corporativa

## Estructura

- HTML en la raíz: páginas públicas, servicios, cursos y blog.
- `css/`: estilos globales.
- `js/site-config.js`: datos corporativos y configuración centralizada.
- `js/main.js`: navegación, formularios, UTM y componentes interactivos.
- `img/`: imágenes, logos, WebP y recursos visuales.
- `netlify.toml`, `_redirects`, `_headers` y `netlify/`: configuración de Netlify y protección de staging.
- `sitemap.xml` y `robots.txt`: indexación de producción.

## Ejecución local

Desde la raíz del proyecto:

```bash
python3 -m http.server 4174 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4174/index.html`. No probar formularios contra producción.

## GitHub y ramas

- `main`: producción. Requiere autorización explícita.
- `staging`: integración candidata a revisión protegida.
- `integration/*`: trabajo de integración y validación.

Flujo recomendado:

```bash
git fetch origin --prune
git switch -c integration/nombre-descriptivo origin/staging
git diff --check
git push -u origin integration/nombre-descriptivo
```

Los cambios deben revisarse y probarse antes de fusionarse a `staging` o `main`. No usar force push.

## Actualización de contenidos

Actualizar contenido conservando títulos, descripciones, canonicales, Open Graph, JSON-LD, atributos `alt`, rutas normalizadas y datos corporativos oficiales. No introducir datos legales o comerciales no confirmados.

Las imágenes originales no se eliminan hasta comprobar que no tienen referencias activas. Las versiones WebP deben corresponder al contenido correcto y conservar proporciones.

## Publicación

La publicación de staging debe realizarse únicamente desde la rama configurada para staging y verificarse mediante HTTP real, incluyendo `X-Robots-Tag` y `robots.txt`. La producción debe continuar vinculada a `main`.

## Recuperación

Antes de integrar cambios, registrar el commit de `staging` y crear una referencia local de respaldo. Para inspeccionar una versión anterior:

```bash
git show <commit>:ruta/al/archivo
git switch --detach <commit>
```

No ejecutar `reset --hard`, eliminar ramas ni sobrescribir referencias sin autorización explícita.
