---
name: "aar-diseno-app"
description: "Úsala al decidir cómo se ve y se usa una app: al crearla o cuando la persona pide revisar, ordenar o rediseñar sus pantallas (assessment, maqueta, flujo, colores). Cubre elegir estilo, modo completo y ligero, y el encargo para quien programa."
---

# Diseño de apps

Cómo se elige el estilo de una app, con qué principios se ordenan sus pantallas y cómo se revisa y se rediseña una que ya existe. No construye la app ni decide su estrategia, seguridad, lenguaje o accesibilidad: eso es la skill `aar-crear-app`.

## Cuándo se usa

- Al crear una app, para la parte de estilo y pantallas (la skill `aar-crear-app` apunta aquí).
- Cuando pide "revisa esta app", "hazme el assessment", "rediseña las pantallas", "esto no se entiende", "ordéname el flujo", "cámbiale los colores", "haz una maqueta de la app".
- No se usa para una pieza de redes ni para la web pública.

## Reglas

### 1. Antes de empezar un rediseño

- No se empieza sin estas respuestas, pedidas de una vez:
  - qué app es, para qué sirve y quién la usa;
  - dónde está (carpeta, rama) y cómo se arranca, o si solo hay capturas;
  - dónde se usa (móvil, ordenador o los dos) y en qué momentos del día;
  - con qué otras apps habla y cómo;
  - qué le falla, con sus palabras; si tiene una lista o un prompt escrito, se pide;
  - si hay un diseño aprobado anterior o una guía de estilo, y dónde está;
  - el estilo (regla 2) y el modo (regla 3): el asistente los propone y ella confirma.
- Antes de rehacer una pantalla que imita otra app, se piden capturas de esa app y se miran.
- Se lee la estrategia de la app (skill `aar-crear-app`, regla 2) antes de proponer nada. Lo que el rediseño cambie de pantallas, recorrido o estilo se apunta en esa estrategia con su OK.

### 2. Estilo visual

- Hay tres familias de estilo (`standards/architecture.md` y `standards/visual-identity.md`). Se propone una y decide la persona. Solo se pregunta si la app es pública, es para un cliente o ella quiere un estilo propio; si no, se propone el design system de apps y se dice.

| Qué es la app | Familia |
|---|---|
| Privada de la persona | Design system de apps, por defecto |
| Lo que ve el mundo: web, redes, documentos, presentaciones, webinars | Fantásticas (`standards/visual-identity.md`) |
| Estilo propio, o app para un cliente | Especial, con el motivo escrito en la estrategia. Para un cliente, el branding de quien la usa |
| Mezcla o duda | Se le pregunta |

- **Design system de apps** quiere decir: móvil primero, escala corta de letra y un solo color fuerte por pantalla; los `tokens.css` no se editan dentro de la app y lo propio va en `app.css`.
- Una app privada no usa la paleta de Fantásticas: si hoy la lleva, pasa al design system de apps cuando se toque por otro motivo.
- Las apps privadas llevan un solo color de acento definido en los tokens del design system, para lo principal y lo elegido.
- Un estilo especial o de cliente se apunta en su estrategia con el motivo.
- El asistente propone, decide ella. Una app suya no lleva Fantásticas por defecto, y la marca de la persona nunca va por defecto en una app para otra persona.
- Las reglas de color de la familia Fantásticas (`standards/visual-identity.md`), incluidos los colores prohibidos, solo aplican si la app lleva esa familia.
- Con cualquier estilo valen el contraste y la accesibilidad de `aar-crear-app`, regla 8.
- El estilo vive en el archivo de tokens de la app (`aar-crear-app`, regla 5), para que cambiarlo después sea cambiar un archivo.

### 3. Cómo se elige el modo

| Señal | Modo |
|---|---|
| Procesos de varios pasos, estados (pendiente, en curso, hecho), tareas largas, exportar | Completo |
| Varias apps que se pasan datos | Completo |
| Uso diario y corto, sobre todo en el móvil: registrar y consultar | Ligero |
| Pocas pantallas, cada una con una tarea | Ligero |
| Mezcla de las dos cosas | Se le pregunta |

