---
name: "aar-crear-skill"
description: "Úsala para crear, corregir, auditar o publicar una skill. Da la estructura fija de una skill, las reglas para que no se repitan ni se contradigan, y el proceso para cambiarlas y comprobar que se guardaron."
---

# Crear y mantener skills

Esta skill dice cómo se construye una skill y cómo se cambia. No guarda reglas de ningún proyecto. El inventario de skills vive en `inventario.md`, en la raíz de este repositorio.

## 1. Dónde se cambian las skills

- Las skills solo se crean y se cambian en este repositorio.
- Los demás chats las usan, no las cambian. Si en otro chat sale una decisión nueva, ese chat la deja escrita en una frase para traerla aquí: `Para la skill <nombre>: <la regla en una frase>`.
- Un agente con carpeta propia deja esa frase en su `CAMBIOS.md` al cerrar la tanda, con el motivo y la prueba si la hay. Quien mantiene este repositorio la recoge de ahí en la siguiente revisión. Ningún agente edita una skill ni escribe en este repositorio.
- Toda skill la valida la persona dos veces: a la propuesta (qué entra y qué no) y al guardarla. Lo rechazado se queda escrito con el motivo para que no vuelva a pedirse.
- Una decisión que la persona dice en un chat y no llega a la skill no existe para los demás chats. Se recoge y se trae aquí.

## 2. Tipos de skill y prefijo

| Tipo | Prefijo | Qué lleva | Qué no lleva |
|---|---|---|---|
| Personal | `aar-` (las iniciales de quien la escribe) | Cómo trabaja la persona en cualquier proyecto: voz, contraste, terceros, notas | Datos de un proyecto concreto |
| Proyecto | el del proyecto, p. ej. `miproyecto-` | Reglas, datos y procesos de ese proyecto | Reglas que valen para todo |
| Trabajo | el de la organización | Procesos y datos de esa organización | Nada de otra organización ni de lo personal |
| Herramienta | nombre de la herramienta, p. ej. `metricool-` | Solo la mecánica de la herramienta | Datos de una marca (van en la skill del proyecto) |
| Pública | la que se decida para el repo | Un caso de uso de la vida diaria, con huecos para rellenar | Ningún dato personal de quien la escribe, de su familia ni de ninguna organización en la que trabaje |

- Las skills que ya existen no se renombran. El prefijo solo se aplica a las skills nuevas.
- Las skills de trabajo de una organización llevan el prefijo de esa organización, para que no se mezclen con las de otra. Esas skills no se publican.
- Los datos, plantillas y procesos internos de una organización van solo en skills de trabajo con el prefijo de esa organización, nunca en una skill personal ni pública. La forma de pensar, escribir y presentar de la persona es suya y va en skills personales, aunque el tema sea el trabajo.
- Nada de una organización (datos, plantillas, procesos internos) entra en una skill pública ni se deriva de ella.
- `name` en minúsculas, con guiones, sin espacios, como mucho 64 caracteres.

## 3. Skills que sirven en cualquier asistente

Las skills se usan hoy en un asistente concreto, pero tienen que poder llevarse a otro asistente o a otra aplicación sin reescribirlas.

- Se escriben para "el asistente", no para un producto concreto. No se nombra ningún asistente ni modelo en las reglas.
- Formato: Markdown simple. Sin HTML, sin código que solo funcione en una plataforma.
- Las reglas dicen **qué** se hace, no **con qué botón** se hace. "Se programa como borrador" vale; "se llama a la función X" no va en Reglas.
- Lo que sí depende de una plataforma o de un conector (nombres de funciones, botones, rutas de una app) va solo en una sección `## Herramientas` al final del cuerpo. Al cambiar de asistente, se reescribe esa sección y el resto queda igual.
- El encabezado con `name` y `description` se mantiene: es el formato más extendido y otros asistentes lo pueden leer o adaptar.

## 4. Estructura fija de una skill

```
---
name: <prefijo-nombre>
description: "<Úsala cuando... Cubre...>"
---

# <Título>

<Una o dos frases: qué hace y qué no hace. Qué skill hace lo que esta no hace.>

## Cuándo se usa
## Reglas
## Pasos            (solo si es un proceso)
## Pendiente        (no se aplica: se pregunta)
## Antes de entregar (checklist)
## Herramientas     (solo lo que depende de una plataforma o conector)
## Dónde vive el resto
## Historial
```

