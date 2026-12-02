---
name: nuevo-juego
description: Añadir un juego de mesa nuevo al sitio «Más allá del tablero» (carpeta, configuración, portada). Úsala cuando haya que dar de alta un juego antes de documentar sus cartas o escribir su guía.
---

# Añadir un juego nuevo

## 0. Antes de empezar
- Lee `CLAUDE.md` y `docs/ia/lecciones-aprendidas.md`.
- Reúne y confirma con búsquedas: título original, diseñador, editorial, año, número de jugadores, periodo histórico y estructura de mazos y eras.
- Elige el `slug` de la carpeta: minúsculas y guiones, a partir del título original (p. ej. `here-i-stand`). No cambiará nunca.

## 1. Carpeta del juego
```
<slug>/
  index.html
  data/paginas.js      presentación + guía (skill guia-del-jugador)
  data/<mazo>.js       uno por mazo (skill fichas-de-cartas)
  data/imagenes.js     window.IMAGES_CACHE = null;  (hasta que se congelen)
```
Copia `votes-for-women/index.html` como plantilla y cambia:
- `<title>` → `<Juego> · Más allá del tablero`, y la `meta description`.
- La paleta (`--accent` y `--accent-2`) en el `<style>`, con colores propios del juego y contraste suficiente sobre blanco.
- `window.GAME_META`: `titulo`, `subtitulo` (tema y fechas), `ficha` (diseño · editorial, año), `inicio: "../"`, `eras` (id → `{ nombre, orden }`) y `aviso` con el nombre de la editorial.
- La lista de `<script>`: `paginas.js`, los mazos, `imagenes.js` y por último `../assets/app.js`.

## 2. Portada
Añade un `<li>` en `index.html` (raíz) con el enlace a `<slug>/`, el subtítulo y qué contiene (presentación, guía, mazos).

## 3. Documentación de la IA
- `docs/ia/backlog.md`: nueva sección `## <Juego>` con las tareas (mazos, guía, imágenes).
- Si el juego necesita algo que la plantilla no hace, apúntalo en «Plantilla y sitio» antes de tocar `assets/`.

## 4. Comprobar
Skill `probar-web` con la carpeta nueva. Aunque todavía no tenga contenido, la página debe cargar sin errores.