### 4. Principios comunes de pantalla

- Valen desde la primera pantalla de cualquier app, en los dos modos.
- Lo más importante arriba y a la vista. Lo demás, un clic más abajo.
- Una pantalla, una tarea.
- Textos en español sencillo, sin jerga. Los botones dicen lo que hacen, con un verbo: "Aprobar", "Montar", "Exportar".
- Siempre se ve en qué estado está cada cosa: borrador, aprobado, hecho, con error.
- Primero se propone, ella aprueba, después se ejecuta. Lo que publica, envía o gasta dinero pide confirmación. Única excepción, solo para la IA: una tarea con su precio a la vista en el sello y que no pase de 0,10 $ no pregunta; por encima, pregunta antes y ofrece hacerla en local. Una app puede preguntar siempre si lo dice su estrategia. El tope de gasto vale igual (`aar-crear-app`, regla 6). Borrar una fila, una serie o un elemento no la pide: se borra y se enseña «Deshacer» unos segundos. Se confirma solo lo que borra mucho de golpe o no se puede deshacer. Lo que la app detecta o calcula lo sugiere diciendo por qué, y se puede cambiar. Los colores de la marca salen primero en lo que la app produce, sin prohibir los demás, y la app cuenta con más de una marca.
- Los errores dicen qué pasó y qué hacer, en una frase y sin código. La app nunca se queda callada.
- El error sale junto al botón que se tocó. El aviso con «Deshacer» sale por encima de la barra fija.
- Lo que tarda enseña el avance.
- La vista previa usa el mismo cálculo que el resultado final: lo que se ve es lo que sale.
- Una lista larga lleva grupos plegados que se abren de uno en uno, buscador, lo más usado arriba y «Ver todos (N)».
- El detalle de algo lleva «Volver», que no saca del apartado. Al rediseñar, las direcciones viejas llevan a la pantalla nueva. A 375 px nada se desplaza de lado.
- Con una barra fija arriba, el título de lo que se abre no queda tapado: al cambiar de pantalla o saltar a una sección se deja un margen del alto de la barra más el área segura del móvil.
- Tirar hacia abajo desde arriba siempre refresca; al volver a la app se refresca si pasaron 30 s; con cambios sin guardar no se refresca y se avisa. Lo hace el script común del design system de apps.
- Una app que se abre desde la pantalla de inicio del iPhone va a pantalla completa.
- El icono se decide antes de instalar la app en el iPhone, porque cambiarlo obliga a volver a añadirla. Si la cámara o el micro recordados no están, usa el de siempre y avisa.
- Lo que genera la IA va marcado («resumen automático, sin verificar», «propuesta de …») y con su evidencia. Una función sin datos suficientes enseña su estado vacío; si hay un ejemplo, va marcado como ejemplo. Marcar algo como poco útil lo baja, no lo borra, y se puede deshacer.
- Por lo general, un botón que usa IA lleva un icono de chispas y, a la vista antes de pulsar, un sello con la IA que usa y si gasta: «Local · gratis» o «<proveedor> · ~0,0X $». Si alguno no lo lleva, se dice, con el motivo.
- Antes del contenido principal va como mucho una fila de controles. Lo poco frecuente va en un menú. Un modo activado se escribe visible junto al contenido. Los pasos de un proceso enseñan el hecho, el actual y lo que falta, con icono o número además del color. Van en una sola línea, con «qué toca ahora» y sus botones al lado; el botón fuerte es siempre el siguiente paso que falta.
- Una fila de botones que no cabe se desliza en una sola línea. Ningún botón va encima del vídeo: van en una fila debajo y dentro solo una etiqueta.
- En el móvil, una hoja sale desde abajo; si es de ajustes, viene cerrada al entrar. Se cierra con ✕, Escape o tocando fuera, y solo se desplaza una zona, en vertical.
- En el ordenador, la hoja es un panel a la derecha. La ventana centrada se usa solo para confirmar.
- Todo gesto de arrastrar o deslizar que hace algo (mover, borrar, cambiar) tiene además un botón o flechas a la vista («Mover», «Subir», «Bajar»). Se arrastra solo desde un asa de 44 px.
- Móvil y ordenador se diseñan desde el principio: la maqueta enseña los dos y fija los cortes de ancho, con los valores del design system de apps.
- Pantallas simples: se leen de un vistazo y llegan al objetivo con los menos toques posibles. Estos números son máximos para toda pantalla nueva o rediseñada de una app privada:
  - Toques desde donde está la persona: acción principal 1, tarea frecuente 2, ocasional 3, crear o editar 4. Escribir en un campo cuenta 1 y cada «+» o «−» cuenta 1. Si una tarea normal pide más de 6 toques repetidos, se dan atajos.
  - Scroll: la pantalla principal, 1,5 pantallas como mucho, con el objetivo y su botón a la vista sin desplazar. Una hoja cabe en 1,0 y ocupa como mucho el 80 % del alto. Excepciones: calendarios y rejillas largas.
  - Cabeceras y barras fijas, como mucho el 30 % del alto.
  - Letra de 12 px como mínimo real (excepción escrita: `aar-crear-app`, regla 8).
  - Un solo botón fuerte y como mucho 12 controles táctiles en la primera pantalla, sin contar las filas de una lista. Un grupo de chips cuenta como 1.
  - Se mide en cada entrega con alturas reales. Lo que pase de un máximo se dice, con el motivo.

