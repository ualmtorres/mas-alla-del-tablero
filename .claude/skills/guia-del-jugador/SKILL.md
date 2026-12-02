---
name: guia-del-jugador
description: Escribir la presentación atractiva de un juego y su guía del jugador paso a paso (turnos, fases, rondas y acciones) a partir del reglamento oficial, en data/paginas.js. Úsala cuando haya que introducir un juego a los jugadores o explicar cómo se juega.
---

# Presentación y guía del jugador

Ambas van en `<juego>/data/paginas.js` como entradas de `GAME_PAGES`. La primera es la portada del juego (`#/`) y el resto aparece en el menú después de «Cartas». Modelo: `votes-for-women/data/paginas.js`.

```js
(window.GAME_PAGES = window.GAME_PAGES || []).push(
  { id: "juego", nombre: "El juego", titulo: "Frase gancho", html: `…` },
  { id: "guia",  nombre: "Guía del jugador", titulo: "Guía del jugador", indice: true, html: `…` });
```
Añade `<script src="data/paginas.js">` en `<juego>/index.html`, antes de los mazos.

## 1. Fuentes de las reglas
1. Reglamento oficial (PDF de la editorial o alojado por terceros) **y** al menos un resumen fiable (Rally the Troops `…/info/rules.html`, RulesPal…).
2. Extrae con `WebFetch` pidiendo **todos los números**: turnos, fases, rondas, cartas robadas, tamaño de mano, acciones, costes, condiciones de victoria y desempates.
3. Si un dato no aparece en el texto (los iconos de dados se pierden al extraer), **no lo deduzcas**: remite al reglamento y apúntalo en el backlog.

## 2. Presentación («El juego»)
Para jugadores que aún no lo conocen. Unas 400–600 palabras.
1. **Gancho histórico:** una o dos escenas reales y concretas que enmarquen el periodo (fecha, lugar, detalle humano). Comprueba los datos.
2. **Qué eres en el juego:** los bandos o roles y qué los hace distintos.
3. **Cómo se gana**, en lenguaje llano y sin reglas menudas.
4. **Lo que vas a vivir:** 3–4 puntos sobre la experiencia (decisiones, tensión, historia en las cartas).
5. **Ficha:** diseño, editorial, año, jugadores, duración en turnos y componentes clave. **Solo datos confirmados**: no pongas minutos de partida ni edades si no los has verificado.
6. **Llamadas a la acción** (`.cta`): enlaces a `#/guia` y `#/cartas`.

## 3. Guía del jugador
Objetivo: tenerla abierta junto al tablero. Pasos concretos, en orden y en segunda persona.
1. Entrada (`<p class="lead">`, primer elemento): para qué sirve la guía y que manda el reglamento. El índice se coloca justo después.
2. **Vocabulario** (`.nota`): términos del juego que se mantienen en su idioma.
3. **Objetivo de cada bando** (tabla).
4. **Preparación en resumen** (`ol.pasos`).
5. **La partida de un vistazo:** tabla de fases (qué pasa y quién).
6. **Una sección `<h2>` por fase** con `ol.pasos`. En la fase principal, **«Tu ronda, paso a paso»** y las acciones posibles en `.opciones > .opcion` (una tarjeta por acción, con pasos numerados).
7. Reglas transversales: colocar o quitar fichas, recursos, momentos clave.
8. Fin de partida y desempates.
9. **Chuleta** (`.resumen`) en 4–6 líneas.
10. Consejos (`.consejo`) solo si se derivan directamente de las reglas. Nada de estrategia inventada.

Componentes HTML disponibles (estilos en `assets/app.css`): `p.lead`, `ol.pasos`, `.nota`, `.consejo`, `.resumen`, `.opciones > .opcion > h4 + ol`, tablas, `em.term`, `.cta > a` (`a.sec` = secundario).

Para enlazar a una sección de la misma página: `<a href="#/guia" data-ir="id-del-h2">`, nunca `href="#id"` (rompería el router). Con `indice: true` se genera un índice con los `<h2>`, que reciben `id` automático si no lo tienen.

## 4. Revisar
- Cada número de la guía, contra la fuente.
- Lee la guía como si jugaras un turno completo: ¿podrías jugar sin el reglamento? Si falta un paso, añádelo.
- Skill `probar-web` (escritorio y móvil). En el backlog, lo que quede por confirmar.
