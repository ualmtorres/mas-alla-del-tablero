---
name: fichas-de-cartas
description: Documentar un mazo de cartas de un juego histórico: obtener la lista oficial de títulos, investigar cada evento, escribir reseñas en español con su estado de verificación, fechas para el orden cronológico, fuentes y artículos de Wikipedia para el carrusel. Úsala para crear o completar un archivo data/<mazo>.js.
---

# Fichas de cartas de un mazo

## 1. Lista oficial de cartas
1. Busca la lista en fuentes primarias: el código de Rally the Troops (`git.rally-the-troops.com/modules/<juego>/…`), la galería de cartas de BoardGameGeek o la que dé Manolo. **Nunca inventes títulos.**
2. Si una URL no se puede abrir, pide a Manolo que la pegue en el chat o que copie la lista.
3. Guarda el título **exacto** tal como aparece en la carta (comillas incluidas), su era y su posición en la lista (`n`).

## 2. Investigación (por carta)
1. Busca primero el **título exacto entre comillas** más el tema del juego: muchas cartas citan viñetas, panfletos, libros o apodos.
2. Identifica qué, quién, cuándo y dónde, y por qué importa para el juego (en qué bando o era).
3. Contrasta al menos una fuente fiable: webs de instituciones (senate.gov, nps.gov, loc.gov, archivos), enciclopedias o Wikipedia como punto de partida.
4. Asigna el `estado`:
   - `verificada`: evento identificado y contrastado.
   - `contexto`: el título nombra un fenómeno general. La reseña explica ese contexto con hechos comprobables.
   - `pendiente`: no identificada. Dilo en la reseña y apúntalo en el backlog. **No rellenes con suposiciones.**
5. Haz las búsquedas en paralelo, por bloques de cartas, y deja para el final las difíciles.

## 3. Redacción de la reseña
- Español de España, divulgativo y atractivo para jugadores. Párrafos cortos en el array `resena` (2–3 párrafos, ~80–130 palabras).
- Primer párrafo: qué fue. Segundo: por qué importa para el bando de la carta.
- **Con palabras propias.** No copies el texto de evento ni el texto histórico de la carta, ni frases de las fuentes. Citas literales solo si son históricas y breves, entre comillas latinas.
- HTML permitido: `<em>` para títulos de obras y términos, `<strong>` para avisos.
- Las cifras, fechas y nombres, revisados contra la fuente.

## 3 bis. Ampliación y actualización
Si Manolo aporta material (PDF en `<juego>/material-de-trabajo/`):
1. Extrae el texto página a página (`pdftotext -f N -l N`) y los enlaces con `pypdf`. Asocia cada página a su carta por el título.
2. Lleva a cada carta `ampliacion` (párrafos), `actualizacion` (`{ titulo, periodo, texto, imagenes? }`, o una lista si hay «referente adicional») y `buscarImagenes` (`{ historicas, actuales }`). Pon en cursiva los títulos de obras. Si los enlaces del PDF están mal construidos, genera enlaces de búsqueda limpios a partir de los títulos.
3. **Verifica** fechas, nombres, cifras y votos de ambos textos con búsquedas. Corrige lo que esté mal y apúntalo para avisar a Manolo. Si un referente actual no se puede verificar, usa un título genérico y anótalo en el backlog.
4. Si el material trae los títulos de la edición en español, úsalos en `titulo_es`.

## 4. Campos de cada carta
```js
{ id: "slug-del-titulo", n: 12, titulo: "Original Title", titulo_es: "Traducción",
  era: "temprana", fecha: { anio: 1887, mes: 1, dia: 25, texto: "25 de enero de 1887" },
  estado: "verificada", resena: ["…", "…"],
  wiki: ["Artículo exacto de en.wikipedia"],          // para el carrusel
  fuentes: [{ texto: "Wikipedia: …", url: "https://…" }],
  excluirImagenes: ["File:…"], maxImagenes: 8 }      // opcionales
```
- `id`: slug del título en inglés, sin comillas (o del título en español si el original no está confirmado); único en todo el juego; **permanente**.
- `titulo` (original) es opcional si no está confirmado: **no lo traduzcas al revés**. La web muestra el título en español como principal (`GAME_META.tituloPrincipal: "es"`).
- `fecha.anio` es obligatorio. Si la fecha es aproximada, `aprox: true` y un `texto` honesto.
- `wiki`: 1–2 artículos **específicos** que hayas visto en una búsqueda. Si son genéricos, traen imágenes poco relacionadas.
- `fuentes`: solo URL comprobadas.

## 5. Archivo del mazo
```js
(window.GAME_DECKS = window.GAME_DECKS || []).push({
  id: "oposicion", nombre: "Oposición", descripcion: "…", color: "#b3261e", cartas: [ … ] });
```
Añade `<script src="data/<mazo>.js">` en `<juego>/index.html`, antes de `imagenes.js`.

## 6. Validar
```bash
node -e 'const vm=require("vm"),fs=require("fs");const s={window:{}};vm.createContext(s);
vm.runInContext(fs.readFileSync(process.argv[1],"utf8"),s);const c=s.window.GAME_DECKS.at(-1).cartas;
console.log(c.length,"cartas",new Set(c.map(x=>x.id)).size,"ids únicos");
console.log(c.filter(x=>!x.fecha?.anio).map(x=>x.id),"sin año");
const e={};c.forEach(x=>e[x.estado]=(e[x.estado]||0)+1);console.log(e)' <juego>/data/<mazo>.js
```
Después, la skill `probar-web`.

## 7. Imágenes
Pide a Manolo que ejecute, en su Mac y desde la raíz del repo:
`CONTACTO="su@correo" node tools/fetch-images.mjs <juego>`.
Corrige los artículos que el script liste como no encontrados y repite (reanuda solo lo que falta).

## 8. Cerrar
Actualiza `docs/ia/backlog.md`: las cartas `pendiente` y `contexto` que haya que revisar. Si algo ha costado, añádelo a `docs/ia/lecciones-aprendidas.md`.
