# Lecciones aprendidas

Errores y descubrimientos de sesiones anteriores. Añade una entrada cada vez que algo cueste más de lo esperado. Formato: **qué pasó → qué hacer**.

## Fuentes de datos de los juegos

- **Rally the Troops tiene el código de muchos juegos con listas de cartas.** Votes for Women: `https://git.rally-the-troops.com/modules/votes-for-women/plain/tools/opposition_cards.md` (títulos por era). → Buscar primero ahí: `git.rally-the-troops.com/modules/<juego>/`.
- **No todas las URL de ese repositorio se pueden abrir desde la IA.** `suffragist_cards.md` fue rechazada porque no había salido en ninguna búsqueda, y el repositorio no se puede clonar (la red lo bloquea). → Pedir a Manolo que pegue la URL en el chat (así queda permitida) o que copie la lista.
- **Las reglas en texto pierden los iconos.** En la versión web y en el PDF del reglamento desaparecen los iconos de dados (d4/d6/d8), de botones y de colores de cubo. → No deducir el tipo de dado: remitir al reglamento y apuntarlo en el backlog.
- **Cuidado con las numeraciones de terceros.** Las series de blogs (p. ej. «My Favorite Wargame Cards» de The Players' Aid) usan su propio número, que no es el de la carta. → El campo `n` refleja el orden de la lista del juego, no números de blogs.
- **Fuentes útiles de reglas:** rally-the-troops.com/<juego>/info/rules.html, rulespal.com/<juego>/rulebook y PDF oficiales alojados por terceros. Contrastar al menos dos.

## Investigación histórica

- **Algunos títulos de carta son citas o referencias muy concretas** (viñetas, panfletos, apodos). Ejemplo: *"O Save Us Senators, From Ourselves"* es una viñeta de *Harper's Weekly* (1907) que se encontró en senate.gov. → Buscar la frase exacta entre comillas antes de escribir una reseña genérica.
- **Si no aparece, se marca `pendiente`.** *The Eden Sphinx* y *"Unwarranted, Unnecessary & Dangerous Interference"* siguen sin identificar tras varias búsquedas. → No rellenar con suposiciones; pedir a Manolo el texto histórico de la carta.

## Material de trabajo de Manolo (PDF)

- **Extraer el texto con `pdftotext`, página a página**, y los enlaces con `pypdf` (anotaciones `/URI`). Cada carta ocupa una página: así es fácil asociar los enlaces de imágenes a cada carta.
- **`pdftotext` se come algunos guiones** entre años (`20092016`, `1989actualidad`). Hay que repararlos con una expresión regular.
- **Los propios documentos avisan de que no todo está verificado.** Al contrastarlos aparecieron errores: el veto de Arizona fue de Brodie en 1903 (no de Hunt en 1913); *The Eden Sphinx* es de 1916 (no de 1897); Clement sí vetó una ley en 1919, además de negarse a convocar la sesión en 1920; y Lodge **no** acabó apoyando la enmienda. → Verificar siempre fechas, nombres y votos antes de publicar, y avisar a Manolo de cada corrección.
- **Si un referente actual no se puede verificar** (p. ej. una «polémica de Arias Cañete sobre el vino»), poner un título genérico que encaje con el texto y dejarlo en el backlog.
- **Las fotos de las cartas que trae el material son de la edición en español.** Sirven para confirmar los títulos oficiales, pero **no se publican** (son arte del juego).

- **Cada entrega de material puede venir con un formato distinto.** Los tres PDF sufragistas tenían tres maquetas diferentes: título de la actualización en la línea del encabezado o en la primera frase del texto, «REFERENTE ADICIONAL», pies de página distintos… → Antes de escribir el parser, leer el texto completo de cada PDF. Hacer un parser tolerante y revisar la tabla resultante carta a carta.
- **Algunos encabezados vienen cortados en el propio PDF** (p. ej. «Convención Nacional sobre los Derechos de la», sin fecha). → Comprobarlo renderizando la página (`pdftoppm`); la foto de la carta muestra el título completo.
- **Los enlaces de búsqueda de los PDF pueden estar mal construidos** (consultas con «—», números de carta o el texto cortado). → Generar enlaces limpios a partir del título.

## Imágenes (Wikipedia / Wikimedia)

- **Las imágenes de Commons aparecen como `missing` en la API de en.wikipedia** aunque existan. El primer script lo interpretaba como «artículo no encontrado». → Para comprobar si un artículo existe, hacer una consulta aparte sin `generator`.
- **La API corta con «You are making too many requests»** (texto plano, no JSON). → User-Agent descriptivo con contacto (`CONTACTO=…`), pausa de 1,5 s, reintentos con espera creciente y guardar el progreso tras cada artículo para poder reanudar.
- **Títulos de artículo inventados fallan.** `Saloon (bar)` y `Women's suffrage in Tennessee` no existían; se cambiaron por `Western saloon` y `Hermitage Hotel`. → Usar títulos que hayan salido en una búsqueda; tras ejecutar el script, corregir los que liste como no encontrados.
- **Algunos artículos generales traen imágenes poco relacionadas** (p. ej. *American Civil War* devuelve 36). → Preferir artículos específicos; usar `excluirImagenes` o `maxImagenes`.

## Web y despliegue

- **`fetch()` de JSON no funciona en `file://`.** → Datos como scripts `.js` que asignan variables globales.
- **Las rutas por hash** funcionan en GitHub Pages sin configuración. Los enlaces internos dentro de una página (índice) no pueden usar `#id`, porque romperían el router. → Usar `data-ir="<id>"`, que hace scroll por JS.
- **Choque de rutas:** la página de presentación (`#/juego`) chocaba con el orden «del mazo», que también era `#/juego`; la prueba lo detectó con 0 cartas. → El orden pasó a `#/mazo`. Antes de crear una página, comprobar que su `id` no es una ruta reservada.
- **Al añadir un segundo mazo cambió la navegación:** «Cartas» pasó a ser un índice de mazos, y anterior/siguiente en la ficha se mueven ahora dentro del mazo de la carta. El orden «del mazo» sigue el orden de `GAME_DECKS`, no el alfabético de los `id`.
- **`.nojekyll` es necesario** para que GitHub Pages no procese el sitio. Ojo: también se publican `docs/` y `.claude/`. No guardar ahí nada privado.

## Trabajo con el Mac de Manolo

- **Antes de sobrescribir un archivo** del Mac hay que traerlo (stage) y escribir con su `mtimeMs`. Así no se pisan sus cambios.
- **La shell del dispositivo no tiene red y no puede borrar.** Para borrar, pedir permiso o mover a `_to_delete/`.
- **El repositorio está en la rama `gh-pages`** y Manolo hace los commits. → No hacer commits.
