# Más allá del tablero

Web estática para enriquecer la experiencia de juegos de mesa: reseñas históricas de cartas, reglas, guías de jugador… Cada juego ocupa su propia carpeta y todos comparten la plantilla de `assets/`.

No hace falta compilar nada: son archivos HTML, CSS y JS que funcionan tal cual en GitHub Pages y también abriendo `index.html` en el navegador.

## Estructura

```
index.html                  portada con la lista de juegos
assets/app.css              estilos comunes
assets/app.js               plantilla común: listado, ficha, carrusel y rutas
tools/fetch-images.mjs      fija las imágenes de antemano (opcional)
votes-for-women/
  index.html                configuración del juego (título, eras, colores)
  data/oposicion.js         mazo de Oposición (52 cartas)
  data/imagenes.js          caché de imágenes (vacía por defecto)
```

## Enlaces

Todas las rutas van en el hash, así que funcionan sin configurar nada en el servidor:

| Ruta | Muestra |
|---|---|
| `votes-for-women/#/alfabetico` | listado de la A a la Z |
| `votes-for-women/#/cronologico` | listado por fecha del evento |
| `votes-for-women/#/juego` | listado en el orden del mazo |
| `votes-for-women/#/cronologico?era=media` | listado filtrado (`era`, `mazo`, `q`) |
| `votes-for-women/#/carta/the-civil-war` | ficha de una carta (enlace directo) |

En la ficha, «anterior / siguiente» respeta el orden desde el que llegaste (`?orden=cronologico`).

## Añadir cartas o mazos

Cada mazo es un archivo que se añade a `window.GAME_DECKS`. Para añadir el mazo sufragista:

1. Crea `votes-for-women/data/sufragistas.js` copiando la estructura de `oposicion.js`, con otro `id`, `nombre` y `color` (por ejemplo, morado `#6b2c91`).
2. Añade `<script src="data/sufragistas.js"></script>` en `votes-for-women/index.html`.

Con más de un mazo aparece automáticamente el filtro por mazo. Los `id` de las cartas deben ser únicos en todo el juego.

Campos de cada carta: ver el comentario al principio de `data/oposicion.js`. El campo `estado` marca qué reseñas están verificadas (`verificada`), cuáles explican un contexto general (`contexto`) y cuáles están pendientes de identificar (`pendiente`).

## Añadir otro juego

1. Copia la carpeta `votes-for-women/` con otro nombre (p. ej. `mi-juego/`).
2. Cambia `GAME_META` en su `index.html` (título, eras) y los archivos de `data/`.
3. Añade el juego a la lista del `index.html` de la raíz.

## Imágenes

El carrusel muestra imágenes en dominio público de los artículos de Wikipedia indicados en el campo `wiki` de cada carta. Cada imagen enlaza a su ficha en Wikimedia Commons con autor y licencia.

- **Imágenes fijas**: añádelas en `imagenes: [{ src, titulo, autor, licencia, fuente }]`. Aparecen las primeras.
- **Quitar una imagen**: añade su nombre (`"File:…"`) a `excluirImagenes`.
- **Congelar las imágenes** (recomendado antes de publicar): `node tools/fetch-images.mjs votes-for-women` genera `data/imagenes.js`. Así la web deja de consultar Wikipedia en cada visita y puedes revisar el resultado.
  - Guarda el progreso tras cada artículo: si Wikipedia corta por exceso de peticiones, vuelve a lanzarlo y continúa donde lo dejó.
  - `--todo` vuelve a consultarlo todo desde cero.
  - Wikimedia pide identificarse: `CONTACTO="tu@correo.es" node tools/fetch-images.mjs votes-for-women`.

## Publicar en GitHub Pages

1. Sube el repo a GitHub.
2. En *Settings → Pages*, elige «Deploy from a branch», rama `main` (o `gh-pages`) y carpeta `/ (root)`.
3. La web quedará en `https://<usuario>.github.io/<repo>/`.

El archivo `.nojekyll` evita que GitHub procese el sitio con Jekyll.

## Aviso

Proyecto independiente sin relación con Fort Circle Games. Los títulos de las cartas pertenecen al juego; las reseñas son textos propios.