### 5. Siempre, al revisar o rediseñar

- Contraste: qué puede salir mal y qué cuesta cada decisión. Cómo: las reglas de contraste de `aar-crear-app`, regla 8.
- No se inventan datos, rutas, archivos ni cómo funciona algo. Lo que no se sabe se pregunta o se marca "no verificado".
- Los datos de ejemplo son inventados y van marcados como ejemplo. Nunca datos de salud ni personales reales en un diseño.
- No se pulsa ni se descarga nada sin permiso. Si la app pide contraseña, la pone la persona.
- Las entregas van en `.md`, salvo la maqueta. Antes de una maqueta se le pregunta en una línea si la quiere en un lienzo de diseño.
- Lo que tiene que hacer la persona se entrega en pasos cortos, en el encargo.
- Si algo debería ser una skill, se le avisa. No se crea ni se cambia sin su OK.
- Una maqueta aprobada no cambia la app: su paso a la app real se pide aparte.
- Se programa fiel a la maqueta aprobada, en lo visual y en lo que hace: lo que no está no se añade sin preguntar. Antes de pedirle el OK se compara lado a lado y se listan las diferencias.
- Una revisión de maqueta tiene su alcance escrito al empezar. Lo nuevo abre otra revisión.
- Una pantalla nueva que escribe datos necesita su ruta, su archivo y sus pruebas de acceso antes de pasar a la app real.

### 6. Avisos de estilo

- Antes de proponer un estilo se leen el diseño aprobado anterior y la guía de marca o de estilo. Pueden chocar entre sí y con lo que ella pide; si chocan, se le dice antes de elegir.
- Cambiar la fuente o añadir iconos a una marca que no los tiene lo decide ella. Se avisa y no se hace en silencio.
- En estilos muy claros se avisa del riesgo de que se lea mal al sol, si la app se usa fuera o en el gimnasio.
- Si la app no carga nada de internet, cada fuente nueva se guarda en local.
- La maqueta es privada: el encargo para quien programa lleva todo dentro y no depende de ella.

### 7. Modo completo: principios

