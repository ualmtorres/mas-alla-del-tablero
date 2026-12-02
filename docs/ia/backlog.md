# Backlog

Estado: `[ ]` pendiente · `[~]` en curso · `[x]` hecho (mover a «Hecho» con fecha).
Prioridad: **A** alta · **B** media · **C** baja.

## Votes for Women

- [ ] **C** Títulos originales en inglés del mazo sufragista: no hay fuente disponible (Manolo no los tiene y la lista de Rally the Troops no es accesible). Se mantienen solo en español; hay 6 confirmados. Si aparece la lista (edición inglesa, BGG, Rally the Troops), rellenar `titulo` sin cambiar los `id`.
- [ ] **C** Mazo sufragista: algunos referentes no son posteriores a 1960 (Pardo Bazán, Arenal, Mill, Luxemburgo, Russell). Es una decisión de Manolo («referentes españoles y europeos»); revisar si se mantiene el criterio.
- [ ] **A** Manolo: ejecutar otra vez `tools/fetch-images.mjs` (solo consulta lo nuevo) para dar imágenes a *Elecciones de medio mandato de 1918* y *American Constitutional League*, las dos únicas cartas que se quedaron sin ninguna.
- [ ] **C** *"Unwarranted, Unnecessary & Dangerous Interference"*: identificar el origen exacto de la cita.
- [ ] **B** Contrastar las 26 cartas `contexto` con el texto histórico impreso en cada carta y pasarlas a `verificada` cuando proceda.
- [ ] **B** Guía del jugador: confirmar en el reglamento físico el tipo de dado de *Campaigning* y *Lobbying* y la colocación inicial de Campaigners; añadirlos a la guía.
- [ ] **B** Revisar los carruseles carta a carta y quitar imágenes poco relacionadas (`excluirImagenes`), sobre todo en *The Civil War* y *Nineteenth Amendment*.
- [ ] **C** Cartas de Estrategia (12) y de Estado (12): ¿fichas propias?
- [ ] **C** Guía del modo solitario/cooperativo contra el Oppobot.
- [ ] **C** Página de glosario (Campaigner, button, cubos, cajas de eventos persistentes…).

## Plantilla y sitio

- [ ] **B** SEO y vista previa al compartir: las rutas por hash no generan páginas indexables ni tarjetas de Open Graph por carta. Opción: script que genere `carta/<id>/index.html` estáticos que redirijan al hash.
- [ ] **C** Selector de tema claro/oscuro (ahora sigue al sistema).
- [ ] **C** Portada: generar la lista de juegos desde un `juegos.js` en lugar de editar el HTML.
- [ ] **C** Imprimir: hoja de estilos `@media print` para la guía del jugador (chuleta en una página).

## Hecho

- [x] 2026-12-02 Plantilla común con listado A–Z, cronológico y orden del mazo, filtros, buscador, ficha con enlace directo y carrusel.
- [x] 2026-12-02 Votes for Women: 52 fichas del mazo de Oposición.
- [x] 2026-12-02 Script de imágenes con reintentos, reanudación y detección real de artículos inexistentes.
- [x] 2026-12-02 Título del sitio: «Más allá del tablero».
- [x] 2026-12-02 Páginas de texto (`GAME_PAGES`) con menú del juego; presentación y guía del jugador de Votes for Women.
- [x] 2026-12-02 `fetch-images.mjs` limpia de la caché los artículos que ya no se usan.
- [x] 2026-12-02 Oposición: ampliación histórica y actualización en las 52 cartas (material de Manolo, verificado y corregido); títulos de la edición en español; *The Eden Sphinx* identificada (Annie Riley Hale, 1916).
- [x] 2026-12-02 Manolo confirma los `titulo_es` de la edición en español. `material-de-trabajo/` queda fuera del repositorio (`.gitignore`).
- [x] 2026-12-02 Nuevas actualizaciones verificadas: *Cheers to "No on Suffrage"* → sociedades gastronómicas vascas (informe de 2010); *Senator Henry Cabot Lodge* → Jesse Helms y el día de Martin Luther King (1983).
- [x] 2026-12-02 Imágenes congeladas para los dos mazos (99 artículos). Skills movidas a `.claude/skills/`.
- [x] 2026-12-02 Mazo sufragista: 52 cartas con ampliación y actualización (una o dos por carta), verificado.
- [x] 2026-12-02 Índice de mazos (`#/cartas`) y página por mazo (`#/cartas/<mazo>/<orden>`); títulos en español como principales.
- [x] 2026-12-02 Archivos de trabajo para la IA: CLAUDE.md, lecciones, backlog y skills.
