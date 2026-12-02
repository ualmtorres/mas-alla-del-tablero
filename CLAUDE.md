# CLAUDE.md — Más allá del tablero

Guía para trabajar con IA en este repositorio. Léela entera antes de empezar cualquier tarea.

## Qué es este proyecto

Web estática en español para **enriquecer la experiencia de juegos de mesa**: presentación de cada juego, guía del jugador paso a paso, reseñas históricas de las cartas y, más adelante, reglas, ayudas y otros materiales. Cada juego vive en su propia carpeta y todos comparten la plantilla de `assets/`.

- Se publica en **GitHub Pages** desde la rama `gh-pages`, carpeta raíz. Sin compilar: HTML, CSS y JS puros.
- Funciona también abriendo `index.html` en el navegador (`file://`). Por eso los datos son archivos `.js` y no `.json`: `fetch()` no funciona en `file://`.
- Dueño del proyecto: Manolo. Él hace los commits y los push. **No hagas commits ni push salvo que lo pida.**

## Estructura

```
index.html                     portada con la lista de juegos (a mano)
assets/app.js                  plantilla común: router por hash, listado, ficha, carrusel, páginas
assets/app.css                 estilos comunes (variables --accent y --accent-2 por juego)
tools/fetch-images.mjs         congela las imágenes de Wikipedia en <juego>/data/imagenes.js
<juego>/index.html             GAME_META (título, eras, aviso) y carga de los data/*.js
<juego>/data/paginas.js        GAME_PAGES: presentación (primera página) y guía del jugador
<juego>/data/<mazo>.js         GAME_DECKS: un archivo por mazo
<juego>/data/imagenes.js       IMAGES_CACHE (generado; no editar a mano salvo para quitar imágenes)
docs/ia/lecciones-aprendidas.md   errores ya cometidos y cómo evitarlos  ← LÉELO
docs/ia/backlog.md             tareas pendientes, por juego y generales
<juego>/material-de-trabajo/   documentos de Manolo (PDF…): fuente de contenidos. Fuera de git (.gitignore) y nunca enlazados desde la web
.claude/skills/                procedimientos paso a paso (ver abajo)
```

## Rutas (hash)

- `#/`: primera página.
- `#/<id-página>`: página de texto, p. ej. `#/guia`.
- `#/cartas`: índice de mazos.
- `#/cartas/<mazo>[/<orden>]`: cartas de un mazo; órdenes `alfabetico`, `cronologico` y `mazo`.
- `#/alfabetico`, `#/cronologico` y `#/mazo`: todas las cartas de todos los mazos.
- Filtros: `?era=&q=`.
- `#/carta/<id>?orden=…[&mazo=todos]`: anterior/siguiente se mueven dentro del mazo de la carta, salvo con `mazo=todos`.

Los `id` de cartas y páginas son *slugs* en minúsculas a partir del título en inglés y **no se cambian nunca** una vez publicados: son enlaces permanentes. Un `id` de página no puede coincidir con `carta`, `cartas`, `alfabetico`, `cronologico` ni `mazo` (son rutas reservadas). En cartas sin título original confirmado, el `id` es el slug del título en español.

## Skills (procedimientos)

| Skill | Cuándo |
|---|---|
| `.claude/skills/nuevo-juego/` | Añadir un juego nuevo al sitio |
| `.claude/skills/fichas-de-cartas/` | Documentar un mazo: lista de cartas, investigación y reseñas, imágenes |
| `.claude/skills/guia-del-jugador/` | Escribir la presentación y la guía del jugador de un juego |
| `.claude/skills/probar-web/` | Probar el sitio en un navegador sin interfaz antes de entregar |

## Convenciones de contenido