- Un solo botón principal en cada momento. Cambia según el estado.
- El orden de la pantalla es el orden del trabajo. Exportar o cerrar, al final.
- Nada se aplica sin que ella lo pida. Lo que corrige va a una lista de cambios pendientes, siempre visible, con Deshacer en cada línea.
- El progreso se ve en el botón, paso a paso en un panel y en un indicador global aunque cambie de pantalla.
- Una sola fuente de verdad del estado: lista, pantalla y avisos dicen lo mismo.
- Los estados del flujo van en una tabla: estado · qué se ve · botón principal.
- Modo rápido "sigue tú": hace todo seguido, se para si algo es grave y deja marcado lo que ella no revisó.
- Lo técnico va plegado y explicado en una frase.
- Lo ideal es que todo el trabajo de una pieza quepa en una pantalla sin bajar. El contenido manda; alrededor, paneles. Una vez hecho se revisa: si no hay otro modo de que sea usable, se puede bajar, dentro de los máximos de la regla 4. Pesa más que se pueda usar que que quepa todo, y la regla de accesibilidad de `aar-crear-app` (ampliar al 200 %) manda sobre ella.
- Iconos pequeños en vez de botones grandes con texto. Una fila de herramientas va en iconos con su explicación al pasar el ratón o con el foco, y en el móvil con su nombre corto debajo. Cada icono lleva además su nombre para lector de pantalla. Ningún aviso fijo tapa contenido.
- En el ordenador, el botón fuerte de una tarjeta no va a todo el ancho y su letra no pasa de 14 a 16 px; los controles de una barra de herramientas pueden bajar a 36 px de alto. En el móvil, todo sigue a 44 px o más.
- Nada en dos sitios. Las pantallas que hacen lo mismo se unen.
- Menú de tres o cuatro entradas como mucho.
- Listas agrupadas por tipo, con filtros, título legible, estado en una frase y botón de la siguiente acción.
- Si los datos llegan a una carpeta, la app los detecta y propone. Nada de formularios que pidan rutas.
- Historial de cambios con motivo, y versiones anteriores recuperables.
- Si dos apps se hablan, una centraliza y ella solo mira esa. Contrato por archivos: un archivo por pedido, estados claros y quién escribe cada campo.
- Por fases: primero el núcleo que ya existe y luego las funciones nuevas. El móvil se diseña desde el principio, aunque se programe en una fase posterior.
- Un panel con muchas herramientas se agrupa por tarea, no por icono; una línea «Estás en…» dice qué está abierto; se cuenta solo lo importante y lo menor va plegado.
- En una lista de puntos de un vídeo o un texto, cada fila lleva «Ver aquí» como botón secundario, que lleva a ese punto con la vista fija arriba y «Anterior / Siguiente». Buscar en el texto enseña «n de N», con flechas, sin distinguir acentos, y avisa si lo encontrado está cortado.

### 8. Modo ligero: principios

- Lo que es "a veces" va detrás de un toque (bloque plegable o pantalla aparte).
- Un solo botón principal por pantalla. El resto, botón de borde o enlace.
- Tres pesos de bloque: un bloque protagonista con color, tarjetas blancas para datos y filas finas con un punto de color y una flecha para ir a otra pantalla.
- Se enseñan resultados, no formularios vacíos.
- Las preguntas son chips de un toque, no campos de texto. El botón de seguir está desactivado hasta que contesta, y dice qué falta.
- En el móvil, lo más rápido con una mano: valores rellenos con lo de la última vez y todo de 44 px o más. Los números de un registro se escriben en una línea [series] × [reps] × [kg], sin contadores − / +.
- La app pregunta antes de decidir por ella (por ejemplo, antes de bajar una carga).
- Nada de mensajes técnicos a la vista (rutas, nombres de archivo). Estados vacíos útiles.
- Fechas en humano ("7 nov") y frases cortas.
- Ordenador: menú lateral con iconos, una columna principal y una lateral fina. Nunca rejillas de tres columnas con huecos.
- Móvil: barra de abajo con iconos de línea y nombre.
- Un almacén de información se enseña en tarjetas de la misma forma para todos los tipos (cambian icono y etiqueta), con los chips de tipo en una fila y el resto de filtros en una hoja; se guarda con estrella en una pestaña propia y hay «Copiar fuente». En el móvil, nunca tablas anchas.
- Lo que la app propone (la rutina de hoy) va a la vista antes del formulario donde se apunta lo hecho, y no desaparece al apuntar.
- Enter en un formulario del móvil pasa al siguiente campo; lo apuntado siempre se puede editar, no solo quitar.

