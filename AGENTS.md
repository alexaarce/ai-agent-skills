# Instructions for coding assistants

This repository holds portable skills in `skills/<name>/SKILL.md`, plus short shared standards in `standards/`.

## Before every commit

1. Run the skill validator and fix anything it reports:

   ```
   node scripts/validar-skills.mjs
   ```

2. Run gitleaks over the whole history and the working tree. Do not commit if it finds anything:

   ```
   gitleaks git --redact .
   gitleaks dir --redact .
   ```

## Rules

- Do not add a skill that contains personal data, or data, templates or internal processes of any organization.
- Do not add absolute or user paths, email addresses or real names other than the author credit in `README.md`, `README.es.md` and `LICENSE`.
- Never write keys, tokens, passwords or other secrets in any file, including examples and CI.
- Do not add a gitleaks configuration that weakens its default rules.
- Do not change this repository's visibility or add collaborators unless the owner has given explicit written approval.
- Each skill follows the structure in `skills/aar-crear-skill/SKILL.md`. One rule lives in one place; other skills point to it.
- When a skill is added, removed or renamed, update `inventario.md` and both READMEs.
- Skill bodies stay in Spanish. `README.md` and this file stay in English.
