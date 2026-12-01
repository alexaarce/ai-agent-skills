# Arquitectura base de una app

Convenciones por defecto para una app nueva. La skill `aar-crear-app` apunta aquí. Una excepción se escribe en la estrategia de la app, con su motivo.

## Tecnología

- Node con TypeScript sin compilar (el propio Node quita los tipos), servidor de Node y páginas sin framework.
- Python solo para recoger y analizar datos.
- React con Vite solo con el motivo escrito en la estrategia.
- Un solo lenguaje por app, salvo motivo escrito.
- Pocas dependencias, con versión fija.

## Datos

- Una base SQLite por app, dentro de su carpeta `data/`.
- Tablas, campos y valores comunes: `data-model.md` y `valores.json`, en esta misma carpeta.

## Carpetas y archivos fijos

| Ruta | Qué lleva |
|---|---|
| `src/` | Código del servidor y de la capa de IA |
| `public/` | Páginas, `tokens.css` y `app.css` |
| `config/` | Ajustes y textos de la pantalla |
| `prompts/` | Instrucciones para el modelo |
| `data/` | Base de datos y `consumo-ia.jsonl` (no sube al repositorio) |
| `docs/` | Estrategia, decisiones y diseño |
| `.env.example` | Variables sin valores |
| `AGENTS.md` | Instrucciones para cualquier asistente de código; `CLAUDE.md` solo apunta aquí |
| `CAMBIOS.md` | Un bloque por versión |

## Red

- La app escucha en `127.0.0.1`, en el puerto que le asigna el panel de apps.
- Se ve desde otros aparatos solo por una red privada, nunca abierta a internet.

## Copias

- Copia diaria de los datos.
- Copia fuera del disco.
- Restauración probada, con su fecha apuntada.
- Antes de cambiar datos reales: copia y forma de deshacer.

## Familias de estilo

- Tres familias: design system de apps (privadas), Fantásticas (lo público) y especial o de cliente. Detalle: `visual-identity.md`.