### La descripción

- Es lo único que el asistente lee para decidir si usa la skill. Si está mal, la skill no se activa.
- Dice **cuándo se usa** y **qué cubre**. Empieza por "Úsala cuando…" o por lo que hace.
- Incluye las palabras con las que la persona pide esa tarea ("monta el clip", "programa la publicación").
- Sin fechas, sin versiones, sin "añade", sin "actualizada el". Lo que cambió va al Historial.
- Ideal: menos de 200 caracteres. Nunca más de 1024.

### El cuerpo

- Cada regla en presente, en una viñeta, en frases cortas: "El logo va solo en el cierre del carrusel." No "Desde el 17/10 el logo pasa a ir…".
- Sin fechas en las reglas. La fecha va solo en Pendiente (cuándo se abrió) y en Historial.
- Español sencillo. Si hace falta un término técnico, se explica en una línea.
- Sin emoji y sin raya larga, también en el texto de la skill.
- Sin rutas absolutas ni de usuario. La carpeta se nombra por su nombre lógico y la ruta vive en la configuración del proyecto. Las subcarpetas de dentro de una raíz se escriben relativas a ella.
- Tamaño: sin tope fijo. Una skill se divide solo si tiene sentido: mezcla temas con dueños distintos o ya cuesta encontrar lo que se busca. Se propone y decide la persona; si no, la skill crece.

### Pendiente

- Lo que no está probado o no está decidido va aquí, con la fecha en que se abrió.
- Lo que está en Pendiente no se aplica como regla. Se pregunta.
- "Aceptado al programar" o "se generó sin error" no es "probado". Solo cuenta lo confirmado en el resultado final.
- Cuando se cierra, la regla sube a Reglas y la línea sale de Pendiente.

### Dónde vive el resto

- Lista de punteros: `<tema>: skill <nombre>, sección <n>`.
- Aquí no se copia ninguna regla de otra skill. Solo se señala dónde está.

### Historial

- Como mucho 5 líneas. Una por cambio: `dd/mm/aaaa: qué cambió, en una frase`.
- Al entrar la sexta, sale la más vieja. La regla ya vive en el cuerpo, no se pierde.
- El Historial nunca contiene reglas. Si una línea del historial es la única que dice algo, ese algo se sube al cuerpo.

## 5. Una regla, un solo sitio

- Cada regla tiene una skill dueña. Las demás apuntan, no copian.
- Antes de escribir una regla, se busca si ya existe en otra skill. Si existe, se pone un puntero.
- Si dos skills dicen lo mismo, se queda en la dueña y la otra pasa a puntero.
- Si dos skills dicen cosas distintas, se para y se le pregunta a la persona cuál vale. No se elige en silencio.
- Si una skill y un documento del proyecto chocan, gana la skill. El documento se marca como histórico, no se borra.

## 6. Proceso para crear o cambiar una skill

1. **Leer entera la skill instalada** antes de proponer nada. Si cambió desde que se leyó, se vuelve a leer.
2. **Buscar choques** con otras skills (sección 5). Si un cambio choca con una regla escrita, se avisa antes de proponerlo.
3. **Enseñar el antes y el después** en el chat. Cambio grande (una regla nueva, una regla que se quita, un cambio de alcance): documento de cambios aparte para que la persona lo revise. Cambio pequeño (redacción, un dato): directo.
4. **Proponer** la skill completa, no solo el trozo cambiado. Máximo 3 skills por tanda.
5. **La persona valida y se copia** a donde se usa (sección Herramientas). El asistente no da nada por guardado sin comprobarlo.
6. **Verificar**: se busca el texto nuevo en la skill instalada. Si no aparece, no está guardado, y se dice.
7. **Aviso para otros chats**: una frase que la persona pueda pegar: `La skill <nombre> cambió: <qué cambió>. Vuelve a leerla antes de seguir.`
8. **Inventario y copia**: se actualiza `inventario.md` y, al cerrar la tanda, se guarda la versión (sección 7).

## 7. Versiones y copia de seguridad

