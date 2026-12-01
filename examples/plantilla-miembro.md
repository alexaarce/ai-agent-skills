# Plantilla de un miembro de Team

Rellena esta plantilla antes de dibujar o programar un miembro. Sigue la skill `aar-crear-miembro-team`.

## Las 13 respuestas

1. Nombre y rol: `<nombre>` · `<rol>`
2. Personaje: `<princesa | caballera | maga | exploradora | otro>`
3. Rasgos: `<pelo, piel, gafas, accesorios>`. Representa a: `<quien usa la skill | otra persona>`
4. Color de su ropa: `<uno de los seis de la paleta>`
5. Qué hace, en tres frases:
   - `<frase 1>`
   - `<frase 2>`
   - `<frase 3>`
6. Qué no hace nunca: `<lista>`
7. Qué puede ver (solo lectura por defecto): `<apps, carpetas, calendarios>`
8. Cómo habla: `<tono>` · `<idioma>`
9. Modelo de IA y tope al mes: `<modelo>` · `<USD>`
10. Lado: `<Personal | Trabajo>`
11. ¿Nuevo o evoluciona algo? `<nuevo | qué evoluciona>`
12. Con quién trabaja y qué le pasa a quién: `<lista>`
13. ¿Hace falta conectar algo nuevo? `<no | qué>`

## Carpeta

```
AAR_<Rol>/
  ESTRATEGIA.md
  DECISIONES.md
  CAMBIOS.md
  README.md
  AGENTS.md
  CLAUDE.md            (solo apunta a AGENTS.md)
  persona/
    APRENDIZAJES.md
  prompts/
  assets/
  config/
    rituales.json      (todo apagado al nacer)
    ajustes.json       (motor, modelos, modo y topes; sin secretos)
    conectores.json
  memoria/
    MEMORIA.md
    cierres/
  fuentes/
  pedidos/
  data/
    consumo-ia.jsonl
```

## Estado del alta

- [ ] Respuestas escritas
- [ ] Personaje aprobado
- [ ] Estrategia aprobada
- [ ] Versión mínima en modo borrador
- [ ] Líneas del alta en `CAMBIOS.md`
- [ ] Disponible en el panel de apps