- **Idioma:** español de España. Los títulos de las cartas, **en el idioma original** del juego. En `titulo_es` va el título de la **edición en español** si existe (Votes for Women la tiene; las eras se llaman Inicial, Media y Tardía). Con `GAME_META.tituloPrincipal: "es"` la web muestra primero el título en español y debajo el original; `titulo` (original) es opcional si no está confirmado. Los términos de componentes (Campaigner, buttons…) se mantienen como en el juego y se explican la primera vez.
- **Tono:** divulgativo, claro y atractivo para jugadores; sin jerga académica ni relleno.
- **Estructura de cada carta** (desde dic. 2026):
  - `ampliacion`: texto principal que explica por qué importa el suceso.
  - `actualizacion`: `{ titulo, periodo, texto, imagenes? }` o una **lista** de ellos si hay referente adicional; un caso de 1960 a hoy (noticia, caso mediático o reforma conocida, preferiblemente con eco en España) que sirva de referente para calibrar el suceso. Indicar siempre en qué se parece **y en qué no**.
  - `resena`: resumen propio breve, que se muestra en «Más datos y fuentes» junto a las `fuentes`.
  - `buscarImagenes`: `{ historicas, actuales }`, enlaces de búsqueda.

  Los textos de `ampliacion` y `actualizacion` los aporta Manolo (en `<juego>/material-de-trabajo/`). La IA los incorpora, **verifica los datos** y corrige lo que esté mal, avisándole de cada corrección.
- **Rigor histórico:** cada carta lleva `estado`:
  - `verificada`: evento identificado con fuentes.
  - `contexto`: el título alude a un fenómeno general; la reseña explica el contexto.
  - `pendiente`: referencia sin identificar. Decirlo en la reseña. **Nunca inventar.**
- **No inventar reglas.** La guía del jugador sale del reglamento oficial. Lo que no se pueda confirmar (p. ej. tipo de dado o colocación inicial) se remite al reglamento y se apunta en el backlog.
- **Derechos:** se pueden usar los títulos de las cartas. **No copiar** el texto de evento ni el texto histórico impreso en las cartas, ni pasajes del reglamento: siempre con palabras propias. Imágenes **solo en dominio público o CC0**, con autor, licencia y enlace a la fuente (lo hace el carrusel). Nada de escaneos del arte del juego.
- **Fechas:** `fecha.anio` es obligatorio porque ordena la vista cronológica. Si es aproximada, `aprox: true` y un `texto` honesto («Hacia 1890–1910»).
- **Fuentes:** solo enlaces comprobados (que hayan salido en una búsqueda o se hayan abierto). Un enlace construido a mano puede dar 404.

## Decisiones de diseño (y por qué)

1. **Sin compilación** → cualquiera puede editar los datos y GitHub Pages lo sirve tal cual.
2. **Rutas en el hash** → enlaces directos sin configurar el servidor y funcionando en `file://`. Inconveniente: peor SEO (ver backlog).
3. **Datos en JS que hacen `push` a arrays globales** (`GAME_DECKS`, `GAME_PAGES`) → para añadir un mazo o una página basta con añadir un `<script>`.
4. **Imágenes de Wikipedia** → en ejecución, la web consulta la API (`origin=*`); para publicar se congelan con `tools/fetch-images.mjs`, que guarda `data/imagenes.js`.

## Entorno de trabajo de la IA

- La IA trabaja en una nube con acceso a la red **limitado**: no llega a Wikipedia ni a la mayoría de webs desde la shell. `WebSearch` y `WebFetch` sí funcionan, pero solo con URL que hayan salido antes en una búsqueda.
- Los archivos del Mac de Manolo están en `/Users/manolo/murnau-documents/Desarrollo/juegos-de-mesa`. La shell del dispositivo **no tiene red** y **no puede borrar** sin permiso.
- Lo que necesite red local (`node tools/fetch-images.mjs …`) lo ejecuta Manolo y pega la salida.

## Antes de dar algo por terminado

1. `node --check assets/app.js` y que cargue cada `data/*.js` sin errores.
2. Pasar la skill `probar-web`: rutas, órdenes, filtros, páginas, móvil, sin errores en consola.
3. Revisar los textos nuevos contra sus fuentes (fechas, cifras, nombres).
4. Actualizar `docs/ia/backlog.md` (lo hecho y lo nuevo pendiente) y, si algo salió mal o costó, `docs/ia/lecciones-aprendidas.md`.
