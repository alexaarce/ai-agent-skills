# AI Agent Skills

[Read in English](README.md)

Cuatro skills portables para asistentes de IA de código: cómo construir apps personales con IA, cómo mantener las skills coherentes, cómo diseñar las pantallas de una app y cómo llevar un equipo de agentes de IA. Creadas por Alexandra Arce.

Las skills están escritas en español. El [README en inglés](README.md) y las instrucciones del repositorio (`AGENTS.md`) están en inglés.

## Qué enseña este repositorio

- **Arquitectura de apps con IA.** Una capa de IA sin proveedor fijo (se cambia de modelo en la nube o local tocando solo `.env`), un tope de gasto que falla cerrado, lo que saca la IA comprobado por código contra su origen, apps locales en `127.0.0.1` a las que se llega solo por una red privada, y un modelo de datos común.
- **Gobernanza por skills.** Cada regla vive en un solo sitio, toda skill tiene una estructura fija, los cambios se proponen y se aprueban antes de guardarse, y una skill solo está "guardada" cuando la copia instalada es igual a la del repositorio.
- **Diseño de pantallas.** Elegir una familia de estilo, un modo completo para procesos de varios pasos y un modo ligero para el uso diario y corto en el móvil, máximos medibles de toques, scroll y controles, y un encargo autosuficiente para quien programa.
- **Un equipo de agentes.** Cada agente tiene su carpeta, su alcance, su personaje, su memoria, sus topes de gasto y una API local, y se abre desde un panel de apps común. Los agentes proponen; la persona decide.

## Skills

| Skill | Qué hace | Frase de ejemplo |
|---|---|---|
| [`aar-crear-app`](skills/aar-crear-app/SKILL.md) | Crear o rehacer una app, herramienta o agente: para quién es, estrategia antes de programar, tecnología, seguridad, accesibilidad e IA sin proveedor fijo | «Monta una app para planificar comidas con lo que hay en la despensa.» |
| [`aar-crear-skill`](skills/aar-crear-skill/SKILL.md) | Crear, corregir, auditar o publicar una skill con estructura fija y sin reglas repetidas ni contradichas | «Crea una skill para resumir mis correos.» |
| [`aar-diseno-app`](skills/aar-diseno-app/SKILL.md) | Decidir cómo se ve y se usa una app: estilo, modo completo o ligero, principios de pantalla, rediseño y encargo para quien programa | «Revisa las pantallas de esta app; no se entiende el flujo.» |
| [`aar-crear-miembro-team`](skills/aar-crear-miembro-team/SKILL.md) | Crear o dar de alta un miembro nuevo del equipo de agentes: preguntas, personaje pixel, carpeta, motor y gasto, API local y checklist | «Quiero un miembro nuevo del equipo para las finanzas.» |

Lista de skills y de qué es dueña cada una: [`inventario.md`](inventario.md).

## Instalación

Cada skill es una carpeta con un archivo `SKILL.md` que empieza por `name` y `description`. Copia las carpetas de `skills/` al sitio donde tu asistente lee las skills.

**Claude Code**

- Para todos tus proyectos: copia cada carpeta a `.claude/skills/` dentro de tu carpeta personal.
- Para un solo proyecto: copia cada carpeta a `.claude/skills/` dentro de ese proyecto.
- Reinicia la sesión y comprueba que las skills salen en la lista.

**Codex**

- Copia cada carpeta a la carpeta de skills que lee Codex (mira la documentación de Codex para su ubicación actual).

**Otros asistentes**

- Si el asistente admite carpetas de skills, cópialas ahí.
- Si no, adjunta o pega como instrucciones el `SKILL.md` que necesites.

Lo que depende de una plataforma vive solo en la sección `## Herramientas` de cada skill, así que el resto funciona con cualquier asistente.

## Estándares

Las skills apuntan a unos estándares cortos y comunes en [`standards/`](standards/):

- [`architecture.md`](standards/architecture.md): tecnología por defecto, carpetas fijas, red y copias.
- [`data-model.md`](standards/data-model.md): convenciones de tablas y campos.
- [`valores.json`](standards/valores.json): valores cerrados comunes.
- [`visual-identity.md`](standards/visual-identity.md): familias de estilo y papel de cada color.

Plantilla en blanco para un miembro nuevo del equipo: [`examples/plantilla-miembro.md`](examples/plantilla-miembro.md).

## Comprobaciones

- `node scripts/validar-skills.mjs` comprueba que cada skill tiene un encabezado válido, que `name` coincide con su carpeta y que no hay correos ni rutas absolutas de usuario.
- La integración continua corre el validador y gitleaks sobre todo el historial en cada push.

## Licencia

[MIT](LICENSE). Copyright (c) 2026 Alexandra Arce.
