# Actualización final de datos corporativos — ATOD

Fecha: 12 de diciembre de 2026  
Proyecto: `WEB COMPLETA ATOD`  
Rama: `staging`

## Datos confirmados implementados

- Nombre comercial: ATOD.
- Dominio: `https://atod.com.pe`.
- Correo: `info@atod.com.pe`.
- Teléfono y WhatsApp: `+51 904 105 051` / `+51904105051`.
- Cobertura: todo el Perú.
- Facebook oficial: `https://www.facebook.com/atodydesign`.
- Responsable confirmado del tratamiento: `WILFREDO RODRIGUEZ CARRRION`.

La fuente central es `js/site-config.js`. Los campos no disponibles permanecen como `null` dentro de la configuración de privacidad/redes y no se renderizan en las páginas.

## Cambios aplicados

- Footer de las 32 páginas: se sustituyó la referencia geográfica a Lima por “Todo el Perú” y se añadió Facebook oficial.
- Contacto: se añadió el enlace oficial de Facebook junto al teléfono, WhatsApp y correo.
- Redes no confirmadas: no existen enlaces ni iconos de Instagram, YouTube, LinkedIn, TikTok u otras redes.
- JSON-LD: proveedores normalizados como `Organization`, con nombre ATOD, URL, correo, teléfono, área de servicio Perú y Facebook oficial; se eliminaron ubicaciones físicas no confirmadas de los cursos.
- Se eliminaron textos visibles de aviso de privacidad y términos “pendientes”; las URLs legales continúan nulas internamente hasta recibir textos validados.
- Netlify Forms no fue modificado.
- No se modificaron precios, garantías, promesas comerciales ni perfiles reales del equipo.

## Información legal pendiente

No se publican todavía los siguientes datos porque no fueron confirmados:

- Razón social y RUC.
- Dirección física y horarios de atención.
- Instagram y YouTube.
- Aviso de privacidad, términos y condiciones, base legal y texto final de consentimiento.
- Plazos de conservación, transferencias, derechos del titular y canal legal de atención.
- Derechos de uso de imágenes, logos, marcas, clientes y fotografías.

El responsable del tratamiento sí está registrado internamente en la configuración central, pero no se presenta como una política legal definitiva.

## Validaciones

- 32 páginas HTML mantienen la configuración central cargada.
- 32/32 contienen cobertura y enlace oficial de Facebook.
- Todos los `mailto` apuntan a `info@atod.com.pe`.
- JSON-LD parseable en las páginas revisadas.
- No quedan referencias a correos provisionales ni redes sociales no confirmadas.
- Netlify Forms mantiene `data-netlify`, `form-name`, honeypot, UTM y lógica de envío validada.
- `node --check js/main.js` aprobado.

## Git y publicación

- Cambios exclusivamente en `WEB COMPLETA ATOD`, rama `staging`.
- No se modificaron repositorios independientes.
- No se hizo merge hacia `main`.
- No se publicó directamente en `atod.com.pe`.