## Pasos

### Al crear una app

1. Preguntas de estilo y modo (reglas 2 y 3), junto a las de inicio de `aar-crear-app`.
2. El estilo y el modo elegidos van a la estrategia de la app.
3. Las pantallas siguen las reglas 4 y la del modo elegido.

### Rediseño en modo completo

1. **Recorrido real, solo mirando.** Se abre la app en el navegador. Abrir pestañas y bajar por la página sí; nada que cambie datos (montar, aprobar, exportar, borrar, enviar). Si algo falla, se miran la consola y la red y se explica en lenguaje llano.
2. **Assessment en `.md`**, en este orden:
   - si su descripción no coincide con lo que hay hoy, lo primero;
   - lo más grave: lo que impide entender el flujo;
   - pantalla por pantalla, en tabla: zona · qué hay hoy · problema;
   - duplicados;
   - lo que está bien y se conserva;
   - lo no comprobado, marcado "no verificado";
   - cambios propuestos.
3. **Maqueta, si dice que sí:** la pantalla principal interactiva, con los estados del botón principal, en el estilo elegido (regla 2). Primero la pantalla clave; las demás cuando la valide.
4. **Iterar con ella** antes de pasar a código.
5. **Paquete para quien programa:**
   - pantallas y assessment para la carpeta `docs/diseno/` de la app;
   - un prompt listo para pegar con: orden de trabajo en el repo, qué leer, principios, estados, pantallas, conexión con otras apps, tandas, qué comprobar y qué no hacer;
   - si hay otra app implicada, un segundo prompt que solo se pega cuando ella apruebe el contrato entre las dos.
6. **Estado y pendientes** en el registro de decisiones de la app y, si cambia recorrido o estilo, en su estrategia (regla 1).

### Rediseño en modo ligero

1. **Capturas de hoy**, en móvil y ordenador, con datos inventados. Si la app solo corre en su red, se trabaja con capturas.
2. **Assessment corto por pantalla:** qué sobra, qué se repite, qué está mal ordenado y qué cuesta en el móvil. Aparte, los fallos que no son de diseño.
3. **Flujo nuevo:** qué pantallas hay, qué va en cada una, en qué orden y qué va detrás de un toque.
4. **Dudas en una lista**, antes de cerrar nada.
5. **Comparar con el diseño aprobado anterior**, si lo hay: qué tenía de bueno y qué no.
6. **Visual por hipótesis**, las tres con la misma organización para comparar solo el aspecto:
   - A: con el estilo de partida;
   - B: con la guía de estilo alternativa que ella pase;
   - C: híbrido con lo que elija de cada una.
   Primero las pantallas clave (Hoy, la tarea más usada en el móvil, una de datos y una de ordenador); el resto, cuando elija.
7. **Encargo escrito para quien programa**, autosuficiente, en este orden:
   1. cómo usar el encargo (diseño cerrado, no reabrir, fases);
   2. reglas técnicas que no se tocan;
   3. principios de diseño;
   4. colores como variables CSS, con qué significa cada uno en la app;
   5. letra (tamaños y pesos);
   6. medidas y componentes;
   7. pantallas, una por una;
   8. fases;
   9. decisiones abiertas que no toma quien programa;
   10. fallos vistos que no son de diseño.
8. **Recap** de lo definido y lista de lo que le toca a ella.

## Pendiente

- (08/11/2026) Cada modo sale de un solo rediseño anterior y ninguno está comprobado aún en la app programada. Se revisan cuando una tercera app pase por esta skill.
- (08/11/2026) "Orden de trabajo en el repo" (rama propia, no fusionar a `main`, cierre con decisión por rama): esa regla de ramas aún no tiene skill dueña general; falta decidir si sube a `aar-crear-app`, regla 9.

