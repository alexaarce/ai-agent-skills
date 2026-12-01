# AI Agent Skills

[Leer en español](README.es.md)

Four portable skills for AI coding assistants that cover how to build personal AI apps, how to keep skills consistent, how to design app screens, and how to run a team of AI agents. Created by Alexandra Arce.

The skills themselves are written in Spanish. This README and the repository instructions are in English.

## What this repository shows

- **AI app architecture.** A provider-agnostic AI layer (swap cloud or local models by changing `.env`), a spending cap that fails closed, AI output checked against its source in code, local-first apps on `127.0.0.1` reached only through a private network, and a common data model.
- **Governance through skills.** One rule lives in one place, every skill has a fixed structure, changes are proposed and approved before they are saved, and a skill is only "saved" once the installed copy matches the repository.
- **Screen design.** Choosing a style family, a full mode for multi-step workflows and a light mode for quick daily mobile use, measurable limits for taps, scroll and controls, and a self-contained brief for whoever writes the code.
- **A team of agents.** Each agent has its own folder, scope, character, memory, spending limits and a local API, and is opened from a shared app panel. Agents propose; the person decides.

## Skills

| Skill | What it does | Example request |
|---|---|---|
| [`aar-crear-app`](skills/aar-crear-app/SKILL.md) | Create or rebuild an app, tool or agent: who it is for, strategy before code, tech stack, security, accessibility and AI without a fixed provider | «Monta una app para planificar comidas con lo que hay en la despensa.» |
| [`aar-crear-skill`](skills/aar-crear-skill/SKILL.md) | Create, fix, audit or publish a skill with a fixed structure and no duplicated or conflicting rules | «Crea una skill para resumir mis correos.» |
| [`aar-diseno-app`](skills/aar-diseno-app/SKILL.md) | Decide how an app looks and works: style, full or light mode, screen principles, redesign and the brief for developers | «Revisa las pantallas de esta app; no se entiende el flujo.» |
| [`aar-crear-miembro-team`](skills/aar-crear-miembro-team/SKILL.md) | Create or onboard a new member of the agent team: questions, pixel character, folder, engine and costs, local API and checklist | «Quiero un miembro nuevo del equipo para las finanzas.» |

The skill list and what each one owns: [`inventario.md`](inventario.md).

## Install

Each skill is a folder with a `SKILL.md` file that starts with `name` and `description`. Copy the folders inside `skills/` to wherever your assistant reads skills.

**Claude Code**

- For all your projects: copy each folder to `.claude/skills/` in your home folder.
- For one project: copy each folder to `.claude/skills/` inside that project.
- Restart the session and check that the skills are listed.

**Codex**

- Copy each folder to the skills folder Codex reads (see the Codex documentation for its current location).

**Other assistants**

- If the assistant supports skill folders, copy them there.
- If it does not, attach or paste the `SKILL.md` you need as instructions.

Platform-specific details live only in the `## Herramientas` section of each skill, so the rest works with any assistant.

## Standards

The skills point to short shared standards in [`standards/`](standards/):

- [`architecture.md`](standards/architecture.md): default stack, fixed folders, network and backups.
- [`data-model.md`](standards/data-model.md): table and field conventions.
- [`valores.json`](standards/valores.json): shared closed values.
- [`visual-identity.md`](standards/visual-identity.md): style families and palette roles.

A blank template for a new team member: [`examples/plantilla-miembro.md`](examples/plantilla-miembro.md).

## Checks

- `node scripts/validar-skills.mjs` checks that every skill has valid frontmatter, that `name` matches its folder, and that no email addresses or absolute user paths are present.
- CI runs the validator and gitleaks over the full history on every push.

## License

[MIT](LICENSE). Copyright (c) 2026 Alexandra Arce.
