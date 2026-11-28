# Diseño inicial de base de datos (pendiente de crear)

Este documento no ejecuta SQL ni conecta ninguna cuenta.

| Tabla | Propósito |
| --- | --- |
| profiles | Usuario de Auth y rol admin/superadmin. El usuario no puede asignarse un rol. |
| posts | Título, texto, categoría, borrador/publicado, fechas y autor. |
| media | Metadatos de imágenes, audio, video y adjuntos en Storage. |
| post_media | Archivos asociados a cada publicación. |
| backgrounds | Fondos disponibles y ajustes de posición/repetición. |
| site_settings | Identidad, tema y fondo activo. |
| widgets | Tipo, título, orden, visibilidad y configuración JSON. |
| events | Fecha, título, nota y visibilidad pública. |
| outfits | Capas y prendas del futuro personaje. |

## Acceso previsto

- Visitante: solo lectura de contenido publicado, eventos públicos y configuración pública; sin registro.
- Admin: gestionar contenido, medios, apariencia y widgets.
- Superadmin: además gestionar roles y configuración avanzada.
- RLS activa en todas las tablas expuestas y políticas de Storage que verifiquen roles.
- Primer superadministrador asignado de forma controlada desde Supabase, nunca mediante registro público ni metadatos editables por el usuario.
- Borradores y archivos privados deben permanecer inaccesibles para visitantes.
- Preferencias de outfit del visitante se podrán guardar localmente sin cuenta.
- Música, calendario y muñeca serán módulos. Añadir un tipo nuevo requiere implementar su componente y registrar su configuración; el panel podrá activar y ordenar tipos ya implementados.

Antes de la migración: crear cuenta/proyecto Supabase, elegir región y confirmar el email del primer administrador.