- Carpeta: este repositorio. Este repositorio es la copia oficial: cada cambio queda como una versión con fecha y con los nombres de las skills que cambiaron.
- `skills/<nombre>/SKILL.md`: la copia oficial de cada skill. Lo que está en el repositorio remoto es la verdad; desde ahí se copia a donde se usa (sección Herramientas).
- `inventario.md` en la raíz: qué skills hay, de qué es dueña cada una y qué tiene pendiente.
- Una skill está guardada solo cuando su texto nuevo está en la copia instalada y se ha comprobado que es igual. Hasta entonces el archivo queda modificado sin commit: señal de que hay algo a medias.
- Al cerrar cada revisión, se deja la lista de las skills que en la cuenta del asistente están distintas o faltan, para que la persona las ponga al día.
- Se sube al repositorio remoto solo cuando la persona lo dice.
- La copia en `skills/` es la versión portable para llevar a otro asistente. Las skills se cambian en este repositorio, no en otra carpeta.
- La única copia oficial es la de este repositorio. No se dejan copias de skills en otros repositorios ni en carpetas de proyecto (ni `skills/`, ni recaps de skills): una copia suelta se queda vieja y otro chat la toma por buena.
- Una skill que solo usa un agente también vive en la cuenta y en este repositorio, no en el repo de ese agente. El agente pide los cambios en su `CAMBIOS.md`.
- Si un repositorio o proyecto necesita una regla de una skill, la lee de la skill instalada o la pide a la persona. No la reconstruye de memoria.

## 8. Prueba antes de dar una skill por buena

- Tres frases reales con las que la persona pediría esa tarea. La descripción debe cubrirlas.
- Dos frases que no deben activarla. La descripción no debe cubrirlas.
- Ninguna regla repetida de otra skill.
- Ninguna fecha fuera de Pendiente e Historial.
- Ningún nombre de asistente ni de función fuera de Herramientas.
- Ningún dato inventado: cada cifra, ruta o decisión sale de algo que la persona dijo o de un resultado comprobado.

## 9. Skills públicas

- Parten de un caso de la vida diaria: recetas, escribir con tu voz, contestar correos, organizar la semana. Simples, pero útiles de verdad.
- Se escriben para alguien que nunca ha usado una skill: qué hace, cómo se instala, una frase de ejemplo para usarla.
- Funcionan en cualquier asistente (sección 3). Si una parte solo funciona en uno, se dice.
- Los datos personales van como huecos: `<tu nombre>`, `<tu ciudad>`, `<tus 3 platos de siempre>`.
- Se nivelan: **básica** (una tarea, sin preparación), **intermedia** (la persona rellena un perfil una vez), **avanzada** (usa conectores o archivos).
- Antes de publicar: se revisa que no quede ningún dato personal ni de ninguna organización, se prueba con las frases de la sección 8 y la persona da el OK. Nada se publica sin su OK.

## Herramientas

- Instalación portable: según el asistente, se copian las carpetas de `skills/` a su directorio de skills (Claude Code, Codex u otros). Cada carpeta lleva su `SKILL.md` con `name` y `description`.
- Después de copiar se comprueba que la copia instalada es igual a la del repositorio, comparando el contenido. Solo copia, nunca enlaces.
- Un asistente sin directorio de skills recibe el `SKILL.md` como instrucciones o como archivo adjunto.
- Lo específico de una plataforma va solo en esta sección de cada skill.
- Para pruebas automáticas de activación existe la skill `skill-creator` de Anthropic.

## Dónde vive el resto

- Inventario de skills y su estado: `inventario.md`, en la raíz de este repositorio.
- Rutas de las carpetas: en la configuración de cada proyecto, sin rutas de usuario.
- Cómo escribir un texto que la persona firma o publica: una skill de tono de voz, si existe en su cuenta; si no, las reglas de tono que ella indique.

## Historial

- 30/11/2026: sin tope de 300 líneas; una skill se divide solo si tiene sentido.
- 23/11/2026: la separación es entre lo que es de una organización y lo que es de la persona; las skills se pueden traer de otro asistente convirtiéndolas a esta estructura.
- 22/11/2026: el repositorio es la verdad; copia a cada asistente comprobada y lista de pendientes; fuera la tarjeta de propuesta.
- 08/11/2026: la copia oficial vive en el repositorio de skills; la prohibición de copias es para los demás repositorios y proyectos.
- 04/11/2026: una skill de un solo agente también vive en la cuenta y en el repositorio de skills, no en su repo.
