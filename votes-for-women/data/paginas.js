/*
 * Votes for Women — páginas de texto del juego.
 * La primera página es la portada del juego (#/); el resto aparece en el menú después de «Cartas».
 *
 * Fuentes de las reglas: reglamento oficial (Fort Circle Games, 2022) y su versión
 * en Rally the Troops. Ver docs/ia/lecciones-aprendidas.md antes de tocar la guía.
 */
(window.GAME_PAGES = window.GAME_PAGES || []).push(
  {
    id: "juego",
    nombre: "El juego",
    titulo: "Setenta y dos años para conquistar un voto",
    html: `
<p class="lead">Julio de 1848. En una capilla de Seneca Falls (Nueva York), unas trescientas personas escuchan una declaración que copia a propósito la de Independencia, con una diferencia: <em>«todos los hombres y mujeres son creados iguales»</em>. Allí se pide por primera vez, en voz alta y en público, el voto para las mujeres.</p>

<p>Agosto de 1920. En el Capitolio de Tennessee, un diputado de 24 años, Harry Burn, lleva en el bolsillo una carta de su madre: <em>«Sé un buen chico»</em>. Cambia su voto en el último momento y Tennessee se convierte en el estado número 36 en ratificar la Decimonovena Enmienda. Las mujeres estadounidenses ya pueden votar.</p>

<p><strong>Votes for Women</strong> te sienta a la mesa entre esas dos fechas. Setenta y dos años de convenciones, marchas, cárceles, periódicos, senadores, dinero del licor, guerras y pandemias, condensados en una partida de dos jugadores en la que cada carta es un pedazo real de historia.</p>

<h2>Dos bandos, una enmienda</h2>
<p>Una jugadora lleva el <strong>movimiento sufragista</strong>: Susan B. Anthony, Ida B. Wells, Carrie Chapman Catt, Alice Paul y miles de mujeres anónimas. La otra lleva a la <strong>Oposición</strong>: no un villano de película, sino algo más difícil de vencer, como la costumbre, los intereses económicos, el miedo al cambio y la política de los estados.</p>
<p>Los dos bandos no juegan igual. Cada uno tiene su propio mazo, sus propios recursos y su propia forma de ganar. Ahí está buena parte de la gracia: entender qué quiere tu rival y por qué.</p>

<h2>Cómo se gana</h2>
<p>La partida tiene dos frentes que se juegan a la vez:</p>
<ul>
  <li><strong>El Congreso.</strong> Las sufragistas necesitan que el Congreso apruebe la enmienda y la envíe a los estados. Si no lo consiguen en seis turnos, gana la Oposición.</li>
  <li><strong>Los 48 estados.</strong> Mientras tanto, ambos bandos van ganando apoyos estado a estado. Cuando la enmienda llega a los estados, empieza la carrera: las sufragistas ganan con <strong>36 ratificaciones</strong>; la Oposición, con <strong>13 rechazos</strong>.</li>
</ul>
<p>Si al final nadie ha llegado a su cifra, una tensa <strong>votación final</strong>, estado por estado y a golpe de dado, decide la historia.</p>

<h2>Lo que vas a vivir</h2>
<ul>
  <li><strong>Tres eras de historia.</strong> Tu mazo avanza en el tiempo: primero salen las cartas de la era inicial (guerra civil, Decimoquinta Enmienda), luego las de la era media (las grandes organizaciones, el Oeste) y por último las de la tardía (la Primera Guerra Mundial, la pandemia de 1918, la batalla final por la ratificación).</li>
  <li><strong>Decisiones difíciles con cada carta.</strong> Cada carta puede jugarse por su evento histórico o usarse para hacer campaña, organizarte o presionar al Congreso. Muchas veces el evento más jugoso no es la mejor jugada.</li>
  <li><strong>Un mapa que se tiñe de color.</strong> Morado y amarillo frente a rojo, región a región, con tus activistas recorriendo el país.</li>
  <li><strong>Historia en cada carta.</strong> Además de su efecto en el juego, cada carta trae un texto histórico que cuenta qué pasó de verdad. En esta web tienes una reseña de cada una.</li>
</ul>

<h2>Ficha del juego</h2>
<table>
  <tr><th>Diseño</th><td>Tory Brown (su primer juego)</td></tr>
  <tr><th>Editorial</th><td>Fort Circle Games, 2022</td></tr>
  <tr><th>Jugadores</th><td>2 en modo competitivo; también 1 (solitario) o 2 en cooperativo contra el «Oppobot», un mazo automático que juega por la Oposición</td></tr>
  <tr><th>Duración</th><td>6 turnos, de 6 rondas cada uno</td></tr>
  <tr><th>Cartas de evento</th><td>52 sufragistas, 52 de Oposición y 42 del Oppobot, además de 12 de Estrategia y 12 de Estado</td></tr>
</table>

<div class="cta">
  <a href="#/guia">Aprende a jugar: guía del jugador</a>
  <a href="#/cartas" class="sec">Descubre la historia de las cartas</a>
</div>
`
  },
  {
    id: "guia",
    nombre: "Guía del jugador",
    titulo: "Guía del jugador",
    indice: true,
    html: `
<p class="lead">Esta guía explica, paso a paso, qué ocurre en cada turno y qué haces tú en cada ronda. Está pensada para tenerla abierta junto al tablero. No sustituye al reglamento: si algo no cuadra, manda el reglamento oficial.</p>

<div class="nota"><p><strong>Vocabulario.</strong> Usamos los nombres del juego: <em class="term">Campaigners</em> son tus activistas (las figuras que se mueven por las regiones), los <em class="term">botones</em> son las chapas que funcionan como moneda, y los <em class="term">cubos</em> marcan el apoyo en cada estado (morados y amarillos para las sufragistas, rojos para la Oposición).</p></div>

<h2>Objetivo de cada bando</h2>
<table>
  <tr><th>Bando</th><th>Gana si…</th></tr>
  <tr><td><strong>Sufragistas</strong></td><td>El Congreso envía la enmienda a los estados <em>y</em> se colocan <strong>36 ratificaciones</strong> (marcas verdes ✓).</td></tr>
  <tr><td><strong>Oposición</strong></td><td>Al final del turno 6 la enmienda <strong>no se ha enviado</strong> a los estados, <em>o</em> se colocan <strong>13 rechazos</strong> (cruces rojas ✗).</td></tr>
</table>
<p>Si la enmienda se ha enviado pero nadie llega a su cifra tras el turno 6, se pasa a la <a href="#/guia" data-ir="votacion-final">votación final</a>.</p>

<h2>Preparación, en resumen</h2>
<ol class="pasos">
  <li>Para una partida de dos jugadores, aparta el mazo del Oppobot y sus dados.</li>
  <li>Comprueba que hay dos Campaigners morados, dos amarillos y dos rojos, y coloca las fichas comunes: marcadores del Congreso, marcas verdes, cruces rojas y botones en la parte superior del tablero.</li>
  <li>Baraja las 12 cartas de Estado, aparta 3 sin mirarlas y coloca las otras <strong>9 boca arriba</strong>. Roba <strong>3 cartas de Estrategia</strong> y déjalas a la vista.</li>
  <li>Cada jugador prepara su mazo en tres capas: las cartas <strong>tardías</strong> (Late) barajadas abajo, encima las <strong>medias</strong> (Middle) y encima de todo las <strong>iniciales</strong> (Early). Así la historia avanza sola a medida que robas.</li>
  <li>Cada jugador pone su <strong>carta de inicio</strong> en la mano: la de la Oposición es <em>The Patriarchy</em>.</li>
  <li>Coloca el marcador de turno en el <strong>turno 1</strong>. Para la colocación inicial de piezas, sigue el reglamento.</li>
</ol>

<h2>La partida de un vistazo</h2>
<p>La partida dura <strong>6 turnos</strong>. Cada turno tiene siempre estas cuatro fases:</p>
<table>
  <tr><th>Fase</th><th>Qué pasa</th><th>Quién</th></tr>
  <tr><td>1. Planificación</td><td>Robas cartas hasta tener 7 en la mano.</td><td>Los dos</td></tr>
  <tr><td>2. Estrategia</td><td>Se pujan botones por una carta de Estrategia. <em>No se juega en el turno 1.</em></td><td>Los dos</td></tr>
  <tr><td>3. Operaciones</td><td>6 rondas: en cada una juegas una carta. Es el corazón del juego.</td><td>Sufragistas primero; después, la Oposición</td></tr>
  <tr><td>4. Limpieza</td><td>Descartes, guardas 1 carta y avanzas el turno.</td><td>Los dos</td></tr>
</table>

<h2>Fase 1 · Planificación</h2>
<ol class="pasos">
  <li><strong>Roba 6 cartas</strong> de tu mazo.</li>
  <li>Júntalas con la carta que ya tenías: la de inicio en el turno 1 o la que guardaste en la limpieza del turno anterior. Ahora tienes <strong>7 cartas</strong>.</li>
  <li>Revisa tu mano: en este turno jugarás 6 de ellas (una por ronda) y guardarás 1 para el siguiente.</li>
</ol>

<h2>Fase 2 · Estrategia (desde el turno 2)</h2>
<p>Hay 3 cartas de Estrategia a la vista. Las dos jugadoras compiten con botones para quedarse una.</p>
<ol class="pasos">
  <li>La <strong>sufragista</strong> mira las cartas disponibles y anuncia cuántos botones <strong>compromete</strong>. Puede comprometer cero.</li>
  <li>La <strong>Oposición</strong> responde con una de estas tres opciones:
    <ul>
      <li><strong>Ceder:</strong> la sufragista paga lo comprometido y elige una carta de Estrategia.</li>
      <li><strong>Igualar:</strong> ambas pagan esa cantidad y <em>nadie</em> se lleva carta. Es el caso de empate.</li>
      <li><strong>Superar:</strong> la sufragista paga lo comprometido, la Oposición paga <strong>uno más</strong> y la Oposición elige carta.</li>
    </ul>
  </li>
  <li>Quien gane deja la carta <strong>boca arriba delante de sí</strong>: podrá usarla en una ronda posterior.</li>
  <li>Repón las cartas de Estrategia para que vuelva a haber 3 disponibles.</li>
</ol>
<div class="consejo"><p><strong>Consejo:</strong> comprometer botones es un farol con coste. Si la Oposición iguala, las dos los perdéis sin llevaros nada.</p></div>

<h2>Fase 3 · Operaciones</h2>
<p>Se juegan <strong>6 rondas</strong>. En cada ronda juega primero la sufragista y después la Oposición.</p>

<h3>Tu ronda, paso a paso</h3>
<ol class="pasos">
  <li><strong>(Opcional) ¿Usas una carta reclamada antes?</strong> Si tienes delante una carta de Estado o de Estrategia, puedes jugarla ahora o después de tu carta de la mano. Lee su texto, resuélvelo y <strong>retírala de la partida</strong>.</li>
  <li><strong>Elige una carta de tu mano.</strong> Es obligatorio jugar una por ronda.</li>
  <li><strong>Decide cómo la usas.</strong> Tienes cuatro opciones, explicadas abajo: <em>evento</em>, <em>hacer campaña</em>, <em>organizar</em> o <em>presionar al Congreso</em>.</li>
  <li><strong>Resuelve la acción</strong> y descarta la carta, salvo que sea un evento persistente.</li>
  <li><strong>(Opcional) Carta reclamada después</strong>, si no la usaste en el paso 1.</li>
  <li><strong>Turno de la rival.</strong> Cuando las dos habéis jugado, empieza la ronda siguiente.</li>
</ol>
<div class="nota"><p>En cada ronda puedes jugar, como máximo, <strong>una carta de Estado</strong> y <strong>una de Estrategia</strong>, además de la carta de tu mano.</p></div>

<h3>Las cuatro formas de jugar una carta</h3>
<div class="opciones">
  <div class="opcion">
    <h4>1 · Evento</h4>
    <ol>
      <li>Comprueba sus requisitos: algunos eventos solo se pueden jugar si se cumple una condición o si pagas botones.</li>
      <li>Lee el texto y aplícalo. Si pide una tirada y falla, la carta se descarta sin efecto (puedes pagar un botón para repetir la tirada).</li>
      <li>Descártala. Si es <strong>persistente</strong>, colócala en su casilla: resto del turno, resto de la partida o votación final.</li>
    </ol>
  </div>
  <div class="opcion">
    <h4>2 · Hacer campaña</h4>
    <ol>
      <li>Tira <strong>un dado por cada Campaigner</strong> que tengas en juego.</li>
      <li>Si no te gusta, paga 1 botón para repetir <em>todos</em> los dados (tantas veces como botones tengas).</li>
      <li>Asigna un dado a cada Campaigner.</li>
      <li>Cada Campaigner coloca <strong>tantos cubos como su dado</strong> en estados de <strong>su región</strong>.</li>
      <li>Antes de colocar, puedes pagar 1 botón por Campaigner para moverlo a otra región.</li>
    </ol>
  </div>
  <div class="opcion">
    <h4>3 · Organizar</h4>
    <ol>
      <li>Toma <strong>tantos botones como Campaigners</strong> tengas en juego.</li>
      <li>Descarta la carta.</li>
    </ol>
    <p>Es la forma de conseguir los botones que necesitas para repetir tiradas, mover Campaigners y pujar.</p>
  </div>
  <div class="opcion">
    <h4>4 · Presionar al Congreso</h4>
    <ol>
      <li>Tira <strong>un dado por cada Campaigner</strong> en juego.</li>
      <li>Por <strong>cada 6</strong>, añade o quita un marcador del Congreso.</li>
      <li>Con <strong>6 marcadores</strong>, el Congreso aprueba la enmienda y la envía a los estados (ver más abajo).</li>
    </ol>
  </div>
</div>

<h3>Colocar y quitar cubos</h3>
<ul>
  <li>En cada estado solo puede haber cubos de <strong>un bando</strong>. Si colocas cubos donde tiene cubos la rival, cada cubo tuyo <strong>elimina primero uno suyo</strong>. Cuando el estado queda vacío, tus cubos se quedan.</li>
  <li>Los efectos de «quitar cubos» afectan solo a los de la rival, nunca a los tuyos.</li>
  <li>Un estado con marca verde o cruz roja ya está decidido: <strong>no admite más cubos</strong>.</li>
  <li><strong>Reclamar una carta de Estado:</strong> si colocas tu <strong>cuarto cubo</strong> en un estado que tiene carta de Estado, te la quedas. Es tuya aunque después pierdas cubos allí.</li>
</ul>

<h2>Fase 4 · Limpieza</h2>
<p><strong>Turnos 1 a 5:</strong></p>
<ol class="pasos">
  <li>Descarta las cartas de la casilla <strong>«resto del turno»</strong>. Las de «resto de la partida» se quedan.</li>
  <li>Cada jugador <strong>guarda 1 carta</strong> de su mano para el turno siguiente.</li>
  <li>Avanza el marcador de turno y vuelve a la fase de planificación.</li>
</ol>
<p><strong>Final del turno 6:</strong></p>
<ol class="pasos">
  <li>Si la enmienda <strong>no se ha enviado</strong> a los estados, gana la Oposición.</li>
  <li>Si se ha enviado pero nadie ha ganado, descarta las cartas de «resto del turno» y «resto de la partida» y pasa a la votación final.</li>
</ol>

<h2>Cuando el Congreso aprueba la enmienda</h2>
<p>En cuanto se coloca el <strong>sexto marcador del Congreso</strong>, la enmienda se envía a los estados:</p>
<ol class="pasos">
  <li>Retira todos los marcadores del Congreso. Esa parte de la partida ha terminado.</li>
  <li>En cada estado con <strong>4 o más cubos sufragistas</strong>, retira los cubos y coloca una <strong>marca verde ✓</strong>: ese estado ha ratificado.</li>
  <li>En cada estado con <strong>4 o más cubos rojos</strong>, retira los cubos y coloca una <strong>cruz roja ✗</strong>: ese estado ha rechazado.</li>
</ol>
<p>A partir de ese momento, <strong>cualquier estado que llegue a 4 cubos</strong> de un bando ratifica o rechaza al instante. La partida acaba en cuanto se coloca la marca verde número 36 o la cruz roja número 13.</p>
<div class="consejo"><p><strong>Consejo para la sufragista:</strong> los cubos que pongas antes de aprobar la enmienda no se pierden: se convertirán en ratificaciones de golpe. Pero sin Congreso no hay victoria posible, así que no descuides la presión.</p></div>

<h2 id="votacion-final">Votación final</h2>
<p>Solo se juega si la enmienda se envió pero nadie llegó a 36 ni a 13 tras el turno 6.</p>
<ol class="pasos">
  <li>Por turnos, empezando por la <strong>sufragista</strong>, cada jugadora elige un estado sin decidir.</li>
  <li>Cada bando <strong>tira un dado</strong>. Puedes pagar un botón para repetir tu tirada.</li>
  <li>Cada bando <strong>suma a su tirada los cubos que tenga</strong> en ese estado.</li>
  <li>Gana el total más alto: marca verde ✓ si gana la sufragista y cruz roja ✗ si gana la Oposición.</li>
  <li><strong>Empates:</strong> gana la Oposición, salvo que esté en efecto la carta <em>Miss Febb Wins the Last Vote</em>; entonces los empates son sufragistas.</li>
  <li>Seguid hasta que un bando llegue a su cifra.</li>
</ol>

<h2>Para qué sirven los botones</h2>
<table>
  <tr><th>Uso</th><th>Coste</th></tr>
  <tr><td>Repetir <strong>tu propia tirada</strong> (todos los dados de esa tirada). Nunca la de la rival.</td><td>1 botón por repetición</td></tr>
  <tr><td>Mover un Campaigner a otra región al hacer campaña</td><td>1 botón por Campaigner</td></tr>
  <tr><td>Pujar en la fase de Estrategia</td><td>Lo comprometido, según el resultado</td></tr>
  <tr><td>Pagar el coste de algunos eventos</td><td>Lo que diga la carta</td></tr>
</table>

<h2>Chuleta del turno</h2>
<div class="resumen">
  <ol>
    <li><strong>Planificación:</strong> roba 6 (mano de 7).</li>
    <li><strong>Estrategia</strong> (no en el turno 1): la sufragista compromete botones; la Oposición cede, iguala o supera.</li>
    <li><strong>Operaciones:</strong> 6 rondas, sufragista y luego Oposición. Una carta de la mano por ronda: evento, campaña, organizar o Congreso; además, si quieres, una carta reclamada.</li>
    <li><strong>Limpieza:</strong> descarta «resto del turno», guarda 1 carta y avanza el turno. Tras el turno 6, comprueba la victoria o pasa a la votación final.</li>
  </ol>
</div>

<div class="cta">
  <a href="#/cartas">Ver la historia de las cartas</a>
  <a href="#/" class="sec">Volver a la presentación del juego</a>
</div>
`
  }
);
