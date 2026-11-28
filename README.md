# Mi pequeño cajón

Blog personal en Next.js + TypeScript. Base inicial para trabajar en VS Code y publicar en Vercel desde GitHub.

## Estado de esta entrega

- Página inicial y ruta `/admin` informativa. No existe todavía un panel operativo ni autenticación.
- Modelos y catálogo de widgets extensibles. Los widgets todavía no se renderizan.
- Fondos de referencia y alternativos preparados; aún no existe selector.
- Supabase es una integración pendiente, no una base de datos conectada.
- Ningún repositorio remoto ni despliegue se crea al ejecutar el proyecto.

## Desarrollo

Requiere Node.js 22 LTS o posterior compatible, npm y Git.

1. Abrir esta carpeta en VS Code.
2. Ejecutar `npm install`.
3. Ejecutar `npm run dev` y abrir http://localhost:3000.
4. Verificar con `npm run typecheck` y `npm run build`.

## Estructura

```text
src/app/                 Página pública, estilos y ruta administrativa
src/lib/types.ts         Contratos de publicaciones, eventos y widgets
src/lib/widgets.ts       Catálogo ampliable de widgets
src/lib/seed.ts          Contenido de ejemplo, aún sin conectar
src/lib/supabase.ts      Cliente opcional; no contiene credenciales
public/backgrounds/     Fondos locales
supabase/PLAN.md         Diseño previsto de datos y permisos
```

## Secuencia de configuración

1. Verificar entorno y compilación local.
2. Crear repositorio personal privado en GitHub y subir esta estructura.
3. Importar el repositorio en Vercel, elegir Next.js y mantener la raíz del proyecto. La rama `main` será producción.
4. Comprobar un despliegue automático con un segundo commit.
5. Crear Supabase, acordar región y aplicar una migración revisada.
6. Configurar las variables del archivo `.env.example` en `.env.local` y en Vercel. Nunca subir `.env.local`.
7. Implementar Auth y permisos antes de habilitar escrituras desde `/admin`.

Los cambios de código activan un despliegue. Los cambios de contenido se guardarán en la base de datos sin reconstruir el sitio. Las migraciones de base de datos tendrán un flujo propio; no se aplican automáticamente por subir código.

No publicar claves `service_role` ni contraseñas en el navegador, GitHub o variables con prefijo `NEXT_PUBLIC_`.

La imagen `estrellas-referencia.jpeg` fue proporcionada como referencia por la persona propietaria del proyecto. Los otros fondos son SVG locales.