## Antes de entregar

- [ ] ¿Se preguntaron estilo y modo, y ella los confirmó?
- [ ] ¿Se leyeron la estrategia, el diseño aprobado anterior y la guía de estilo?
- [ ] ¿Los colores de marca solo se aplicaron si la app lleva esa marca? ¿El contraste se cumple igual?
- [ ] ¿Datos de ejemplo inventados y marcados?
- [ ] ¿No se pulsó nada que cambie datos?
- [ ] ¿Lo no comprobado va marcado "no verificado"?
- [ ] ¿Se avisó de choques de estilo, fuentes o iconos nuevos y lectura al sol?
- [ ] ¿El encargo para quien programa se entiende sin ver la maqueta?
- [ ] ¿Los cambios de recorrido o estilo están en la estrategia de la app, con su OK?
- [ ] ¿Lo que le toca a ella va en pasos cortos?
- [ ] ¿En el móvil, con la barra fija, el título de cada pantalla se ve entero?
- [ ] ¿Refresco, «Deshacer» al borrar, lo de la IA marcado y los botones de IA con su sello, o dicho el motivo?
- [ ] ¿Medidos toques, scroll, barras fijas, letra y controles de cada pantalla principal?
- [ ] ¿La app programada se comparó lado a lado con la maqueta y se listaron las diferencias?

## Herramientas

- Recorrido real: el navegador que tenga el asistente (hoy, Claude in Chrome o el navegador integrado). Consola y red desde ese navegador.
- Lienzo de diseño: hoy, Claude Design. Es privado: no se comparte con quien programa.
- Quien programa: hoy, Claude Code. Lee el encargo desde `docs/diseno/` y desde `AGENTS.md` (skill `aar-crear-app`, Herramientas).
- Margen bajo una barra fija: `html { scroll-padding-top: <alto de la barra> + env(safe-area-inset-top) }` en el móvil.
- Pantalla completa en el iPhone: `viewport-fit=cover`, relleno `env(safe-area-inset-*)` en lo fijo, manifest, `apple-touch-icon` y `manifest-src` en la CSP si es estricta.

## Dónde vive el resto

- Crear una app, estrategia, tokens, seguridad y accesibilidad: skill `aar-crear-app`, reglas 2, 5, 7 y 8.
- Familias de estilo, sus colores y lo prohibido: `standards/visual-identity.md`.
- Contraste: las reglas de contraste de `aar-crear-app`, regla 8.
- Lo que tiene que hacer la persona: se entrega en pasos cortos, en el encargo.
- Rutas: las rutas del proyecto viven en su configuración, no en esta skill.

## Historial

- 30/11/2026: fiel a la maqueta y alcance escrito; vista previa igual al resultado; listas largas; la app sugiere diciendo por qué; colores de marca primero sin prohibir; «Volver» y direcciones viejas; icono del iPhone; fila de herramientas en iconos.
- 27/11/2026: sello en los botones de IA, por lo general; excepción de 0,10 $ al confirmar el gasto.
- 26/11/2026: pantallas simples con máximos medidos; registros sin contadores; móvil y ordenador desde el principio; hojas, arrastre, errores, vídeo y pasos; pantalla que escribe datos.
- 23/11/2026: las apps privadas usan el design system de apps con un solo color de acento; refresco; borrar con «Deshacer»; pantalla completa en el iPhone; IA marcada; una fila de controles; capturas antes de imitar otra app; una maqueta no cambia la app; paneles por tarea, «Ver aquí» y buscar; almacén en tarjetas; rutina antes del formulario; tamaños en el ordenador.
- 18/11/2026: tres familias de estilo: una app privada usa la neutra por defecto, Fantásticas es para lo público y el estilo especial o de cliente lleva el motivo escrito. Sustituye a «se prefiere la paleta de redes».
