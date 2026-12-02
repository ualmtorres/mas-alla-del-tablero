/*
 * Votes for Women (Fort Circle Games, 2022) — Mazo de Oposición (52 cartas)
 *
 * Campos de cada carta:
 *   id         slug único: se usa en el enlace directo (#/carta/<id>)
 *   n          posición en el mazo (orden de la lista del juego)
 *   titulo     título original en inglés, tal como aparece en la carta
 *   titulo_es  título de la edición en español
 *   era        inicio | temprana | media | tardia
 *   fecha      { anio, mes?, dia?, texto, aprox? }  → orden cronológico
 *   resena     reseña breve propia (array de párrafos); se muestra en «Más datos»
 *   ampliacion texto principal: por qué importa el suceso (array de párrafos)
 *   actualizacion { titulo, periodo?, texto: [párrafos] } → un caso de 1960 a hoy
 *                que sirve de referente actual para calibrar el suceso
 *   buscarImagenes { historicas, actuales } → enlaces de búsqueda de imágenes
 *   estado     "verificada" → evento identificado con seguridad
 *              "contexto"   → el título alude a un fenómeno general; la reseña
 *                             explica ese contexto y conviene contrastarla con
 *                             el texto histórico impreso en la carta
 *              "pendiente"  → referencia histórica aún sin identificar
 *   wiki       artículos de en.wikipedia de los que el carrusel toma imágenes
 *              en dominio público (ver assets/app.js y tools/fetch-images.mjs)
 *   imagenes   (opcional) imágenes fijas: { src, titulo, autor, licencia, fuente }
 *   fuentes    enlaces de referencia: { texto, url }
 */
(window.GAME_DECKS = window.GAME_DECKS || []).push({
  id: "oposicion",
  nombre: "Oposición",
  descripcion: "Cartas rojas: personas, organizaciones, intereses económicos y acontecimientos que frenaron el sufragio femenino.",
  color: "#b3261e",
  cartas: [
    {
      id: "the-patriarchy", n: 1, titulo: "The Patriarchy", titulo_es: "El patriarcado",
      era: "inicio", fecha: { anio: 1848, texto: "Hacia 1848", aprox: true }, estado: "contexto",
      resena: [
        "Es la carta de inicio de la Oposición y representa el punto de partida: un orden legal y social en el que las mujeres casadas quedaban subsumidas en la figura jurídica del marido (la doctrina del <em>coverture</em>), sin derecho a votar, a disponer de su salario ni, en muchos estados, a poseer bienes propios.",
        "La Declaración de Sentimientos de Seneca Falls (1848) enumeró precisamente esos agravios. Frente a ella no había todavía una organización antisufragista: bastaba con la inercia de las leyes, las iglesias y la costumbre para mantener a las mujeres fuera de la vida política."
      ],
      ampliacion: ["Cuando comenzó el movimiento sufragista organizado estadounidense, con la Convención de Seneca Falls de 1848, las mujeres vivían sometidas a un sistema de dependencia jurídica, económica y social respecto a los hombres. En muchos estados, las mujeres casadas tenían importantes limitaciones para administrar sus propiedades, disponer de sus ingresos o firmar contratos. La política era considerada una actividad masculina. Las sufragistas no pretendían únicamente conseguir el derecho al voto, sino transformar una estructura social que llevaba siglos considerándose natural."],
      actualizacion: { titulo: "La eliminación del permiso marital en España", periodo: "1975",
        texto: ["Durante el franquismo, las mujeres casadas necesitaban la autorización del marido para realizar numerosas actividades económicas y jurídicas, como trabajar o abrir una cuenta bancaria. La reforma del Código Civil de 1975 eliminó el permiso marital. Hasta entonces, la dependencia de la mujer no era solamente una costumbre social, sino que estaba respaldada por la legislación. El paralelismo permite entender que el patriarcado no es exclusivamente una cuestión de actitudes individuales, sino también un sistema institucional que puede perpetuar la desigualdad."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Seneca%20Falls%20convention%201848&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Secci%C3%B3n%20Femenina%20franquismo%20permiso%20marital&title=Special:MediaSearch&type=image" },
      wiki: ["Coverture", "Declaration of Sentiments"],
      fuentes: [{ texto: "Wikipedia: Coverture", url: "https://en.wikipedia.org/wiki/Coverture" }]
    },

    /* ───────────────────────── ERA TEMPRANA ───────────────────────── */
    {
      id: "the-civil-war", n: 2, titulo: "The Civil War", titulo_es: "La Guerra de Secesión",
      era: "temprana", fecha: { anio: 1861, mes: 4, texto: "1861–1865" }, estado: "verificada",
      resena: [
        "Al estallar la Guerra de Secesión, las líderes del movimiento suspendieron sus convenciones anuales por los derechos de la mujer y volcaron su energía en la causa abolicionista: en 1863 Elizabeth Cady Stanton y Susan B. Anthony fundaron la Liga Nacional Leal de Mujeres, que reunió cientos de miles de firmas a favor de una enmienda contra la esclavitud.",
        "El parón tuvo un coste: el sufragio femenino quedó aplazado durante cuatro años y, al terminar la guerra, la prioridad política pasó a ser el voto de los hombres afroamericanos recién emancipados."
      ],
      ampliacion: ["Durante la Guerra de Secesión estadounidense, muchas activistas suspendieron o redujeron sus campañas sufragistas para concentrar sus esfuerzos en la abolición de la esclavitud y en la colaboración con la Unión. Las mujeres desempeñaron importantes funciones como enfermeras, trabajadoras y organizadoras de actividades de asistencia. Tras la guerra, las sufragistas esperaban que su contribución y el proceso de ampliación de derechos civiles favorecieran también el reconocimiento de sus reivindicaciones. Sin embargo, el sufragio femenino volvió a quedar relegado."],
      actualizacion: { titulo: "Las mujeres durante la revolución iraní", periodo: "1979",
        texto: ["Numerosas mujeres iraníes participaron en la revolución contra el régimen del sah, incluyendo mujeres islamistas, liberales y de izquierdas. Tras el triunfo revolucionario, el nuevo régimen islámico impuso progresivamente restricciones sobre la vestimenta y otros aspectos de la libertad femenina. Muchas mujeres que habían contribuido a transformar políticamente el país descubrieron que aquella transformación no garantizaba su propia emancipación. El paralelismo está en cómo las reivindicaciones de las mujeres pueden quedar subordinadas a otras causas políticas consideradas prioritarias."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=American%20Civil%20War%20women%20nurses&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Iran%20women%20protest%20March%201979&title=Special:MediaSearch&type=image" },
      wiki: ["American Civil War", "Women's Loyal National League"],
      fuentes: [{ texto: "Wikipedia: Women's Loyal National League", url: "https://en.wikipedia.org/wiki/Women%27s_Loyal_National_League" }]
    },
    {
      id: "15th-divides-suffragists", n: 3, titulo: "15th Divides Suffragists", titulo_es: "La Decimoquinta divide a las sufragistas",
      era: "temprana", fecha: { anio: 1869, mes: 5, texto: "1869" }, estado: "verificada",
      resena: [
        "La Decimoquinta Enmienda prohibió negar el voto por «raza, color o condición previa de servidumbre», pero no por sexo. El debate rompió la Asociación Americana por la Igualdad de Derechos en 1869.",
        "Stanton y Anthony fundaron la National Woman Suffrage Association, que se opuso a la enmienda y a veces recurrió a argumentos racistas; Lucy Stone y otros crearon la American Woman Suffrage Association, que la apoyó. El movimiento quedó dividido en dos organizaciones rivales durante más de veinte años, hasta su reunificación en 1890."
      ],
      ampliacion: ["La XV Enmienda prohibió negar el derecho al voto por motivos de raza, color o anterior condición de esclavitud, pero no por razones de sexo. El movimiento sufragista se dividió. Susan B. Anthony y Elizabeth Cady Stanton rechazaron que se aprobara una ampliación del sufragio que continuaba excluyendo a las mujeres. Lucy Stone y otras activistas prefirieron apoyarla, considerando que constituía un avance, aunque fuera incompleto. Algunas sufragistas llegaron incluso a utilizar argumentos racistas para reclamar que las mujeres blancas, especialmente las que tenían formación, no debían quedar por detrás de los hombres negros. La ruptura demuestra que los movimientos emancipadores no siempre son solidarios entre sí."],
      actualizacion: { titulo: "La división del feminismo ante la Ley Trans española", periodo: "2021–2023",
        texto: ["La aprobación de la Ley Trans provocó una importante división dentro del feminismo español. Un sector consideraba que el reconocimiento de la identidad de género y la autodeterminación constituían una ampliación necesaria de los derechos humanos. Otro sector entendía que determinados aspectos de la reforma podían entrar en conflicto con los derechos de las mujeres basados en el sexo. Sin equiparar moralmente ambos debates, existe un paralelismo en la dificultad de conciliar diferentes reivindicaciones de igualdad dentro de movimientos que anteriormente habían compartido numerosas luchas."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Elizabeth%20Cady%20Stanton%20Lucy%20Stone%20Susan%20B%20Anthony&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Ley%20trans%20Espa%C3%B1a%20manifestaciones%202023&title=Special:MediaSearch&type=image" },
      wiki: ["Fifteenth Amendment to the United States Constitution", "American Equal Rights Association"],
      fuentes: [{ texto: "Wikipedia: American Equal Rights Association", url: "https://en.wikipedia.org/wiki/American_Equal_Rights_Association" }]
    },
    {
      id: "senator-joseph-brown", n: 4, titulo: "Senator Joseph Brown", titulo_es: "Senador Joseph Brown",
      era: "temprana", fecha: { anio: 1886, mes: 12, dia: 8, texto: "Diciembre de 1886 – enero de 1887" }, estado: "verificada",
      resena: [
        "Joseph E. Brown, antiguo gobernador confederado de Georgia y senador desde 1880, fue una de las voces más duras en el primer gran debate del Senado sobre la enmienda sufragista.",
        "En sus intervenciones de 1886–1887 sostuvo que la naturaleza y la religión habían asignado a la mujer el hogar y la maternidad, y que llevarla a las urnas degradaría tanto a la mujer como a la familia. Sus discursos se imprimieron y circularon como munición antisufragista durante décadas."
      ],
      ampliacion: ["Joseph Brown fue gobernador de Georgia durante la Confederación y posteriormente senador estadounidense. Defendía que las mujeres ejercían una influencia moral y espiritual sobre la sociedad mucho más importante que la que podrían conseguir mediante el voto. Consideraba que la política podía alejarlas de sus obligaciones familiares y domésticas. Era una forma de oposición aparentemente protectora: ensalzar a las mujeres como madres y esposas mientras se les negaba la igualdad política."],
      actualizacion: { titulo: "Juan Pablo II y la ordenación sacerdotal femenina", periodo: "1994",
        texto: ["Juan Pablo II defendió la dignidad de las mujeres y la importancia de su aportación a la sociedad, pero estableció que la Iglesia católica no tenía autoridad para ordenar sacerdotisas. La argumentación religiosa presentaba a hombres y mujeres como igualmente dignos, aunque destinados a desempeñar funciones diferentes. El paralelismo está en distinguir entre igualdad de dignidad e igualdad efectiva en el acceso a posiciones de autoridad."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Joseph%20Emerson%20Brown%20senator%20portrait&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Juan%20Pablo%20II&title=Special:MediaSearch&type=image" },
      wiki: ["Joseph E. Brown"],
      fuentes: [
        { texto: "Wikipedia: Joseph E. Brown", url: "https://en.wikipedia.org/wiki/Joseph_E._Brown" },
        { texto: "Project Gutenberg: discursos de 1886–1887 (Blair, Brown, Dolph, Vest, Hoar)", url: "https://www.gutenberg.org/ebooks/11114" }
      ]
    },
    {
      id: "minor-v-happersett", n: 5, titulo: "Minor v. Happersett", titulo_es: "El caso Minor contra Happersett",
      era: "temprana", fecha: { anio: 1875, mes: 3, dia: 29, texto: "29 de marzo de 1875" }, estado: "verificada",
      resena: [
        "Virginia Minor, sufragista de Misuri, intentó inscribirse para votar en 1872 apoyándose en la Decimocuarta Enmienda: si las mujeres eran ciudadanas, razonaba, tenían derecho al voto. El registrador Reese Happersett se lo negó y ella lo demandó.",
        "El Tribunal Supremo falló por unanimidad que la ciudadanía no conllevaba el derecho al sufragio y que cada estado podía decidir quién votaba. La sentencia cerró la vía judicial y obligó al movimiento a buscar una enmienda constitucional propia."
      ],
      ampliacion: ["En 1872, Virginia Minor intentó inscribirse en el registro electoral de Misuri, pero el funcionario Reese Happersett se lo impidió por ser mujer. Minor recurrió a los tribunales amparándose en la XIV Enmienda de la Constitución estadounidense, aprobada en 1868, que reconocía la ciudadanía a las personas nacidas o naturalizadas en Estados Unidos, incluidos los antiguos esclavos. Su argumento era que, si las mujeres eran ciudadanas de pleno derecho, debían tener también derecho al voto. En 1875, el Tribunal Supremo rechazó unánimemente esta interpretación. Reconoció que las mujeres eran ciudadanas, pero consideró que el derecho al voto no era una consecuencia necesaria de la ciudadanía. Esta sentencia supuso un importante revés para el movimiento sufragista, que vio cerrada una vía judicial para conseguir el voto femenino. Habría que esperar otros 45 años, hasta la aprobación de la XIX Enmienda en 1920, para que la Constitución prohibiera la discriminación electoral por razón de sexo."],
      actualizacion: { titulo: "El matrimonio homosexual en España", periodo: "2005–2012",
        texto: ["En 2005, España aprobó el matrimonio entre personas del mismo sexo durante el Gobierno de José Luis Rodríguez Zapatero. El Partido Popular recurrió la reforma ante el Tribunal Constitucional, argumentando, entre otras cuestiones, que el artículo 32 de la Constitución establecía: «El hombre y la mujer tienen derecho a contraer matrimonio con plena igualdad jurídica». Los defensores de la reforma sostenían que este artículo garantizaba la igualdad jurídica entre hombres y mujeres, pero no prohibía expresamente el matrimonio entre personas del mismo sexo. En 2012, el Tribunal Constitucional avaló la reforma, considerando que la Constitución podía interpretarse atendiendo también a la evolución de la sociedad. En ambos casos se discutía si un texto constitucional permitía extender un derecho a un colectivo históricamente excluido. Sin embargo, los tribunales resolvieron en sentidos opuestos: en Estados Unidos prevaleció una interpretación restrictiva; en España, una interpretación evolutiva permitió consolidar la ampliación de derechos."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Virginia%20Minor%20suffragist%20portrait&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=matrimonio%20igualitario%20Espa%C3%B1a%20manifestaci%C3%B3n%202005&title=Special:MediaSearch&type=image" },
      wiki: ["Minor v. Happersett", "Virginia Minor"],
      fuentes: [{ texto: "Wikipedia: Minor v. Happersett", url: "https://en.wikipedia.org/wiki/Minor_v._Happersett" }]
    },
    {
      id: "senate-rejects-suffrage-amendment", n: 6, titulo: "Senate Rejects Suffrage Amendment", titulo_es: "El Senado rechaza la enmienda sufragista",
      era: "temprana", fecha: { anio: 1887, mes: 1, dia: 25, texto: "25 de enero de 1887" }, estado: "verificada",
      resena: [
        "La enmienda que presentó el senador Aaron Sargent en 1878 —conocida después como «enmienda Susan B. Anthony»— pasó casi nueve años en comisión antes de llegar al pleno.",
        "En la primera votación, el 25 de enero de 1887, el Senado la rechazó con claridad. La propuesta no volvería a votarse en el pleno del Senado hasta 1914."
      ],
      ampliacion: ["El 25 de enero de 1887, el Senado estadounidense votó por primera vez una propuesta de enmienda constitucional destinada a reconocer el sufragio femenino. La propuesta fue rechazada por 34 votos en contra frente a 16 a favor. La derrota puso de manifiesto la enorme distancia existente entre el crecimiento del movimiento sufragista y su capacidad para transformar las instituciones políticas. Otros 26 senadores no votaron."],
      actualizacion: { titulo: "El Senado argentino rechaza la legalización del aborto", periodo: "2018",
        texto: ["En 2018, después de una impresionante movilización feminista conocida como la Marea Verde, la Cámara de Diputados argentina aprobó un proyecto para legalizar el aborto. Sin embargo, el Senado rechazó la reforma por 38 votos contra 31, con dos abstenciones. Las organizaciones feministas continuaron movilizándose y finalmente consiguieron la aprobación de la ley en diciembre de 2020. En ambos casos, una derrota parlamentaria no significó la desaparición del movimiento social, sino una etapa dentro de una lucha política más prolongada."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=US%20Senate%20woman%20suffrage%201887&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Argentina%20marea%20verde%202018&title=Special:MediaSearch&type=image" },
      wiki: ["Nineteenth Amendment to the United States Constitution", "Aaron A. Sargent"],
      fuentes: [{ texto: "Senado de EE. UU.: cronología del centenario del sufragio", url: "https://www.senate.gov/about/women-of-the-senate/nineteenth-amendment-vertical-timeline.htm" }]
    },
    {
      id: "south-dakota-rejects-suffrage", n: 7, titulo: "South Dakota Rejects Suffrage", titulo_es: "Dakota del Sur rechaza el sufragio",
      era: "temprana", fecha: { anio: 1890, mes: 11, texto: "Noviembre de 1890" }, estado: "verificada",
      resena: [
        "Recién admitida como estado, Dakota del Sur sometió a referéndum el voto femenino en 1890. Susan B. Anthony, Anna Howard Shaw y Carrie Chapman Catt recorrieron el territorio en una campaña agotadora y con pocos recursos.",
        "Los votantes lo rechazaron por amplio margen. Fue la primera de varias derrotas en el estado (1898, 1910, 1914 y 1916) antes de su aprobación en 1918, y una lección temprana de lo difícil que era ganar referendos estado por estado."
      ],
      ampliacion: ["En 1890, Dakota del Sur celebró un referéndum sobre el sufragio femenino. Las mujeres no podían participar en la votación, de modo que eran exclusivamente los hombres quienes decidían si ellas debían adquirir ese derecho. La propuesta fue rechazada. El movimiento sufragista tuvo que continuar realizando campañas y enfrentándose a nuevas derrotas hasta conseguir el reconocimiento del sufragio femenino en Dakota del Sur en 1918."],
      actualizacion: { titulo: "El referéndum sobre el matrimonio homosexual en Australia", periodo: "2017",
        texto: ["Australia realizó en 2017 una consulta postal nacional para decidir si debía legalizar el matrimonio entre personas del mismo sexo. A diferencia de Dakota del Sur, las personas directamente afectadas sí podían participar en la consulta. Aproximadamente el 62 % votó a favor. El elemento común es el debate sobre si los derechos de una minoría o de un colectivo históricamente discriminado deben estar sujetos a la aprobación de la mayoría."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=South%20Dakota%20suffrage%201890&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Australia%20marriage%20equality%202017&title=Special:MediaSearch&type=image" },
      wiki: ["Women's suffrage in South Dakota"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in South Dakota", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_South_Dakota" }]
    },
    {
      id: "gerrymandering", n: 8, titulo: "Gerrymandering", titulo_es: "Gerrymandering",
      era: "temprana", fecha: { anio: 1812, texto: "1812 y siglo XIX", aprox: true }, estado: "contexto",
      resena: [
        "El trazado interesado de los distritos —el <em>gerrymandering</em>— y el reparto desigual de escaños daban un peso desproporcionado a los distritos rurales y a las maquinarias de partido en muchas legislaturas estatales.",
        "Como la ratificación de una enmienda dependía de esas cámaras, una minoría bien colocada podía bloquear reformas apoyadas por buena parte de la población. Para el movimiento sufragista, ganar la opinión pública no bastaba: había que ganar escaño a escaño."
      ],
      ampliacion: ["El término gerrymandering nació en 1812, cuando durante el mandato del gobernador Elbridge Gerry se aprobó en Massachusetts una redistribución electoral que favorecía a su partido. Consiste en diseñar los límites de las circunscripciones electorales para beneficiar a una determinada fuerza política o reducir la representación de determinados grupos. Esta práctica permite alterar la traducción de los votos en escaños sin necesidad de falsificar las papeletas. En el contexto del sufragismo, evidencia que conseguir el derecho al voto no es suficiente si el sistema electoral dificulta que determinados sectores obtengan representación efectiva."],
      actualizacion: { titulo: "La manipulación de circunscripciones en Carolina del Norte", periodo: "2019",
        texto: ["En 2019, el Tribunal Supremo estadounidense resolvió el caso Rucho contra Common Cause, relacionado con la manipulación partidista de circunscripciones electorales. El tribunal consideró que las reclamaciones de gerrymandering partidista planteaban cuestiones que no correspondía resolver a los tribunales federales. El caso muestra que, dos siglos después, sigue existiendo el problema de que los representantes políticos puedan seleccionar indirectamente a sus electores, en lugar de que sean los electores quienes seleccionen libremente a sus representantes."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Gerry%20Mander%201812%20cartoon&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=North%20Carolina%20gerrymandering%20map&title=Special:MediaSearch&type=image" },
      wiki: ["Gerrymandering in the United States"],
      fuentes: [{ texto: "Wikipedia: Gerrymandering in the United States", url: "https://en.wikipedia.org/wiki/Gerrymandering_in_the_United_States" }]
    },
    {
      id: "border-states", n: 9, titulo: "Border States", titulo_es: "Estados fronterizos",
      era: "temprana", fecha: { anio: 1865, texto: "Posguerra civil", aprox: true }, estado: "contexto",
      resena: [
        "Kentucky, Maryland, Delaware, Misuri y Virginia Occidental eran esclavistas pero permanecieron en la Unión durante la guerra. Tras ella compartieron con el Sur la defensa de los «derechos de los estados» y el rechazo a la intervención federal.",
        "Esa cultura política los convirtió en terreno difícil para el sufragio: Maryland rechazó la Decimonovena Enmienda en 1920 (no la ratificó simbólicamente hasta 1941) y Delaware, en el verano decisivo de 1920, tampoco la aprobó."
      ],
      ampliacion: ["Los estados fronterizos eran territorios situados entre el norte y el sur de Estados Unidos. Algunos, como Kentucky, Misuri, Maryland y Delaware, permitían la esclavitud, pero permanecieron dentro de la Unión durante la Guerra de Secesión. La población estaba profundamente dividida. Las tensiones raciales, políticas y económicas dificultaban la aparición de movimientos reformistas como el sufragismo. La defensa de la unidad nacional tampoco implicaba necesariamente defender la igualdad entre hombres y mujeres."],
      actualizacion: { titulo: "El aborto en Irlanda del Norte", periodo: "2019",
        texto: ["Mientras que el aborto era legal en Gran Bretaña desde 1967, Irlanda del Norte mantuvo una legislación mucho más restrictiva durante décadas. Las divisiones religiosas, el conservadurismo social y las particularidades políticas del territorio dificultaron la extensión de este derecho hasta su despenalización en 2019. Ambos casos muestran cómo determinados territorios, condicionados por sus conflictos internos y tradiciones, pueden quedar rezagados respecto a las reformas sociales del resto del país."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=American%20Civil%20War%20border%20states%20map&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Northern%20Ireland%20abortion%20decriminalisation%202019&title=Special:MediaSearch&type=image" },
      wiki: ["Border states (American Civil War)"],
      fuentes: [{ texto: "Wikipedia: Border states (American Civil War)", url: "https://en.wikipedia.org/wiki/Border_states_(American_Civil_War)" }]
    },
    {
      id: "horace-greeley", n: 10, titulo: "Horace Greeley", titulo_es: "Horace Greeley",
      era: "temprana", fecha: { anio: 1867, texto: "1867" }, estado: "verificada",
      resena: [
        "Director del <em>New York Tribune</em> y antiguo aliado de Stanton y Anthony en la causa abolicionista, Greeley presidió en 1867 el comité sobre el sufragio de la convención constitucional de Nueva York, que recomendó no conceder el voto a las mujeres.",
        "Las sufragistas respondieron presentando una petición encabezada por la propia esposa de Greeley, Mary Cheney Greeley, lo que lo humilló públicamente. A partir de entonces su periódico se volvió hostil al movimiento."
      ],
      ampliacion: ["Horace Greeley fue fundador y director del periódico <em>New York Tribune</em>, uno de los medios de comunicación más influyentes de Estados Unidos. Defendió la abolición de la esclavitud y diversas reformas sociales. Sin embargo, se opuso al sufragio femenino, sosteniendo que la mayoría de las mujeres no estaba interesada en participar en política. Su figura demuestra que defender determinadas causas progresistas no convierte automáticamente a una persona en defensora de todas las reivindicaciones de igualdad."],
      actualizacion: { titulo: "Germaine Greer y los derechos de las personas trans", periodo: "2015",
        texto: ["Germaine Greer fue una de las figuras fundamentales del feminismo de los años setenta, especialmente por su defensa de la emancipación sexual y social de las mujeres. Décadas después protagonizó importantes polémicas por sus posiciones sobre la identidad de las mujeres trans. El paralelismo no implica que ambas reivindicaciones sean idénticas. Lo interesante es observar cómo una persona considerada históricamente progresista puede mantener posiciones restrictivas ante otras reivindicaciones de reconocimiento e igualdad."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Horace%20Greeley%20portrait&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Germaine%20Greer&title=Special:MediaSearch&type=image" },
      wiki: ["Horace Greeley"],
      fuentes: [{ texto: "Wikipedia: Horace Greeley", url: "https://en.wikipedia.org/wiki/Horace_Greeley" }]
    },
    {
      id: "new-york-newspapers", n: 11, titulo: "New York Newspapers", titulo_es: "La prensa de Nueva York",
      era: "temprana", fecha: { anio: 1890, texto: "Hacia 1890–1910", aprox: true }, estado: "contexto",
      resena: [
        "La Convención de Seneca Falls fue recibida con burlas por buena parte de la prensa: varios diarios ridiculizaron la Declaración de Sentimientos y a sus firmantes, hasta el punto de que algunas de ellas retiraron su firma.",
        "Durante décadas, los grandes periódicos de Nueva York —entonces el centro de la prensa nacional— alternaron la caricatura y la hostilidad abierta, y moldearon la imagen de la sufragista como mujer excéntrica o masculinizada."
      ],
      ampliacion: ["A finales del siglo XIX, algunos periódicos ridiculizaban a las sufragistas, presentándolas como mujeres masculinizadas, agresivas, incapaces de encontrar marido o dispuestas a abandonar a sus hijos. El humor y las caricaturas políticas servían para desacreditar las reivindicaciones feministas sin necesidad de discutir seriamente sus argumentos. La prensa tenía una enorme capacidad para determinar qué comportamientos sociales eran considerados respetables y cuáles merecían el rechazo público."],
      actualizacion: { titulo: "La prensa sensacionalista británica y la homosexualidad", periodo: "1987–1988",
        texto: ["Durante los años ochenta, parte de la prensa sensacionalista británica presentó la homosexualidad como una amenaza para la infancia y los valores familiares. En ese contexto, el Gobierno de Margaret Thatcher aprobó en 1988 la conocida Sección 28, que restringía la promoción de la homosexualidad por parte de las autoridades locales y afectó especialmente al ámbito educativo. La norma fue derogada en Escocia en 2000 y en Inglaterra y Gales en 2003. El paralelismo demuestra que los medios de comunicación pueden contribuir a generar un clima de rechazo social favorable a determinadas restricciones de derechos."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=New%20York%20anti%20suffrage%20cartoons&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=British%20press%20Section%2028%201988&title=Special:MediaSearch&type=image" },
      wiki: ["Seneca Falls Convention"],
      fuentes: [{ texto: "Wikipedia: Seneca Falls Convention", url: "https://en.wikipedia.org/wiki/Seneca_Falls_Convention" }]
    },
    {
      id: "senator-george-vest", n: 12, titulo: "Senator George Vest", titulo_es: "Senador George Vest",
      era: "temprana", fecha: { anio: 1887, mes: 1, texto: "Enero de 1887" }, estado: "verificada",
      resena: [
        "George Graham Vest, senador demócrata por Misuri, pronunció en enero de 1887 uno de los discursos más citados contra la enmienda sufragista.",
        "Vest defendió que la influencia de la mujer debía ejercerse en el hogar y no en la política, y que el voto femenino destruiría la armonía familiar. Su intervención, junto a la de Joseph Brown, contribuyó al rechazo de la enmienda en el Senado ese mismo mes."
      ],
      ampliacion: ["George Graham Vest fue un senador demócrata de Misuri y antiguo representante político de la Confederación. Consideraba que el sufragio femenino amenazaba las instituciones tradicionales estadounidenses. Llegó a oponerse a la incorporación de Wyoming como estado porque su Constitución reconocía el derecho al voto de las mujeres. Su oposición, por tanto, pretendía impedir que prosperaran incluso las experiencias territoriales de igualdad política."],
      actualizacion: { titulo: "Viktor Orbán y la política familiar húngara", periodo: "2010–2021",
        texto: ["El dirigente conservador húngaro ha promovido reformas constitucionales y legislativas destinadas a proteger su concepción tradicional de la familia, restringiendo determinados derechos de las personas LGTBI y excluyendo el matrimonio homosexual. El paralelismo reside en considerar que determinadas ampliaciones de derechos constituyen una amenaza para las instituciones sobre las que se asienta la sociedad. No significa que Orbán se oponga al sufragio femenino, sino que comparte con Vest una concepción conservadora del orden social en estos ámbitos."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=George%20Graham%20Vest%20portrait&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Viktor%20Orb%C3%A1n&title=Special:MediaSearch&type=image" },
      wiki: ["George Graham Vest"],
      fuentes: [{ texto: "Wikipedia: George Graham Vest", url: "https://en.wikipedia.org/wiki/George_Graham_Vest" }]
    },
    {
      id: "catharine-beecher", n: 13, titulo: "Catharine Beecher", titulo_es: "Catharine Beecher",
      era: "temprana", fecha: { anio: 1871, texto: "1871" }, estado: "verificada",
      resena: [
        "Pionera de la educación femenina y hermana de Harriet Beecher Stowe, Catharine Beecher defendió que las mujeres ejercieran su influencia como educadoras y gestoras del hogar, no como votantes.",
        "En <em>Woman Suffrage and Woman's Profession</em> (1871) argumentó que el voto apartaría a las mujeres de su verdadera «profesión». Su caso muestra una paradoja frecuente: mujeres con gran proyección pública que se oponían a la participación política de las demás."
      ],
      ampliacion: ["Catharine Beecher fue una escritora y educadora estadounidense que defendió la mejora de la formación de las mujeres, pero se opuso al sufragio femenino. Consideraba que las mujeres podían ejercer una influencia decisiva sobre la sociedad mediante la educación, la maternidad y la administración del hogar. En 1871 participó en una iniciativa dirigida al Congreso para evitar la aprobación del sufragio femenino. Entendía que la incorporación de las mujeres a la política podía perjudicar sus responsabilidades domésticas."],
      actualizacion: { titulo: "Phyllis Schlafly y la oposición a la igualdad constitucional", periodo: "1972–1982",
        texto: ["Phyllis Schlafly fue una activista conservadora estadounidense que encabezó la campaña contra la Enmienda de Igualdad de Derechos, conocida como ERA. Argumentaba que la igualdad jurídica absoluta podía perjudicar a las mujeres, privándolas de determinadas protecciones y alterando el modelo familiar tradicional. Su campaña contribuyó a que la enmienda no consiguiera las ratificaciones necesarias dentro del plazo establecido. Es uno de los paralelismos más directos de toda la colección: dos mujeres cultas, políticamente influyentes y capaces de movilizar a otras mujeres contra determinadas reivindicaciones feministas. Su historia aparece en la serie <em>Mrs. America</em> (2020), protagonizada por Cate Blanchett."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Catharine%20Beecher%20portrait&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Phyllis%20Schlafly%20STOP%20ERA&title=Special:MediaSearch&type=image" },
      wiki: ["Catharine Beecher"],
      fuentes: [{ texto: "Wikipedia: Catharine Beecher", url: "https://en.wikipedia.org/wiki/Catharine_Beecher" }]
    },
    {
      id: "progress-not-politics", n: 14, titulo: "Progress, Not Politics", titulo_es: "Progreso, no política",
      era: "temprana", fecha: { anio: 1880, texto: "Décadas de 1870–1880", aprox: true }, estado: "contexto",
      resena: [
        "Muchas antisufragistas no se presentaban como enemigas del avance de la mujer, sino como defensoras de otra vía: la filantropía, los clubes femeninos, la educación y la reforma social, al margen de la política partidista.",
        "Sostenían que las mujeres tenían más influencia precisamente porque no votaban y se mantenían «por encima» de los partidos. El argumento resultaba atractivo para mujeres acomodadas y activas en la vida cívica, y restó apoyos al movimiento sufragista."
      ],
      ampliacion: ["Algunos opositores al sufragio sostenían que las mujeres podían mejorar la sociedad mediante la beneficencia, la educación, la asistencia sanitaria y otras actividades sociales, sin necesidad de intervenir directamente en política. No rechazaban necesariamente todos los avances femeninos, pero pretendían establecer un límite: las mujeres podían contribuir al bienestar social sin participar en las decisiones que determinaban dicho bienestar."],
      actualizacion: { titulo: "Las cuotas de representación femenina en España", periodo: "2007",
        texto: ["La Ley de Igualdad de 2007 introdujo requisitos de representación equilibrada entre hombres y mujeres en las candidaturas electorales. Sus detractores defendían, entre otros argumentos, que las mujeres podían acceder a la política por sus propios méritos sin necesidad de imponer porcentajes de representación. El Tribunal Constitucional avaló estas medidas en 2008. El debate de fondo era si bastaba con permitir formalmente que las mujeres participaran en política o si resultaba necesario intervenir sobre las estructuras que dificultaban su acceso efectivo al poder."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=anti%20suffrage%20progress%20not%20politics&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Ley%20igualdad%20Espa%C3%B1a%202007&title=Special:MediaSearch&type=image" },
      wiki: ["Anti-suffragism"],
      fuentes: [{ texto: "National Park Service: Anti-suffragism in the United States", url: "https://www.nps.gov/articles/anti-suffragism-in-the-united-states.htm" }]
    },
    {
      id: "southern-hospitality", n: 15, titulo: "Southern \"Hospitality\"", titulo_es: "La «hospitalidad» sureña",
      era: "temprana", fecha: { anio: 1870, texto: "Hacia 1870–1900", aprox: true }, estado: "contexto",
      resena: [
        "Las comillas del título son irónicas. En el Sur de la Reconstrucción, el sufragio femenino se asociaba con el abolicionismo del Norte y con la intervención federal, y las conferenciantes sufragistas encontraban salas cerradas, prensa hostil y escaso público.",
        "Durante décadas, el movimiento apenas pudo organizarse en los antiguos estados confederados, que acabarían concentrando la mayoría de los rechazos a la Decimonovena Enmienda."
      ],
      ampliacion: ["La sociedad tradicional del sur de Estados Unidos idealizaba a la mujer blanca como una dama refinada, delicada, respetable y protegida por los hombres. Este modelo de feminidad justificaba que permaneciera apartada de la política, considerada una actividad desagradable y conflictiva. Además, aquella imagen idealizada no reflejaba las condiciones de vida de las mujeres negras ni de muchas trabajadoras pobres. La supuesta protección masculina podía convertirse así en una justificación de la subordinación femenina."],
      actualizacion: { titulo: "El debate sobre el piropo y el acoso callejero", periodo: "2018–2022",
        texto: ["En España, el debate sobre el acoso callejero enfrentó a quienes consideraban determinados comentarios hacia las mujeres una expresión de galantería con quienes los interpretaban como comportamientos invasivos cuando no eran deseados. La Ley Orgánica de Garantía Integral de la Libertad Sexual de 2022 incorporó una infracción penal leve para determinadas expresiones o proposiciones sexuales que generasen una situación objetivamente humillante, hostil o intimidatoria. En ambos contextos se discute quién determina qué constituye un trato respetuoso hacia las mujeres: quienes lo ejercen o quienes lo reciben."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Southern%20belle%20historical%20illustration&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=acoso%20callejero%20Espa%C3%B1a%202022&title=Special:MediaSearch&type=image" },
      wiki: ["Reconstruction era"],
      fuentes: [{ texto: "Wikipedia: Reconstruction era", url: "https://en.wikipedia.org/wiki/Reconstruction_era" }]
    },
    {
      id: "beer-brewers", n: 16, titulo: "Beer Brewers", titulo_es: "Los cerveceros",
      era: "temprana", fecha: { anio: 1880, texto: "Hacia 1880–1920", aprox: true }, estado: "contexto",
      resena: [
        "La Asociación de Cerveceros de Estados Unidos, fundada en 1862, temía que las mujeres votaran a favor de la prohibición del alcohol, dado el peso de la Unión Cristiana de Mujeres por la Templanza dentro del movimiento sufragista.",
        "Los cerveceros financiaron campañas contra los referendos sufragistas y presionaron a legisladores estatales. Una investigación del Senado en 1918–1919 sacó a la luz parte de ese gasto político."
      ],
      ampliacion: ["La industria cervecera y otros sectores vinculados a la venta de alcohol vieron con preocupación el crecimiento del movimiento sufragista. Muchas sufragistas participaban también en organizaciones que defendían la prohibición del alcohol, al considerarlo relacionado con la pobreza familiar, la violencia doméstica y el abandono económico de las mujeres y los hijos. Los empresarios del sector temían que la incorporación de las mujeres al electorado favoreciera la aprobación de leyes prohibicionistas. Por tanto, parte de la oposición al sufragio tenía una motivación fundamentalmente económica."],
      actualizacion: { titulo: "La oposición empresarial a la ley antitabaco española", periodo: "2010–2011",
        texto: ["La prohibición de fumar en bares y restaurantes generó una fuerte oposición por parte de sectores de la hostelería, que advertían de pérdidas económicas y destrucción de empleo. La reforma terminó aprobándose por razones de salud pública. Ambos casos muestran cómo un sector empresarial puede movilizar sus recursos e influencia política contra una reforma social cuando teme que esta perjudique sus intereses económicos, con independencia de otras motivaciones ideológicas."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=brewers%20anti%20suffrage%20prohibition%20cartoon&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=ley%20antitabaco%20Espa%C3%B1a%202011&title=Special:MediaSearch&type=image" },
      wiki: ["Prohibition in the United States", "Woman's Christian Temperance Union"],
      fuentes: [{ texto: "Wikipedia: Prohibition in the United States", url: "https://en.wikipedia.org/wiki/Prohibition_in_the_United_States" }]
    },
    {
      id: "southern-resentment", n: 17, titulo: "Southern Resentment", titulo_es: "El resentimiento del sur",
      era: "temprana", fecha: { anio: 1877, texto: "Fin de la Reconstrucción (1877)", aprox: true }, estado: "contexto",
      resena: [
        "Tras la Reconstrucción, las élites blancas del Sur vivieron las enmiendas de posguerra como una imposición federal. Cualquier nueva enmienda sobre el voto se interpretaba como una amenaza a la «autonomía» de los estados y al sistema de segregación que estaban levantando.",
        "Ese recelo hacia Washington explica por qué incluso algunos sureños favorables al voto femenino se negaron a apoyar una enmienda federal."
      ],
      ampliacion: ["Tras la Guerra de Secesión, el Gobierno federal impulsó la Reconstrucción del sur y el reconocimiento de derechos políticos para los antiguos esclavos. Sin embargo, a partir de 1877, las élites blancas sureñas recuperaron buena parte del control político e implantaron mecanismos de segregación y exclusión electoral. El sufragismo encontró dificultades adicionales porque ampliar el voto a las mujeres podía significar también ampliar el electorado negro. El resentimiento contra las reformas impulsadas desde el norte alimentó la resistencia a nuevas ampliaciones de derechos."],
      actualizacion: { titulo: "La reacción conservadora tras la presidencia de Barack Obama", periodo: "2009–2016",
        texto: ["La llegada del primer presidente negro de Estados Unidos tuvo un enorme significado simbólico. Durante su presidencia surgieron y se fortalecieron movimientos conservadores como el Tea Party. Aunque sus motivaciones eran diversas, también aparecieron discursos que cuestionaban la legitimidad y la propia nacionalidad estadounidense de Obama. El paralelismo reside en que los avances políticos de colectivos históricamente excluidos pueden generar movimientos de reacción entre sectores que perciben esos cambios como amenazas a su posición social."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Reconstruction%20southern%20United%20States&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Barack%20Obama%20Tea%20Party&title=Special:MediaSearch&type=image" },
      wiki: ["Reconstruction era", "Disenfranchisement after the Reconstruction era"],
      fuentes: [{ texto: "Wikipedia: Disenfranchisement after the Reconstruction era", url: "https://en.wikipedia.org/wiki/Disenfranchisement_after_the_Reconstruction_era" }]
    },
    {
      id: "old-dixie", n: 18, titulo: "Old Dixie", titulo_es: "El viejo Dixie",
      era: "temprana", fecha: { anio: 1880, texto: "Finales del siglo XIX", aprox: true }, estado: "contexto",
      resena: [
        "«Dixie» es el nombre popular del Sur. La nostalgia por el Sur anterior a la guerra —el mito de la «Causa Perdida»— idealizaba a la dama sureña como guardiana del hogar, alejada de la vida pública.",
        "Esa imagen chocaba de frente con la sufragista que reclamaba el voto, y fue uno de los pilares culturales del antisufragismo en la región."
      ],
      ampliacion: ["Dixie era una denominación popular del sur tradicional de Estados Unidos, asociado con las plantaciones, la esclavitud y la cultura de la Confederación. Tras la derrota en la Guerra de Secesión, una parte de la población blanca trató de preservar las jerarquías raciales y sociales anteriores a la guerra. La igualdad política de las mujeres y la población negra podía representar una amenaza para aquel orden."],
      actualizacion: { titulo: "La retirada de las estatuas confederadas", periodo: "2017–2020",
        texto: ["En Estados Unidos, la retirada de monumentos dedicados a dirigentes confederados provocó una intensa controversia. Mientras unos consideraban aquellas estatuas símbolos de la esclavitud y la supremacía blanca, otros las defendían como parte de su patrimonio histórico y cultural. El conflicto ilustra cómo la transformación de una sociedad no elimina automáticamente la identificación emocional de ciertos sectores con el orden social del pasado."] },
      buscarImagenes: { historicas: "https://commons.wikimedia.org/w/index.php?search=Old%20Dixie%20antebellum%20south&title=Special:MediaSearch&type=image", actuales: "https://commons.wikimedia.org/w/index.php?search=Robert%20E%20Lee%20statue%20removal%20Richmond&title=Special:MediaSearch&type=image" },
      wiki: ["Lost Cause of the Confederacy"],
      fuentes: [{ texto: "Wikipedia: Lost Cause of the Confederacy", url: "https://en.wikipedia.org/wiki/Lost_Cause_of_the_Confederacy" }]
    },

    /* ───────────────────────── ERA MEDIA ───────────────────────── */
    {
      id: "naows-forms", n: 19, titulo: "NAOWS Forms", titulo_es: "Fundación de la NAOWS",
      era: "media", fecha: { anio: 1911, texto: "1911" }, estado: "verificada",
      resena: [
        "La National Association Opposed to Woman Suffrage se fundó en Nueva York en 1911, presidida por Josephine Jewell Dodge, y agrupó a las asociaciones antisufragistas estatales.",
        "Dirigida sobre todo por mujeres de clase alta, publicó panfletos, envió oradoras y presionó en el Congreso. Defendía que la mayoría de las mujeres no quería votar y vinculaba el sufragio con el socialismo y la ruptura de la familia."
      ],
      ampliacion: ["La National Association Opposed to Woman Suffrage fue fundada en 1911 y se convirtió en una de las principales organizaciones nacionales contrarias al voto femenino. Estaba dirigida por mujeres, muchas de ellas pertenecientes a familias acomodadas, y desarrolló campañas de propaganda, publicaciones, conferencias y actividades de presión política. Sus integrantes defendían que la participación electoral podía perjudicar la estabilidad familiar y que las mujeres ya disponían de mecanismos suficientes para influir sobre la sociedad. La fundación de esta asociación convirtió la oposición al sufragio en un movimiento organizado capaz de competir directamente con las asociaciones sufragistas."],
      actualizacion: { titulo: "La organización STOP ERA", periodo: "1972–1982",
        texto: ["La activista conservadora Phyllis Schlafly organizó una campaña nacional para impedir la ratificación de la Enmienda de Igualdad de Derechos en Estados Unidos. Movilizó a miles de mujeres mediante asociaciones, reuniones, campañas publicitarias y contactos con representantes políticos. Su estrategia consistía en presentar la reforma feminista como una amenaza para los intereses de las propias mujeres. El paralelismo es prácticamente exacto: organizaciones femeninas que utilizan las herramientas de movilización política para combatir una ampliación de derechos defendida por otras mujeres. La serie <em>Mrs. America</em> (2020) permite conocer muy bien este enfrentamiento."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Fundaci%C3%B3n+de+la+NAOWS+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+organizaci%C3%B3n+STOP+ERA+%281972-1982%29" },
      wiki: ["National Association Opposed to Woman Suffrage"],
      fuentes: [{ texto: "Wikipedia: National Association Opposed to Woman Suffrage", url: "https://en.wikipedia.org/wiki/National_Association_Opposed_to_Woman_Suffrage" }]
    },
    {
      id: "woman-and-the-republic", n: 20, titulo: "Woman and the Republic", titulo_es: "Las mujeres y la república",
      era: "media", fecha: { anio: 1897, texto: "1897" }, estado: "verificada",
      resena: [
        "<em>Woman and the Republic</em>, de Helen Kendrick Johnson, fue uno de los libros antisufragistas más influyentes.",
        "Johnson repasaba el movimiento desde Seneca Falls y sostenía que las mujeres habían conseguido sus avances en educación, trabajo y derechos civiles sin necesidad del voto, y que el sufragio no era democrático ni beneficioso para ellas. El libro se reeditó y siguió citándose hasta los años 1910."
      ],
      ampliacion: ["Helen Kendrick Johnson publicó en 1897 el libro <em>Woman and the Republic</em>, una de las principales obras intelectuales contrarias al sufragio femenino. Defendía que la república estadounidense funcionaba gracias a la existencia de responsabilidades diferenciadas entre hombres y mujeres. Consideraba que la influencia femenina en la familia, la educación y la sociedad civil era compatible con la exclusión de las mujeres de la política electoral. Su obra proporcionó una justificación intelectual al antisufragismo, presentándolo como una defensa razonada de las instituciones y no simplemente como un rechazo instintivo a la igualdad."],
      actualizacion: { titulo: "Mona Charen y la crítica conservadora al feminismo", periodo: "2018",
        texto: ["La escritora conservadora estadounidense Mona Charen publicó en 2018 <em>Sex Matters</em>, una obra crítica con determinados planteamientos del feminismo contemporáneo. Defiende la importancia de las diferencias entre los sexos y considera que algunas transformaciones sociales promovidas en nombre de la emancipación han tenido consecuencias negativas para las relaciones familiares. Charen no cuestiona el derecho al voto femenino. El paralelismo está en el papel de las intelectuales conservadoras que elaboran argumentos teóricos contra determinadas reivindicaciones feministas, otorgando a esa oposición una dimensión cultural y académica."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Las+mujeres+y+la+rep%C3%BAblica+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Mona+Charen+y+la+cr%C3%ADtica+conservadora+al+feminismo+%282018%29" },
      wiki: ["Helen Kendrick Johnson"],
      fuentes: [{ texto: "Project Gutenberg: Woman and the Republic", url: "https://www.gutenberg.org/ebooks/7300" }]
    },
    {
      id: "the-ladies-battle", n: 21, titulo: "The Ladies' Battle", titulo_es: "La batalla de las damas",
      era: "media", fecha: { anio: 1911, texto: "1911" }, estado: "verificada",
      resena: [
        "La novelista Molly Elliot Seawell publicó en 1911 <em>The Ladies' Battle</em>, un ensayo contra el voto femenino que tuvo gran difusión.",
        "Seawell argumentaba que las mujeres no podían hacer cumplir las leyes que votasen, porque no servían en el ejército ni en la policía, y que el sufragio perjudicaría sus derechos legales y el matrimonio. Las sufragistas le respondieron en prensa y en folletos."
      ],
      ampliacion: ["La escritora Molly Elliot Seawell publicó en 1911 <em>The Ladies’ Battle</em>, una obra en la que combatía los argumentos del movimiento sufragista. Seawell consideraba que el sufragio femenino podía perjudicar a las propias mujeres y alterar negativamente las relaciones entre los sexos. La existencia de escritoras y periodistas contrarias al sufragio dificultaba la presentación del movimiento como una lucha de todas las mujeres contra la dominación masculina. Los antisufragistas podían argumentar que muchas mujeres no deseaban adquirir ese derecho y que las sufragistas no representaban al conjunto de la población femenina."],
      actualizacion: { titulo: "Catherine Deneuve y el manifiesto crítico con el MeToo", periodo: "2018",
        texto: ["En 2018, un centenar de mujeres francesas, entre ellas Catherine Deneuve, firmaron un manifiesto que cuestionaba determinados aspectos del movimiento MeToo. Defendían la libertad sexual y advertían contra lo que consideraban una deriva puritana de algunas reivindicaciones feministas. El manifiesto provocó una intensa controversia internacional. Aunque Deneuve no representa el mismo conservadurismo social que Seawell, el paralelismo reside en la aparición de mujeres conocidas que cuestionan públicamente las reivindicaciones de un movimiento feminista y cuya notoriedad amplifica considerablemente esa oposición."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+batalla+de+las+damas+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Catherine+Deneuve+y+el+manifiesto+cr%C3%ADtico+con+el+MeToo+%282018%29" },
      wiki: ["Molly Elliot Seawell"],
      fuentes: [{ texto: "Wikipedia: Molly Elliot Seawell", url: "https://en.wikipedia.org/wiki/Molly_Elliot_Seawell" }]
    },
    {
      id: "backlash-to-the-movement", n: 22, titulo: "Backlash to the Movement", titulo_es: "Reacción en contra del movimiento",
      era: "media", fecha: { anio: 1900, texto: "Hacia 1900–1920", aprox: true }, estado: "contexto",
      resena: [
        "Entre 1896 y 1910 ningún estado nuevo aprobó el voto femenino: es el periodo que los historiadores llaman «el estancamiento» (<em>the doldrums</em>).",
        "Los referendos fracasaban uno tras otro, las organizaciones antisufragistas crecían en Massachusetts y Nueva York, y la prensa daba el movimiento por agotado. Solo la victoria de Washington en 1910 rompió la racha."
      ],
      ampliacion: ["A medida que el movimiento sufragista adquiría fuerza, también aumentaba la resistencia de quienes consideraban amenazado el orden social tradicional. Las sufragistas fueron objeto de caricaturas, burlas, campañas de desprestigio y, en ocasiones, agresiones. La oposición se intensificaba precisamente porque el movimiento comenzaba a tener posibilidades reales de conseguir sus objetivos. Este fenómeno se conoce actualmente como backlash: una reacción social o política frente a los avances de un colectivo históricamente subordinado."],
      actualizacion: { titulo: "La reacción antifeminista contemporánea", periodo: "1991–actualidad",
        texto: ["En 1991, la periodista estadounidense Susan Faludi publicó <em>Reacción: la guerra no declarada contra la mujer moderna</em>, una investigación sobre la respuesta conservadora a los avances feministas de las décadas anteriores. Faludi analizó cómo determinados discursos mediáticos atribuían al feminismo problemas como la infelicidad femenina, las dificultades para encontrar pareja o la crisis familiar. En tiempos más recientes, el crecimiento de las movilizaciones del 8M y del MeToo ha coincidido con la expansión de discursos antifeministas en redes sociales y en determinados movimientos políticos. El paralelismo permite comprender que los avances sociales no siempre generan una aceptación progresiva y lineal. También pueden provocar reacciones organizadas que intenten frenarlos o revertirlos."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Reacci%C3%B3n+en+contra+del+movimiento+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+reacci%C3%B3n+antifeminista+contempor%C3%A1nea+%281991-actualidad%29" },
      wiki: ["Women's suffrage in the United States", "Anti-suffragism"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in the United States", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_the_United_States" }]
    },
    {
      id: "xenophobia", n: 23, titulo: "Xenophobia", titulo_es: "Xenofobia",
      era: "media", fecha: { anio: 1890, texto: "Décadas de 1890–1910", aprox: true }, estado: "contexto",
      resena: [
        "La llegada masiva de inmigrantes del sur y el este de Europa alimentó un nativismo que atravesó ambos bandos. Los antisufragistas advertían que el voto femenino duplicaría el «voto extranjero» e ignorante de las ciudades.",
        "Algunas sufragistas respondieron con la misma lógica y pidieron un «sufragio educado» que excluyera a inmigrantes analfabetos, un argumento que dividió al propio movimiento."
      ],
      ampliacion: ["A finales del siglo XIX y principios del XX, Estados Unidos recibió millones de inmigrantes procedentes de Europa y otras regiones del mundo. Parte de la población estadounidense consideraba que los recién llegados amenazaban su identidad cultural, religiosa y política. Estas actitudes xenófobas influyeron también en el debate sufragista. Algunos sectores temían que ampliar el electorado aumentara la influencia de colectivos considerados extranjeros o insuficientemente integrados. Incluso dentro del sufragismo aparecieron argumentos que defendían la superior preparación de las mujeres blancas estadounidenses frente a determinados hombres inmigrantes que ya podían votar tras adquirir la ciudadanía."],
      actualizacion: { titulo: "El derecho al voto de los inmigrantes en España", periodo: "2011–actualidad",
        texto: ["En España, los extranjeros residentes no tienen, con carácter general, derecho a votar en las elecciones generales, aunque lleven muchos años trabajando, pagando impuestos y participando en la sociedad. En las elecciones municipales pueden votar los ciudadanos de la Unión Europea y los nacionales de determinados países con acuerdos de reciprocidad. Diversas organizaciones sociales han defendido la ampliación de estos derechos políticos, mientras que otros sectores consideran que el sufragio debe permanecer estrechamente vinculado a la nacionalidad. El conflicto de fondo es determinar quién pertenece plenamente a una comunidad política y quién tiene derecho a participar en las decisiones que afectan a su vida."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Xenofobia+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=El+derecho+al+voto+de+los+inmigrantes+en+Espa%C3%B1a+%282011-actualidad%29" },
      wiki: ["Immigration Restriction League"],
      fuentes: [{ texto: "Wikipedia: Immigration Restriction League", url: "https://en.wikipedia.org/wiki/Immigration_Restriction_League" }]
    },
    {
      id: "o-save-us-senators-from-ourselves", n: 24, titulo: "\"O Save Us Senators, From Ourselves\"", titulo_es: "«¡Oh, senadores! Sálvennos de nosotras mismas»",
      era: "media", fecha: { anio: 1907, mes: 2, dia: 23, texto: "23 de febrero de 1907" }, estado: "verificada",
      resena: [
        "El título procede de una viñeta de W. A. Rogers publicada en <em>Harper's Weekly</em> en 1907, en la que un grupo de antisufragistas entrega una petición a los senadores de Nueva York Thomas Grady y John Raines.",
        "La caricatura se burla de la contradicción de unas mujeres que se organizaban y hacían política para pedir que no se les permitiera hacer política, y refleja el momento en que el antisufragismo empezó a organizarse formalmente."
      ],
      ampliacion: ["Las mujeres contrarias al sufragio acudían a los representantes políticos masculinos para solicitarles que impidieran la aprobación del voto femenino. Argumentaban que aquella reforma podía imponerles responsabilidades que no deseaban asumir y alterar su posición dentro de la familia y de la sociedad. La situación resultaba paradójica: utilizaban mecanismos de presión política para solicitar que se les negara el derecho a participar plenamente en política. Además, la aprobación del sufragio no obligaba necesariamente a ninguna mujer a ejercerlo. La oposición pretendía impedir también que pudieran votar aquellas mujeres que sí lo deseaban."],
      actualizacion: { titulo: "Las mujeres contrarias al derecho al aborto en España", periodo: "1985–actualidad",
        texto: ["Desde la primera despenalización parcial del aborto en 1985, distintas asociaciones provida, integradas también por numerosas mujeres, han solicitado a los legisladores que impidan o restrinjan la interrupción voluntaria del embarazo. Algunas de estas organizaciones presentan su oposición como una forma de proteger a las propias mujeres, mientras que los movimientos feministas defensores del aborto reivindican la autonomía individual para decidir. Existe una diferencia importante: quienes se oponen al aborto también fundamentan su postura en la protección de la vida prenatal. No obstante, el paralelismo permite plantear una cuestión común: hasta qué punto la oposición de una parte de un colectivo a ejercer determinado derecho debe justificar que se impida ejercerlo a las demás personas."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=O+Save+Us+Senators+From+Ourselves+Harper%27s+Weekly+1907", actuales: "https://www.google.com/search?tbm=isch&q=Las+mujeres+contrarias+al+derecho+al+aborto+en+Espa%C3%B1a+%281985-actualidad%29" },
      wiki: ["Harper's Weekly", "Anti-suffragism"],
      fuentes: [{ texto: "Senado de EE. UU.: «O Save Us, Senators, From Ourselves!» (Harper's Weekly, 1907)", url: "https://www.senate.gov/artandhistory/history/common/image/1907AntisuffragistHarpersWeeklyLOC.htm" }]
    },
    {
      id: "emma-goldman", n: 25, titulo: "Emma Goldman", titulo_es: "Emma Goldman",
      era: "media", fecha: { anio: 1910, texto: "1910" }, estado: "verificada",
      resena: [
        "La anarquista Emma Goldman criticó el sufragio desde la izquierda. En su ensayo «Woman Suffrage», incluido en <em>Anarchism and Other Essays</em> (1910), sostuvo que el voto no liberaría a las mujeres, porque la emancipación real debía ser económica, sexual y personal, no electoral.",
        "Su postura demuestra que la oposición al sufragio no venía solo del conservadurismo. Además, los antisufragistas aprovechaban la asociación entre feminismo y radicalismo para desacreditar al movimiento."
      ],
      ampliacion: ["Emma Goldman fue una pensadora anarquista, feminista y revolucionaria que defendió la libertad sexual, la emancipación femenina, el acceso a los anticonceptivos y los derechos de los trabajadores. Sin embargo, cuestionaba el sufragismo porque consideraba que el derecho al voto no resolvería las causas fundamentales de la opresión de las mujeres. En su ensayo <em>Woman Suffrage</em>, publicado en 1910, argumentaba que la participación en las instituciones existentes no garantizaría una verdadera emancipación. Una mujer podía adquirir el derecho al voto y continuar sometida económicamente, explotada laboralmente o subordinada dentro del matrimonio. Goldman no pretendía reservar el poder político a los hombres. Cuestionaba el propio sistema político y la confianza depositada en las instituciones parlamentarias."],
      actualizacion: { titulo: "Angela Davis y los límites del feminismo institucional", periodo: "1981–actualidad",
        texto: ["La activista estadounidense Angela Davis ha defendido que la emancipación femenina no puede reducirse al acceso de las mujeres a puestos de poder dentro de las instituciones existentes. En su libro <em>Mujeres, raza y clase</em>, publicado en 1981, analizó las relaciones entre la discriminación sexual, el racismo y la explotación económica. Desde una perspectiva anticapitalista, Davis cuestiona que el ascenso de algunas mujeres a posiciones privilegiadas implique necesariamente la emancipación del conjunto de las mujeres. A diferencia de Goldman, Davis no mantiene una oposición equivalente a la participación electoral. No obstante, ambas representan una tradición de izquierda radical que considera insuficiente la igualdad jurídica cuando permanecen intactas otras estructuras de dominación. Pertenecer al bando contrario al sufragismo dentro del juego no significa necesariamente ser antifeminista o conservador."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Emma+Goldman+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Angela+Davis+y+los+l%C3%ADmites+del+feminismo+institucional+%281981-actualidad%29" },
      wiki: ["Emma Goldman", "Anarchism and Other Essays"],
      fuentes: [{ texto: "Wikipedia: Emma Goldman", url: "https://en.wikipedia.org/wiki/Emma_Goldman" }]
    },
    {
      id: "the-great-1906-san-francisco-earthquake", n: 26, titulo: "The Great 1906 San Francisco Earthquake", titulo_es: "El gran terremoto de San Francisco de 1906",
      era: "media", fecha: { anio: 1906, mes: 4, dia: 18, texto: "18 de abril de 1906" }, estado: "contexto",
      resena: [
        "El terremoto y los incendios posteriores destruyeron buena parte de San Francisco y causaron miles de muertos. Durante los años siguientes, la reconstrucción absorbió la atención y los recursos de California, incluidos los de sus organizaciones cívicas.",
        "La campaña sufragista californiana, derrotada ya en el referéndum de 1896, quedó en segundo plano y no logró la victoria hasta 1911."
      ],
      ampliacion: ["El terremoto de San Francisco de abril de 1906 y los incendios posteriores provocaron una enorme destrucción en la ciudad. Las organizaciones sociales tuvieron que reorganizar sus actividades, mientras que la atención política y los recursos económicos se concentraron en la reconstrucción. El movimiento sufragista californiano vio alteradas sus prioridades y su capacidad de movilización. Las catástrofes naturales pueden interrumpir procesos de transformación social que necesitan continuidad, financiación y presencia pública. California acabaría reconociendo el sufragio femenino en 1911."],
      actualizacion: { titulo: "La pandemia de COVID-19 y el movimiento feminista", periodo: "2020–2021",
        texto: ["La pandemia interrumpió numerosas movilizaciones sociales y alteró profundamente las prioridades políticas. Las manifestaciones feministas del 8 de marzo de 2020 quedaron envueltas en una intensa polémica relacionada con la propagación del coronavirus. Durante los confinamientos aumentó la preocupación por la violencia doméstica, la sobrecarga de los cuidados y las consecuencias laborales de la crisis sobre las mujeres. El paralelismo reside en cómo una emergencia colectiva puede dificultar la movilización feminista y desplazar temporalmente sus reivindicaciones, incluso cuando la propia emergencia agrava algunas desigualdades."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+gran+terremoto+de+San+Francisco+de+1906+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+pandemia+de+COVID-19+y+el+movimiento+feminista+%282020-2021%29" },
      wiki: ["1906 San Francisco earthquake", "Women's suffrage in California"],
      fuentes: [{ texto: "Wikipedia: 1906 San Francisco earthquake", url: "https://en.wikipedia.org/wiki/1906_San_Francisco_earthquake" }]
    },
    {
      id: "a-threat-to-the-ideal-of-womanhood", n: 27, titulo: "A Threat to the Ideal of Womanhood", titulo_es: "Una amenaza al ideal de feminidad",
      era: "media", fecha: { anio: 1905, texto: "Hacia 1900–1915", aprox: true }, estado: "contexto",
      resena: [
        "Uno de los argumentos antisufragistas más repetidos era que votar «desexuaría» a las mujeres: las arrastraría al barro de la política, las haría competir con los hombres y les haría perder la delicadeza y la autoridad moral que les daba la vida doméstica.",
        "Postales, viñetas y panfletos mostraban a maridos abandonados con los bebés y a sufragistas masculinizadas. Muchas sufragistas respondieron con imágenes de madres respetables y patriotas."
      ],
      ampliacion: ["Los opositores al sufragio femenino defendían la existencia de dos esferas sociales diferenciadas: la pública, correspondiente a los hombres, y la privada, correspondiente a las mujeres. Consideraban que la participación femenina en política podía destruir las cualidades que atribuían tradicionalmente a las mujeres: la delicadeza, la sensibilidad, la maternidad y la dedicación a la familia. De esta manera, la mujer que reclamaba igualdad política podía ser presentada como una amenaza para su propia feminidad."],
      actualizacion: { titulo: "La Sección Femenina y el modelo de mujer franquista", periodo: "1960–1977",
        texto: ["Durante los últimos años del franquismo, la Sección Femenina continuó promoviendo un modelo de mujer centrado en la maternidad, el matrimonio y el servicio a la familia. Las mujeres que pretendían desarrollar una carrera profesional independiente o escapar de los papeles tradicionales cuestionaban ese modelo. La incorporación masiva de las mujeres al mercado laboral y las reformas de la Transición contribuyeron a desmontar aquella concepción institucional de la feminidad. El paralelismo reside en presentar la emancipación femenina como una pérdida de identidad, en lugar de entenderla como una ampliación de la libertad individual."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Una+amenaza+al+ideal+de+feminidad+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+Secci%C3%B3n+Femenina+y+el+modelo+de+mujer+franquista+%281960-1977%29" },
      wiki: ["Anti-suffragism"],
      fuentes: [{ texto: "National Park Service: Anti-Suffrage in Massachusetts", url: "https://www.nps.gov/articles/anti-suffrage-in-massachusetts.htm" }]
    },
    {
      id: "unwarranted-unnecessary-dangerous-interference", n: 28, titulo: "\"Unwarranted, Unnecessary & Dangerous Interference\"", titulo_es: "«Interferencia injustificada, innecesaria y peligrosa»",
      era: "media", fecha: { anio: 1910, texto: "Hacia 1910–1919", aprox: true }, estado: "contexto",
      resena: [
        "La cita del título no está identificada todavía: falta saber quién la pronunció y cuándo.",
        "La frase resume un argumento muy repetido entre los antisufragistas de principios del siglo XX: que el voto femenino era una injerencia en el orden natural de la familia, innecesaria porque las mujeres ya estaban «representadas» por sus maridos, y peligrosa para la estabilidad política. Un ejemplo del género es el artículo del expresidente Grover Cleveland «Would Woman Suffrage Be Unwise?» (1905)."
      ],
      ampliacion: ["Algunos estados estadounidenses rechazaban que el Gobierno federal impusiera el sufragio femenino mediante una reforma constitucional. Argumentaban que la regulación electoral correspondía a cada estado y que una enmienda federal constituiría una intromisión injustificada en sus competencias. En el sur, esta defensa de la autonomía estatal estaba frecuentemente relacionada con el deseo de preservar el sistema de segregación racial y controlar la composición del electorado. Una discusión aparentemente técnica sobre competencias territoriales podía ocultar un conflicto mucho más profundo sobre derechos civiles."],
      actualizacion: { titulo: "La derogación de Roe contra Wade", periodo: "2022",
        texto: ["En 2022, el Tribunal Supremo estadounidense anuló la doctrina establecida en 1973 por la sentencia Roe contra Wade, que protegía constitucionalmente el derecho al aborto. La nueva sentencia permitió que los estados recuperaran una amplia capacidad para prohibir o restringir la interrupción voluntaria del embarazo. Los defensores de la decisión argumentaron que correspondía a los representantes políticos decidir sobre esta cuestión, mientras que sus detractores denunciaron que un derecho fundamental pasaba a depender del lugar de residencia. El paralelismo es especialmente directo: ¿deben determinados derechos estar garantizados para toda la población o pueden quedar sujetos a las decisiones de cada territorio?"] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=%C2%ABInterferencia+injustificada%2C+innecesaria+y+peligrosa%C2%BB+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+derogaci%C3%B3n+de+Roe+contra+Wade+%282022%29" },
      wiki: ["Grover Cleveland"],
      fuentes: []
    },
    {
      id: "conservative-opposition", n: 29, titulo: "Conservative Opposition", titulo_es: "Oposición conservadora",
      era: "media", fecha: { anio: 1910, texto: "Hacia 1900–1915", aprox: true }, estado: "contexto",
      resena: [
        "Además de los antisufragistas declarados, el voto femenino chocaba con un amplio frente conservador: maquinarias de partido como Tammany Hall, que temían un electorado imprevisible, intereses empresariales preocupados por las leyes laborales y sectores religiosos tradicionalistas.",
        "Muchos de estos actores rara vez hablaban en público contra el sufragio, pero actuaban en las comisiones legislativas y en el reparto de votos."
      ],
      ampliacion: ["Los sectores conservadores estadounidenses relacionaban frecuentemente el sufragismo con otras corrientes que consideraban peligrosas, como el socialismo, el feminismo y la transformación de las relaciones familiares. Obras como <em>Socialism, Feminism and Suffragism: The Terrible Triplets</em>, de B. V. Hubbard, presentaban estos movimientos como partes de una amenaza común contra el orden social. Esta estrategia permitía asociar una reivindicación concreta, el derecho al voto femenino, con el temor a una transformación radical de toda la sociedad."],
      actualizacion: { titulo: "Las movilizaciones contra las reformas sociales de Zapatero", periodo: "2005–2010",
        texto: ["Durante los gobiernos de José Luis Rodríguez Zapatero se aprobaron reformas relacionadas con el matrimonio igualitario, la educación, la igualdad de género y el aborto. Distintas organizaciones conservadoras y religiosas organizaron manifestaciones contra algunas de estas medidas. En sus discursos, las reformas aparecían frecuentemente vinculadas a una transformación general del modelo familiar y de los valores tradicionales. El paralelismo reside en agrupar distintas reivindicaciones emancipadoras bajo una misma amenaza ideológica, movilizando así a sectores sociales que quizá no se opondrían con la misma intensidad a cada reforma por separado."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Oposici%C3%B3n+conservadora+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Las+movilizaciones+contra+las+reformas+sociales+de+Zapatero+%282005-2010%29" },
      wiki: ["Tammany Hall"],
      fuentes: [{ texto: "Wikipedia: Tammany Hall", url: "https://en.wikipedia.org/wiki/Tammany_Hall" }]
    },
    {
      id: "the-sswsc", n: 30, titulo: "The SSWSC", titulo_es: "La SSWSC",
      era: "media", fecha: { anio: 1913, texto: "1913" }, estado: "verificada",
      resena: [
        "La Southern States Woman Suffrage Conference, fundada en 1913 en Nueva Orleans por Kate Gordon, era formalmente sufragista, pero se oponía a una enmienda federal.",
        "Defendía que cada estado concediera el voto solo a las mujeres blancas, preservando el control sureño sobre quién votaba. Al final, Gordon hizo campaña contra la ratificación de la Decimonovena Enmienda, convertida de hecho en aliada de la Oposición."
      ],
      ampliacion: ["La Southern States Woman Suffrage Conference fue una organización sufragista sureña creada en 1913 y vinculada a activistas como Kate Gordon. Aunque defendía el voto femenino, se oponía a conseguirlo mediante una enmienda constitucional federal. Prefería que cada estado decidiera cómo y a quién conceder el sufragio. Esta estrategia permitía mantener los mecanismos de exclusión racial existentes en los estados del sur. Su existencia demuestra que no todas las organizaciones sufragistas defendían una concepción universal de la igualdad. Algunas aspiraban a ampliar los derechos de las mujeres blancas sin alterar las jerarquías raciales."],
      actualizacion: { titulo: "El feminismo y la discriminación racial: Kimberlé Crenshaw", periodo: "1989–actualidad",
        texto: ["La jurista estadounidense Kimberlé Crenshaw desarrolló el concepto de interseccionalidad para explicar cómo distintas formas de discriminación pueden actuar simultáneamente. Una mujer negra, por ejemplo, puede sufrir situaciones de discriminación que no experimentan de la misma manera ni los hombres negros ni las mujeres blancas. Este planteamiento adquirió especial notoriedad durante las movilizaciones feministas y antirracistas de las últimas décadas. La organización sufragista sureña constituye un ejemplo histórico de aquello que la perspectiva interseccional pretende evitar: conseguir avances para una parte de las mujeres mientras se mantienen las barreras que afectan a otras."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+SSWSC+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=El+feminismo+y+la+discriminaci%C3%B3n+racial%3A+Kimberl%C3%A9+Crenshaw+%281989-actualidad%29" },
      wiki: ["Kate M. Gordon"],
      fuentes: [{ texto: "Wikipedia: Kate M. Gordon", url: "https://en.wikipedia.org/wiki/Kate_M._Gordon" }]
    },
    {
      id: "western-saloons-push-suffrage-veto", n: 31, titulo: "Western Saloons Push Suffrage Veto", titulo_es: "Las tabernas del oeste impulsan el veto al sufragio",
      era: "media", fecha: { anio: 1903, texto: "1903", aprox: true }, estado: "contexto",
      resena: [
        "En los territorios y estados del Oeste, los dueños de cantinas y la industria del licor fueron enemigos constantes del voto femenino, porque lo asociaban con la prohibición.",
        "Un ejemplo claro es Arizona: en 1903 su legislatura territorial aprobó el sufragio femenino, pero el gobernador Alexander Brodie lo vetó, y el lobby del licor volvió a frenarlo en la convención constituyente de 1910. Arizona aprobaría el voto femenino por iniciativa popular en 1912."
      ],
      ampliacion: ["En los estados del oeste estadounidense, los propietarios de tabernas y los empresarios relacionados con el alcohol temían que el voto femenino favoreciera la aprobación de leyes prohibicionistas. En Arizona, la legislatura territorial aprobó el sufragio femenino en 1903, pero el gobernador Alexander Brodie lo vetó. Los intereses del alcohol siguieron frenándolo, también en la convención constituyente de 1910, hasta que los votantes lo aprobaron por iniciativa popular en 1912. Las organizaciones sufragistas coincidían frecuentemente con los movimientos que combatían el alcoholismo y sus consecuencias sobre las familias. La oposición empresarial al sufragio no procedía necesariamente de una convicción sobre la inferioridad femenina, sino del temor a perder un negocio rentable."],
      actualizacion: { titulo: "La regulación de las casas de apuestas en España", periodo: "2020–2021",
        texto: ["La expansión de las casas de apuestas y la publicidad del juego provocó una creciente preocupación por la ludopatía, especialmente entre los jóvenes y en los barrios trabajadores. El Ministerio de Consumo, dirigido por Alberto Garzón, impulsó restricciones publicitarias que encontraron oposición y recursos judiciales por parte del sector. En ambos casos, determinados intereses económicos intentaron influir sobre decisiones políticas que podían limitar una actividad comercial considerada perjudicial por distintos movimientos sociales."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Arizona+woman+suffrage+1903+saloon", actuales: "https://www.google.com/search?tbm=isch&q=La+regulaci%C3%B3n+de+las+casas+de+apuestas+en+Espa%C3%B1a+%282020-2021%29" },
      wiki: ["Women's suffrage in Arizona", "Western saloon"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in Arizona", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Arizona" },
        { texto: "National Park Service: Arizona and the 19th Amendment", url: "https://home.nps.gov/articles/arizona-and-the-19th-amendment.htm" }]
    },
    {
      id: "transcontinental-railroad", n: 32, titulo: "Transcontinental Railroad", titulo_es: "Ferrocarril transcontinental",
      era: "media", fecha: { anio: 1869, texto: "1869 y décadas posteriores", aprox: true }, estado: "contexto",
      resena: [
        "Las compañías ferroviarias nacidas del ferrocarril transcontinental, como la Southern Pacific en California, llegaron a dominar la política de varios estados del Oeste.",
        "Esas maquinarias se oponían a las reformas progresistas que acompañaban al sufragio femenino (regulación de tarifas, iniciativa popular, voto directo) y se alineaban a menudo con los intereses del licor. En California, el sufragio no ganó hasta 1911, cuando los reformistas derrotaron el poder del ferrocarril."
      ],
      ampliacion: ["La finalización del primer ferrocarril transcontinental estadounidense en 1869 transformó las comunicaciones entre el este y el oeste del país. El desarrollo ferroviario permitió viajar con mayor rapidez, distribuir publicaciones y organizar campañas políticas en territorios anteriormente alejados. Aunque las sufragistas se beneficiaron de estas posibilidades, sus adversarios también pudieron aprovecharlas para extender sus organizaciones, difundir propaganda y coordinar actividades. Los avances tecnológicos no favorecen necesariamente una ideología determinada: amplían la capacidad de actuación de quienes saben utilizarlos."],
      actualizacion: { titulo: "Internet, las redes sociales y la movilización política", periodo: "2004–actualidad",
        texto: ["Internet y las redes sociales han permitido que movimientos como el 15M, el MeToo o las movilizaciones feministas del 8M alcancen una dimensión que habría sido difícil conseguir mediante los canales tradicionales. Sin embargo, esas mismas herramientas han facilitado la difusión de mensajes antifeministas, campañas de desinformación y movimientos contrarios a determinadas ampliaciones de derechos. El ferrocarril en el siglo XIX y las redes sociales en el XXI representan transformaciones tecnológicas que reducen las distancias y multiplican la capacidad de organización de movimientos políticos enfrentados."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Ferrocarril+transcontinental+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Internet%2C+las+redes+sociales+y+la+movilizaci%C3%B3n+pol%C3%ADtica+%282004-actualidad%29" },
      wiki: ["First transcontinental railroad", "Southern Pacific Transportation Company"],
      fuentes: [{ texto: "Wikipedia: First transcontinental railroad", url: "https://en.wikipedia.org/wiki/First_transcontinental_railroad" }]
    },
    {
      id: "white-supremacy-and-the-suffrage-movement", n: 33, titulo: "White Supremacy and the Suffrage Movement", titulo_es: "El supremacismo blanco y el sufragismo",
      era: "media", fecha: { anio: 1903, texto: "Hacia 1890–1920", aprox: true }, estado: "contexto",
      resena: [
        "En el Sur, el argumento antisufragista de más peso era racial: una enmienda federal daría el voto a las mujeres afroamericanas y abriría la puerta a la intervención de Washington contra las leyes que privaban del voto a los hombres negros.",
        "Parte del movimiento sufragista respondió con estrategias racistas: algunas oradoras defendieron que el voto de las mujeres blancas reforzaría la supremacía blanca, y las organizaciones nacionales marginaron a las sufragistas negras para no perder apoyos en el Sur."
      ],
      ampliacion: ["Los defensores de la supremacía blanca en el sur estadounidense temían que el sufragio femenino aumentara el número de ciudadanos negros con derecho a participar en las elecciones. Al mismo tiempo, algunas sufragistas blancas intentaron convencer a las autoridades sureñas de que conceder el voto a las mujeres blancas podía reforzar el predominio electoral de su grupo racial. La igualdad entre hombres y mujeres podía defenderse, por tanto, mediante argumentos profundamente racistas. La aprobación de la XIX Enmienda en 1920 no eliminó los mecanismos discriminatorios que impedían votar a numerosos ciudadanos negros, incluidas las mujeres."],
      actualizacion: { titulo: "La Ley de Derecho al Voto estadounidense", periodo: "1965",
        texto: ["Aunque la Constitución estadounidense reconocía desde hacía décadas derechos electorales a la población negra, en numerosos estados sureños seguían existiendo obstáculos como pruebas de alfabetización, intimidaciones y procedimientos administrativos discriminatorios. Las movilizaciones del movimiento por los derechos civiles culminaron en la aprobación de la Voting Rights Act de 1965. Esta legislación permitió combatir de manera mucho más efectiva la discriminación electoral racial. La película <em>Selma</em> (2014) recrea parte de aquella lucha. El paralelismo es también una continuación histórica directa: las mujeres negras necesitaron combatir simultáneamente la discriminación por sexo y por raza para ejercer efectivamente sus derechos políticos."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+supremacismo+blanco+y+el+sufragismo+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+Ley+de+Derecho+al+Voto+estadounidense+%281965%29" },
      wiki: ["Disenfranchisement after the Reconstruction era", "Women's suffrage in the United States"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in the United States", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_the_United_States" }]
    },
    {
      id: "senator-john-weeks", n: 34, titulo: "Senator John Weeks", titulo_es: "Senador John Weeks",
      era: "media", fecha: { anio: 1918, mes: 11, texto: "1918" }, estado: "verificada",
      resena: [
        "John W. Weeks, senador republicano por Massachusetts, votó contra la enmienda sufragista. En 1918, cuando el Senado se quedó a muy pocos votos de aprobarla, las sufragistas lo convirtieron en objetivo de campaña.",
        "Weeks perdió su escaño en las elecciones de noviembre de 1918 frente al demócrata David I. Walsh, partidario del sufragio, y su derrota se leyó como un aviso para los senadores contrarios."
      ],
      ampliacion: ["John Wingate Weeks fue un político republicano conservador de Massachusetts que ocupó un escaño en el Senado entre 1913 y 1919. Su oposición al sufragio femenino muestra que la resistencia a la igualdad política de las mujeres no era exclusiva de los estados sureños ni del Partido Demócrata. En el norte también existían políticos conservadores que utilizaban su posición institucional para frenar la reforma constitucional. Los sufragistas debían conseguir no solamente el respaldo popular, sino también superar la resistencia de los representantes que controlaban el procedimiento legislativo."],
      actualizacion: { titulo: "Mitch McConnell y la composición del Tribunal Supremo", periodo: "2016–2020",
        texto: ["El senador republicano Mitch McConnell desempeñó un papel decisivo en el bloqueo de la candidatura de Merrick Garland al Tribunal Supremo en 2016 y en la posterior confirmación de magistrados conservadores durante la presidencia de Donald Trump. La nueva composición del tribunal permitió posteriormente la derogación de la protección constitucional del aborto en 2022. Ambos personajes representan el poder de los políticos conservadores que, mediante su posición dentro de las instituciones, pueden condicionar durante décadas el desarrollo de los derechos civiles."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Senador+John+Weeks+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Mitch+McConnell+y+la+composici%C3%B3n+del+Tribunal+Supremo+%282016-2020%29" },
      wiki: ["John W. Weeks"],
      fuentes: [{ texto: "Wikipedia: John W. Weeks", url: "https://en.wikipedia.org/wiki/John_W._Weeks" }]
    },
    {
      id: "senator-cotton-ed-smith", n: 35, titulo: "Senator \"Cotton Ed\" Smith", titulo_es: "Senador Ellison D. Smith",
      era: "media", fecha: { anio: 1919, mes: 6, texto: "1909–1919" }, estado: "verificada",
      resena: [
        "Ellison D. Smith, apodado «Cotton Ed» por su defensa de los cultivadores de algodón, fue senador demócrata por Carolina del Sur desde 1909 hasta 1944.",
        "Se opuso con firmeza a la enmienda sufragista, a la que presentaba como una amenaza a los derechos de los estados y a la supremacía blanca en el Sur, y votó en contra cuando el Senado la aprobó en junio de 1919."
      ],
      ampliacion: ["Ellison D. Smith, conocido como Cotton Ed, fue un senador demócrata de Carolina del Sur y un declarado defensor de la supremacía blanca. Se opuso a la XIX Enmienda porque consideraba que la intervención federal en materia electoral podía amenazar los mecanismos que permitían mantener el dominio político de la población blanca en el sur. La oposición al voto femenino estaba, en su caso, estrechamente relacionada con la defensa de la segregación racial. El temor no era únicamente que votaran las mujeres, sino que la ampliación constitucional de derechos debilitara el sistema de exclusión de la población negra."],
      actualizacion: { titulo: "George Wallace y la segregación racial", periodo: "1963–1968",
        texto: ["George Wallace, gobernador demócrata de Alabama, se convirtió en uno de los principales representantes de la resistencia sureña a la integración racial. En 1963 intentó impedir simbólicamente la entrada de estudiantes negros en la Universidad de Alabama, enfrentándose a las autoridades federales. Posteriormente concurrió a las elecciones presidenciales de 1968 con un discurso basado en la defensa del orden y la resistencia a determinadas políticas federales. Wallace y Smith representan una misma tradición política sureña: la defensa de la autonomía estatal como instrumento para preservar un sistema de desigualdad racial. La historia de aquella resistencia aparece reflejada en películas como <em>Selma</em> (2014)."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Senador+Ellison+D.+Smith+anti+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=George+Wallace+y+la+segregaci%C3%B3n+racial+%281963-1968%29" },
      wiki: ["Ellison D. Smith"],
      fuentes: [{ texto: "Wikipedia: Ellison D. Smith", url: "https://en.wikipedia.org/wiki/Ellison_D._Smith" }]
    },

    /* ───────────────────────── ERA TARDÍA ───────────────────────── */
    {
      id: "war-in-europe", n: 36, titulo: "War in Europe", titulo_es: "La guerra en Europa",
      era: "tardia", fecha: { anio: 1914, mes: 7, texto: "1914–1918" }, estado: "verificada",
      resena: [
        "La Primera Guerra Mundial desvió la atención pública, y tras la entrada de Estados Unidos en abril de 1917 los antisufragistas acusaron de antipatriotas a quienes seguían presionando por el voto.",
        "Las «Centinelas Silenciosas» del National Woman's Party, que se manifestaban ante la Casa Blanca con pancartas contra el presidente Wilson, fueron agredidas y encarceladas. A la vez, el esfuerzo de guerra de las mujeres dio al movimiento su mejor argumento, y en 1918 Wilson acabó presentando el sufragio como «medida de guerra»."
      ],
      ampliacion: ["El estallido de la Primera Guerra Mundial alteró las prioridades políticas de Estados Unidos, especialmente después de su entrada en el conflicto en 1917. Una parte del movimiento sufragista colaboró con el esfuerzo bélico, mientras que otras activistas mantuvieron sus movilizaciones y fueron acusadas de falta de patriotismo. La guerra produjo un efecto contradictorio: dificultó determinadas campañas sufragistas, pero también demostró que las mujeres podían asumir responsabilidades laborales y sociales tradicionalmente reservadas a los hombres. El presidente Woodrow Wilson acabaría utilizando la contribución femenina durante la guerra como uno de los argumentos a favor del sufragio."],
      actualizacion: { titulo: "Las mujeres de Afganistán y la retirada occidental", periodo: "2021",
        texto: ["Durante las dos décadas de presencia occidental en Afganistán, numerosas mujeres consiguieron acceder a la educación, al empleo y a determinados espacios de participación política. La retirada de las tropas internacionales y el regreso de los talibanes al poder en 2021 provocaron un enorme retroceso de estos derechos. Aunque los conflictos son muy diferentes, ambos casos permiten observar cómo las prioridades militares y geopolíticas pueden condicionar las posibilidades de emancipación de las mujeres."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+guerra+en+Europa+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Las+mujeres+de+Afganist%C3%A1n+y+la+retirada+occidental+%282021%29" },
      wiki: ["World War I", "Silent Sentinels"],
      fuentes: [{ texto: "Wikipedia: Silent Sentinels", url: "https://en.wikipedia.org/wiki/Silent_Sentinels" }]
    },
    {
      id: "1918-pandemic", n: 37, titulo: "1918 Pandemic", titulo_es: "La pandemia de gripe de 1918",
      era: "tardia", fecha: { anio: 1918, mes: 10, texto: "Otoño de 1918" }, estado: "verificada",
      resena: [
        "La gripe de 1918 obligó a prohibir reuniones públicas en muchas ciudades justo en plena campaña electoral de otoño, y frenó los mítines, desfiles y actos sufragistas.",
        "Las sufragistas tuvieron que recurrir a la prensa, a las cartas y a la presión directa sobre los candidatos, en las elecciones que decidirían la composición del Congreso que aprobaría la enmienda."
      ],
      ampliacion: ["La pandemia de gripe de 1918 afectó gravemente a Estados Unidos y al resto del mundo. Las autoridades limitaron las reuniones públicas en numerosas ciudades, lo que dificultó las conferencias, manifestaciones y campañas políticas del movimiento sufragista. Las organizaciones tuvieron que adaptar sus métodos de movilización y recurrir a otras formas de comunicación. La pandemia coincidió, además, con la etapa decisiva de la lucha por la aprobación de la XIX Enmienda."],
      actualizacion: { titulo: "La pandemia de COVID-19 y las manifestaciones del 8M", periodo: "2020–2021",
        texto: ["En España, la crisis sanitaria provocó una profunda controversia sobre la celebración de manifestaciones y otros actos multitudinarios. En 2021, se prohibieron las manifestaciones del 8M en Madrid por motivos sanitarios, decisión que fue avalada judicialmente. Los movimientos feministas tuvieron que buscar formas alternativas de reivindicación pública. El paralelismo es prácticamente exacto: una emergencia sanitaria limita las herramientas de movilización social precisamente cuando las organizaciones necesitan mantener su capacidad de presión política."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+pandemia+de+gripe+de+1918+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+pandemia+de+COVID-19+y+las+manifestaciones+del+8M+%282020-2021%29" },
      wiki: ["Spanish flu"],
      fuentes: [{ texto: "Wikipedia: Spanish flu", url: "https://en.wikipedia.org/wiki/Spanish_flu" }]
    },
    {
      id: "the-business-of-being-a-woman", n: 38, titulo: "The Business of Being a Woman", titulo_es: "La obligación de ser una mujer",
      era: "tardia", fecha: { anio: 1912, texto: "1912" }, estado: "verificada",
      resena: [
        "Ida Tarbell, la periodista que denunció el monopolio de la Standard Oil, publicó en 1912 <em>The Business of Being a Woman</em>, un libro que defendía que la tarea principal de la mujer era el hogar y la familia.",
        "Que una de las mujeres más exitosas de su tiempo se mostrara escéptica ante el sufragio resultaba muy útil para la causa antisufragista."
      ],
      ampliacion: ["Ida Tarbell fue una de las periodistas de investigación más importantes de Estados Unidos. Sus investigaciones sobre la compañía Standard Oil contribuyeron a denunciar el poder de los monopolios empresariales. Sin embargo, en su libro <em>The Business of Being a Woman</em>, publicado en 1912, defendió la importancia de las funciones tradicionalmente desempeñadas por las mujeres. Consideraba que la maternidad y la organización del hogar constituían actividades socialmente fundamentales y no compartía las prioridades del movimiento sufragista. Su figura resulta paradójica: una mujer profesionalmente independiente, pionera del periodismo y crítica con el poder económico, mantenía posiciones tradicionales respecto a determinados aspectos de la emancipación femenina."],
      actualizacion: { titulo: "Camille Paglia y su crítica al feminismo contemporáneo", periodo: "1990–actualidad",
        texto: ["Camille Paglia es una intelectual estadounidense que defiende la libertad sexual, la independencia femenina y numerosas posiciones alejadas del conservadurismo convencional. Sin embargo, ha criticado determinadas corrientes feministas, especialmente por su interpretación de las relaciones entre los sexos y de las diferencias biológicas. Ambas representan figuras intelectualmente independientes que cuestionan aspectos de los movimientos feministas sin encajar plenamente en el conservadurismo tradicional. El paralelismo no está en que defiendan exactamente las mismas ideas, sino en su difícil clasificación ideológica."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+obligaci%C3%B3n+de+ser+una+mujer+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Camille+Paglia+y+su+cr%C3%ADtica+al+feminismo+contempor%C3%A1neo+%281990-actualidad%29" },
      wiki: ["Ida Tarbell"],
      fuentes: [{ texto: "Wikipedia: Ida Tarbell", url: "https://en.wikipedia.org/wiki/Ida_Tarbell" }]
    },
    {
      id: "the-eden-sphinx", n: 39, titulo: "The Eden Sphinx", titulo_es: "La esfinge del Edén",
      era: "tardia", fecha: { anio: 1916, texto: "1916" }, estado: "verificada",
      resena: [
        "<em>The Eden Sphinx</em> («La esfinge del Edén»), publicado en 1916 por la escritora Annie Riley Hale, sostenía que la falta de poder político de las mujeres se debía a que no sabían influir adecuadamente en los hombres como madres, y que en Estados Unidos ya disfrutaban de todos los derechos legales y económicos que necesitaban.",
        "Hale compareció en 1913 ante el comité de la Cámara de Representantes sobre el sufragio femenino para argumentar en contra del voto de las mujeres, y siguió escribiendo contra él mientras se debatía la enmienda."
      ],
      ampliacion: ["Annie Riley Hale fue una escritora estadounidense contraria al sufragio femenino, autora de <em>The Eden Sphinx</em>, publicado en 1916. Sus argumentos cuestionaban que la independencia política constituyera la verdadera emancipación de las mujeres. Defendía la importancia de las relaciones familiares y de la influencia femenina dentro del hogar, considerando que determinadas reformas podían deteriorar el equilibrio entre hombres y mujeres. Este planteamiento convertía la igualdad política en una posible amenaza contra la felicidad femenina."],
      actualizacion: { titulo: "Helen Andelin y Fascinating Womanhood", periodo: "1963",
        texto: ["Helen Andelin publicó en 1963 <em>Fascinating Womanhood</em>, una obra de enorme difusión en Estados Unidos que defendía un modelo tradicional de matrimonio. Enseñaba que las mujeres podían conseguir una vida matrimonial satisfactoria mediante la aceptación de determinados papeles diferenciados respecto a los hombres. El éxito de sus libros coincidió con el crecimiento de la segunda ola feminista. Ambas escritoras defendían una concepción de la realización femenina basada fundamentalmente en las relaciones familiares tradicionales. En tiempos más recientes, algunas de estas ideas han reaparecido en el fenómeno de las tradwives, mujeres que reivindican en redes sociales un modelo doméstico tradicional. Elegir libremente ese modelo no implica necesariamente rechazar los derechos de quienes eligen otro."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Annie+Riley+Hale+The+Eden+Sphinx+1916", actuales: "https://www.google.com/search?tbm=isch&q=Helen+Andelin+y+Fascinating+Womanhood+%281963%29" },
      wiki: ["Annie Riley Hale"],
      fuentes: [{ texto: "Wikipedia: Annie Riley Hale", url: "https://en.wikipedia.org/wiki/Annie_Riley_Hale" }]
    },
    {
      id: "big-liquors-big-money", n: 40, titulo: "Big Liquor's Big Money", titulo_es: "La fortuna de las grandes destilerías",
      era: "tardia", fecha: { anio: 1918, texto: "1918–1920", aprox: true }, estado: "contexto",
      resena: [
        "La industria del alcohol fue uno de los financiadores más constantes de la oposición al sufragio, convencida de que las votantes impulsarían la prohibición.",
        "En la fase final de la ratificación, las sufragistas denunciaron el dinero del licor detrás de los legisladores contrarios, también en la batalla de Tennessee de agosto de 1920. La Decimoctava Enmienda (prohibición, ratificada en 1919) llegó antes que la Decimonovena, lo que restó fuerza a este frente."
      ],
      ampliacion: ["Las grandes destilerías estadounidenses tenían importantes intereses económicos en impedir la aprobación del sufragio femenino. Muchas organizaciones sufragistas estaban vinculadas al movimiento por la templanza, que denunciaba las consecuencias del alcoholismo sobre la economía familiar y la violencia contra las mujeres. Los empresarios del alcohol temían que la incorporación de millones de mujeres al electorado facilitara la prohibición de sus productos. Por ello, algunos financiaron campañas y organizaciones contrarias al sufragio. Sus temores se materializaron parcialmente en 1920, cuando entró en vigor la Ley Seca, aunque esta fue aprobada antes de la ratificación de la XIX Enmienda."],
      actualizacion: { titulo: "La presión de las multinacionales tabaqueras sobre la Unión Europea", periodo: "2012–2014",
        texto: ["Durante la elaboración de la directiva europea sobre productos del tabaco, las grandes multinacionales del sector desarrollaron intensas actividades de presión política para intentar limitar el alcance de las nuevas restricciones. Las autoridades europeas pretendían reducir el consumo de tabaco, especialmente entre los jóvenes. El paralelismo muestra cómo las grandes fortunas empresariales pueden intervenir en debates políticos y sociales cuando consideran que una reforma amenaza sus beneficios económicos."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+fortuna+de+las+grandes+destiler%C3%ADas+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+presi%C3%B3n+de+las+multinacionales+tabaqueras+sobre+la+Uni%C3%B3n+Europea+%282012-2014%29" },
      wiki: ["Prohibition in the United States", "Eighteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Eighteenth Amendment", url: "https://en.wikipedia.org/wiki/Eighteenth_Amendment_to_the_United_States_Constitution" }]
    },
    {
      id: "red-scare", n: 41, titulo: "Red Scare", titulo_es: "La amenaza roja",
      era: "tardia", fecha: { anio: 1919, texto: "1919–1920" }, estado: "verificada",
      resena: [
        "Tras la Revolución rusa, Estados Unidos vivió el primer «Temor Rojo»: huelgas, atentados anarquistas y redadas contra radicales.",
        "Los antisufragistas aprovecharon el clima para presentar el voto femenino como una puerta al bolchevismo y al feminismo socialista, una acusación que repetía constantemente su periódico <em>The Woman Patriot</em>."
      ],
      ampliacion: ["La Revolución rusa de 1917 provocó un intenso temor al comunismo y al radicalismo político en Estados Unidos. Entre 1919 y 1920 se produjo la llamada Primera Amenaza Roja, durante la cual las autoridades persiguieron a organizaciones anarquistas, comunistas y sindicalistas. Algunos antisufragistas intentaron vincular el feminismo con el socialismo y el bolchevismo, presentando la emancipación femenina como parte de una amenaza revolucionaria. De este modo, una reivindicación democrática podía ser desacreditada asociándola con una ideología que despertaba miedo entre amplios sectores de la población."],
      actualizacion: { titulo: "La campaña anticomunista contra Salvador Allende y la izquierda chilena", periodo: "1970–1973",
        texto: ["Durante el Gobierno de Salvador Allende, sectores conservadores chilenos y estadounidenses presentaron las políticas de transformación económica y social como una amenaza comunista. La polarización política y el miedo al comunismo contribuyeron a crear un clima de enfrentamiento que desembocó en el golpe de Estado de 1973. Sin equiparar acontecimientos de una gravedad muy distinta, el elemento común es la utilización del miedo ideológico para desacreditar reformas políticas y movilizar a la población contra ellas."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+amenaza+roja+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+campa%C3%B1a+anticomunista+contra+Salvador+Allende+y+la+izquierda+chilena+%281970-1973%29" },
      wiki: ["First Red Scare"],
      fuentes: [{ texto: "Wikipedia: First Red Scare", url: "https://en.wikipedia.org/wiki/First_Red_Scare" }]
    },
    {
      id: "southern-womens-rejection-league", n: 42, titulo: "Southern Women's Rejection League", titulo_es: "Liga de Mujeres del Sur para el Rechazo de la Enmienda",
      era: "tardia", fecha: { anio: 1920, texto: "1920" }, estado: "contexto",
      resena: [
        "La Southern Women's League for the Rejection of the Susan B. Anthony Amendment agrupó en 1920 a antisufragistas sureñas decididas a impedir la ratificación en sus estados.",
        "Movilizó a mujeres contra la enmienda en el Sur y tuvo un papel destacado en Tennessee en el verano de 1920. Sus argumentos combinaban los derechos de los estados, la defensa de la supremacía blanca y la idea de la feminidad sureña tradicional."
      ],
      ampliacion: ["Cuando la XIX Enmienda fue aprobada por el Congreso en 1919, las organizaciones antisufragistas concentraron sus esfuerzos en impedir que fuera ratificada por los estados. En el sur estadounidense, numerosas mujeres conservadoras se organizaron para convencer a los legisladores de que rechazaran la reforma. Defendían las estructuras familiares tradicionales, la autonomía de los estados y, en muchos casos, el mantenimiento de las jerarquías raciales. La movilización femenina antisufragista demuestra que la pertenencia a un colectivo discriminado no determina necesariamente las posiciones políticas de sus integrantes."],
      actualizacion: { titulo: "Concerned Women for America", periodo: "1979–actualidad",
        texto: ["Esta organización conservadora estadounidense fue fundada en 1979 por Beverly LaHaye. Se creó como respuesta al crecimiento del feminismo y ha desarrollado campañas contra el aborto, el matrimonio homosexual y distintas reformas relacionadas con la igualdad de género. Sus integrantes reivindican su condición de mujeres para defender una determinada concepción cristiana y tradicional de la familia. El paralelismo es muy sólido: organizaciones femeninas conservadoras que disputan a los movimientos feministas la representación política de las mujeres."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Liga+de+Mujeres+del+Sur+para+el+Rechazo+de+la+Enmienda+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Concerned+Women+for+America+%281979-actualidad%29" },
      wiki: ["Hermitage Hotel", "Anti-suffragism"],
      fuentes: [{ texto: "National Park Service: The final desperate battle for suffrage in Tennessee", url: "https://www.nps.gov/articles/000/the-final-desperate-battle-for-suffrage-in-tennesse.htm" }]
    },
    {
      id: "united-daughters-of-the-confederacy", n: 43, titulo: "United Daughters of the Confederacy", titulo_es: "Hijas Unidas de la Confederación",
      era: "tardia", fecha: { anio: 1919, texto: "1919–1920", aprox: true }, estado: "contexto",
      resena: [
        "Fundada en 1894, la organización United Daughters of the Confederacy cultivaba la memoria de la «Causa Perdida» levantando monumentos y supervisando libros de texto.",
        "Aunque como organización no tomó una postura oficial única, muchas de sus dirigentes y socias, como Mildred Lewis Rutherford, militaron contra la enmienda federal, que presentaban como una nueva agresión del Norte contra el Sur."
      ],
      ampliacion: ["Las United Daughters of the Confederacy fueron fundadas en 1894 para preservar la memoria de la Confederación derrotada durante la Guerra de Secesión. La organización impulsó la construcción de monumentos, la difusión de publicaciones y una interpretación de la guerra conocida como la Causa Perdida, que idealizaba el sur tradicional y minimizaba la importancia de la esclavitud. Aunque sus integrantes no mantuvieron una posición uniforme respecto al sufragio femenino, su defensa de las jerarquías tradicionales y raciales favorecía el mantenimiento del orden social sureño. La organización demuestra la importancia que tiene la interpretación del pasado en los conflictos políticos del presente."],
      actualizacion: { titulo: "La Fundación Nacional Francisco Franco y la memoria histórica española", periodo: "2007–actualidad",
        texto: ["La Fundación Nacional Francisco Franco ha defendido una interpretación favorable de la figura del dictador y de aspectos de su régimen. Las leyes de Memoria Histórica de 2007 y de Memoria Democrática de 2022, junto con la exhumación de Franco en 2019, provocaron importantes enfrentamientos políticos y culturales sobre el significado del pasado. En ambos países existen organizaciones dedicadas a preservar una visión favorable de un orden político desaparecido. El paralelismo no implica que la Confederación estadounidense y el franquismo fueran sistemas idénticos. Lo que comparten es la disputa por la memoria colectiva y su utilización para legitimar determinadas concepciones políticas y sociales en el presente."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Hijas+Unidas+de+la+Confederaci%C3%B3n+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=La+Fundaci%C3%B3n+Nacional+Francisco+Franco+y+la+memoria+hist%C3%B3rica+espa%C3%B1ola+%282007-actualidad%29" },
      wiki: ["United Daughters of the Confederacy"],
      fuentes: [{ texto: "Wikipedia: United Daughters of the Confederacy", url: "https://en.wikipedia.org/wiki/United_Daughters_of_the_Confederacy" }]
    },
    {
      id: "cheers-to-no-on-suffrage", n: 44, titulo: "Cheers to \"No on Suffrage\"", titulo_es: "Un brindis por el no al sufragio",
      era: "tardia", fecha: { anio: 1915, mes: 11, texto: "1915", aprox: true }, estado: "contexto",
      resena: [
        "En noviembre de 1915 los votantes de Nueva York, Massachusetts, Pensilvania y Nueva Jersey rechazaron el sufragio femenino en referéndum. En Massachusetts, los antisufragistas lo celebraron como un triunfo aplastante.",
        "Fue el momento de mayor euforia de la Oposición, aunque duró poco: Nueva York aprobó el voto femenino solo dos años después, en 1917. El brindis del título encaja también con la alianza entre antisufragismo e industria del alcohol."
      ],
      ampliacion: ["La oposición al sufragio femenino encontró apoyo entre algunos propietarios y clientes de establecimientos donde se vendía alcohol. Los bares constituían espacios de socialización predominantemente masculinos, donde se discutía de política y se establecían relaciones personales y comerciales. Para algunos hombres, el sufragio femenino y el movimiento prohibicionista amenazaban simultáneamente sus costumbres y su autonomía personal. La resistencia no procedía únicamente de las grandes empresas, sino también de ciudadanos que temían perder determinadas formas de vida."],
      actualizacion: { titulo: "Las sociedades gastronómicas vascas y las mujeres", periodo: "2010",
        texto: ["Las sociedades gastronómicas, o txokos, nacieron en San Sebastián en el siglo XIX como lugares de reunión masculina en torno a la cocina, la mesa y el vino. Durante generaciones, muchas prohibieron la entrada a las mujeres o solo las dejaban pasar algunos días y sin acceso a la cocina. Un informe de la Defensoría para la Igualdad de Mujeres y Hombres del País Vasco, publicado en 2010, constató que 190 de las 324 sociedades consultadas (el 58,6 %) seguían sin admitirlas como socias de pleno derecho, aunque la mayoría de las fundadas desde 1998 sí lo hacían. Como en los bares estadounidenses de principios del siglo XX, la resistencia no venía de grandes empresas, sino de hombres corrientes que vivían la igualdad como una amenaza para un espacio de sociabilidad y una costumbre que consideraban suyos."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Un+brindis+por+el+no+al+sufragio+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=sociedad+gastron%C3%B3mica+txoko+San+Sebasti%C3%A1n" },
      wiki: ["Anti-suffragism"],
      fuentes: [{ texto: "Project Gutenberg: Anti-Suffrage Essays (1916)", url: "https://www.gutenberg.org/ebooks/35689" }]
    },
    {
      id: "the-unnecessary-privilege", n: 45, titulo: "The Unnecessary Privilege", titulo_es: "El privilegio innecesario",
      era: "tardia", fecha: { anio: 1915, texto: "Hacia 1915", aprox: true }, estado: "contexto",
      resena: [
        "Los antisufragistas insistían en que el voto no era un derecho natural sino una carga o un privilegio que las mujeres ni necesitaban ni querían: ya estaban protegidas por las leyes y representadas por sus familias.",
        "Sus panfletos mezclaban consejos domésticos con la idea de que votar no mejoraría la vida cotidiana de las mujeres, sino que la empeoraría. La NAOWS repartió este tipo de material por todo el país."
      ],
      ampliacion: ["Josephine Jewell Dodge fue una importante dirigente antisufragista y la primera presidenta de la Asociación Nacional de Oposición al Sufragio Femenino, fundada en 1911. Consideraba que las mujeres ya disponían de suficientes mecanismos de influencia social y que el voto no les proporcionaría beneficios sustanciales. También defendía que su incorporación a la política podía perjudicar determinados privilegios y protecciones de los que disfrutaban. Su argumentación invertía el planteamiento sufragista: la exclusión electoral no era presentada como una injusticia, sino como una situación ventajosa para las propias mujeres."],
      actualizacion: { titulo: "Christina Hoff Sommers y la crítica al feminismo de género", periodo: "1994–actualidad",
        texto: ["La escritora estadounidense Christina Hoff Sommers publicó en 1994 <em>Who Stole Feminism?</em>, donde distinguía entre el feminismo basado en la igualdad jurídica y otras corrientes que consideraba excesivamente centradas en la denuncia de la discriminación femenina. Ha cuestionado determinadas políticas feministas contemporáneas y defendido que algunas de ellas pueden crear nuevas desigualdades. Sommers, vinculada a círculos intelectuales conservadores, no cuestiona la igualdad política fundamental de las mujeres. El paralelismo está en presentar determinadas reivindicaciones feministas como innecesarias o contraproducentes porque se considera que la situación de las mujeres ya es suficientemente favorable."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+privilegio+innecesario+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Christina+Hoff+Sommers+y+la+cr%C3%ADtica+al+feminismo+de+g%C3%A9nero+%281994-actualidad%29" },
      wiki: ["National Association Opposed to Woman Suffrage"],
      fuentes: [{ texto: "Jewish Women's Archive: panfleto de la NAOWS", url: "https://cdn.jwa.org/media/pamphlet-distributed-by-national-association-opposed-to-woman-suffrage" }]
    },
    {
      id: "voter-suppression", n: 46, titulo: "Voter Suppression", titulo_es: "Represión de las votantes",
      era: "tardia", fecha: { anio: 1870, texto: "Hacia 1870–1920", aprox: true }, estado: "contexto",
      resena: [
        "Impuestos de capitación, pruebas de alfabetización, primarias solo para blancos e intimidación dejaron sin voto a la mayoría de los hombres negros del Sur.",
        "Las mismas herramientas se usaron después de 1920 contra las mujeres afroamericanas, de modo que para muchas de ellas la Decimonovena Enmienda no se tradujo en un voto real hasta la Ley de Derecho al Voto de 1965."
      ],
      ampliacion: ["El reconocimiento legal del derecho al voto no garantizaba que todas las personas pudieran ejercerlo. En Estados Unidos se utilizaron impuestos electorales, pruebas de alfabetización, intimidaciones y otros obstáculos administrativos para impedir que determinados colectivos participaran en las elecciones. Estas prácticas afectaron especialmente a la población negra y posteriormente también a las mujeres negras que adquirieron constitucionalmente el derecho al sufragio en 1920. La carta representa la diferencia entre poseer formalmente un derecho y disponer de las condiciones necesarias para ejercerlo."],
      actualizacion: { titulo: "Las restricciones electorales en Georgia, Estados Unidos", periodo: "2018–2021",
        texto: ["En las elecciones estadounidenses de los últimos años se han producido importantes controversias por la eliminación de ciudadanos de los censos electorales, el cierre de centros de votación y las restricciones al voto anticipado o por correo. La activista demócrata Stacey Abrams convirtió la defensa del acceso efectivo al voto en una de sus principales causas políticas. Los defensores de las restricciones argumentan que son necesarias para garantizar la seguridad electoral. Sus críticos consideran que afectan desproporcionadamente a determinados colectivos. El paralelismo es directo: un derecho constitucional puede perder parte de su eficacia mediante obstáculos administrativos para ejercerlo."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Represi%C3%B3n+de+las+votantes+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Las+restricciones+electorales+en+Georgia%2C+Estados+Unidos+%282018-2021%29" },
      wiki: ["Disenfranchisement after the Reconstruction era", "Voting Rights Act of 1965"],
      fuentes: [{ texto: "Wikipedia: Disenfranchisement after the Reconstruction era", url: "https://en.wikipedia.org/wiki/Disenfranchisement_after_the_Reconstruction_era" }]
    },
    {
      id: "anti-suffrage-riots", n: 47, titulo: "Anti-Suffrage Riots", titulo_es: "Revueltas antisufragistas",
      era: "tardia", fecha: { anio: 1917, mes: 8, texto: "1913–1917", aprox: true }, estado: "contexto",
      resena: [
        "El 3 de marzo de 1913, la gran marcha sufragista de Washington fue atacada por una multitud ante la pasividad de la policía, y los heridos se contaron por decenas.",
        "En agosto de 1917, cuando las piquetes de la Casa Blanca exhibieron pancartas que llamaban al presidente «Káiser Wilson», muchedumbres las agredieron y destrozaron sus estandartes. Fueron ellas, y no sus agresores, las detenidas."
      ],
      ampliacion: ["Las sufragistas no solamente tuvieron que enfrentarse a argumentos políticos y jurídicos. En ocasiones sufrieron insultos, intimidaciones y agresiones físicas durante sus manifestaciones. Un episodio especialmente conocido fue la gran marcha sufragista celebrada en Washington el 3 de marzo de 1913. La hostilidad de parte del público y la insuficiente protección policial pusieron de manifiesto las dificultades que encontraban las mujeres para ocupar el espacio público y reivindicar sus derechos. La violencia pretendía desincentivar la participación y transmitir el mensaje de que las activistas estaban transgrediendo los límites sociales establecidos."],
      actualizacion: { titulo: "Los ataques a las marchas del Orgullo en Polonia", periodo: "2019",
        texto: ["En 2019, la primera marcha del Orgullo LGTBI celebrada en la ciudad polaca de Białystok sufrió agresiones e intimidaciones por parte de grupos de opositores. Los participantes reivindicaban su igualdad y su derecho a manifestarse públicamente. El paralelismo reside en la utilización de la intimidación callejera para impedir que determinados colectivos puedan adquirir visibilidad social y defender sus reivindicaciones en condiciones de libertad."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Revueltas+antisufragistas+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Los+ataques+a+las+marchas+del+Orgullo+en+Polonia+%282019%29" },
      wiki: ["Woman Suffrage Procession", "Silent Sentinels"],
      fuentes: [{ texto: "Wikipedia: Woman Suffrage Procession", url: "https://en.wikipedia.org/wiki/Woman_Suffrage_Procession" }]
    },
    {
      id: "american-constitutional-league", n: 48, titulo: "American Constitutional League", titulo_es: "Liga Constitucional Estadounidense",
      era: "tardia", fecha: { anio: 1920, texto: "1920" }, estado: "contexto",
      resena: [
        "En la fase final, los antisufragistas crearon organizaciones que presentaban su causa como una defensa de la Constitución y de los derechos de los estados. La American Constitutional League participó en la batalla de la ratificación y en los recursos judiciales posteriores.",
        "La impugnación de la enmienda acabó en el Tribunal Supremo, que confirmó su validez en <em>Leser v. Garnett</em> (1922)."
      ],
      ampliacion: ["La Liga Constitucional Estadounidense formó parte de la resistencia organizada contra la ampliación federal del sufragio femenino. Sus argumentos se centraban en la defensa de la Constitución, las competencias de los estados y los límites del poder federal. Este tipo de organizaciones permitía presentar la oposición al sufragio no como una cuestión de inferioridad femenina, sino como una defensa de los principios jurídicos sobre los que se había construido el país. La utilización de argumentos constitucionales otorgaba respetabilidad institucional a la resistencia contra la reforma."],
      actualizacion: { titulo: "HazteOír y la presión política contra determinadas reformas sociales", periodo: "2001–actualidad",
        texto: ["La asociación española HazteOír ha desarrollado campañas contra distintas reformas relacionadas con el aborto, el matrimonio homosexual y los derechos de las personas trans. Ha utilizado manifestaciones, campañas publicitarias, recogidas de firmas y acciones jurídicas para intentar condicionar las decisiones legislativas. El paralelismo está en la organización profesionalizada de la resistencia conservadora, utilizando instrumentos propios de una sociedad democrática para combatir reformas que otras organizaciones consideran avances en derechos civiles."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Liga+Constitucional+Estadounidense+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=HazteO%C3%ADr+y+la+presi%C3%B3n+pol%C3%ADtica+contra+determinadas+reformas+sociales+%282001-actualidad%29" },
      wiki: ["Leser v. Garnett", "Anti-suffragism", "Nineteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Leser v. Garnett", url: "https://en.wikipedia.org/wiki/Leser_v._Garnett" }]
    },
    {
      id: "the-woman-patriot", n: 49, titulo: "The Woman Patriot", titulo_es: "The Woman Patriot",
      era: "tardia", fecha: { anio: 1918, texto: "1918" }, estado: "verificada",
      resena: [
        "<em>The Woman Patriot</em> fue el periódico antisufragista nacional, publicado desde 1918 en Washington tras el traslado de la NAOWS a la capital.",
        "Su lema contra «el sufragismo, el socialismo y el feminismo» resume su línea: presentaba el voto femenino como parte de una conspiración radical. Siguió publicándose tras 1920, ya contra otras reformas impulsadas por mujeres."
      ],
      ampliacion: ["<em>The Woman Patriot</em> fue una publicación estadounidense vinculada al movimiento antisufragista, fundada en 1918. El periódico defendía la familia tradicional y combatía el sufragismo, el feminismo y las ideas socialistas. Su actividad continuó incluso después de que las mujeres consiguieran el derecho al voto en 1920. Esto demuestra que la oposición no terminaba con la aprobación de una reforma concreta: podía transformarse en una resistencia cultural y política frente a posteriores reivindicaciones feministas."],
      actualizacion: { titulo: "Los medios de comunicación de Phyllis Schlafly", periodo: "1967–actualidad",
        texto: ["Phyllis Schlafly utilizó su boletín <em>The Phyllis Schlafly Report</em> para difundir sus ideas conservadoras y coordinar campañas políticas. La publicación contribuyó a construir una comunidad de lectores movilizados contra determinadas reivindicaciones feministas y reformas sociales. Su actividad editorial tuvo continuidad a través de organizaciones y medios vinculados a su legado político. Ambas publicaciones representan la importancia de los medios ideológicos para mantener movimientos de oposición a largo plazo, incluso después de que una batalla legislativa haya terminado."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=The+Woman+Patriot+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Los+medios+de+comunicaci%C3%B3n+de+Phyllis+Schlafly+%281967-actualidad%29" },
      wiki: ["National Association Opposed to Woman Suffrage"],
      fuentes: [{ texto: "Wikipedia: National Association Opposed to Woman Suffrage", url: "https://en.wikipedia.org/wiki/National_Association_Opposed_to_Woman_Suffrage" }]
    },
    {
      id: "governor-clements-veto", n: 50, titulo: "Governor Clement's Veto", titulo_es: "El veto del gobernador Clement",
      era: "tardia", fecha: { anio: 1919, texto: "1919–1920" }, estado: "verificada",
      resena: [
        "Percival W. Clement, gobernador republicano de Vermont, vetó en 1919 la ley estatal que daba a las mujeres el voto en las elecciones presidenciales.",
        "En 1920, con la ratificación a falta de muy pocos estados, se negó a convocar a la legislatura en sesión extraordinaria, lo que impidió que Vermont fuera el estado número 36 y dejó la decisión en manos de Tennessee."
      ],
      ampliacion: ["Percival W. Clement, gobernador republicano de Vermont, se negó en 1920 a convocar una sesión extraordinaria de la legislatura estatal para ratificar la XIX Enmienda. La decisión fue especialmente importante porque el movimiento sufragista necesitaba conseguir la aprobación de 36 estados para modificar la Constitución. Clement cuestionaba el procedimiento mediante el cual se pretendía imponer el sufragio femenino a todos los estados. Finalmente fue Tennessee, y no Vermont, el estado que proporcionó la ratificación decisiva en agosto de 1920. El veto del título también es real: en 1919 Clement vetó la ley con la que el Legislativo de Vermont concedía a las mujeres el voto en las elecciones presidenciales."],
      actualizacion: { titulo: "Mariano Rajoy y la paralización de la reforma del aborto", periodo: "2014",
        texto: ["El Gobierno del Partido Popular impulsó una reforma restrictiva de la legislación del aborto, promovida por el ministro Alberto Ruiz-Gallardón. Sin embargo, Mariano Rajoy decidió retirar el proyecto ante las dificultades políticas y la falta de consenso. La decisión provocó la dimisión del ministro. Aunque la consecuencia fue distinta —en España se mantuvieron los derechos existentes—, ambos episodios ilustran la capacidad de un dirigente conservador para impedir que una iniciativa legislativa prospere utilizando su control sobre la agenda política."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+veto+del+gobernador+Clement+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Mariano+Rajoy+y+la+paralizaci%C3%B3n+de+la+reforma+del+aborto+%282014%29" },
      wiki: ["Percival W. Clement"],
      fuentes: [{ texto: "Wikipedia: Percival W. Clement", url: "https://en.wikipedia.org/wiki/Percival_W._Clement" },
        { texto: "Vermont Historical Society: Women Get the Vote, 1920", url: "https://vermonthistory.org/women-get-vote-1920" }]
    },
    {
      id: "senator-henry-cabot-lodge", n: 51, titulo: "Senator Henry Cabot Lodge", titulo_es: "Senador Henry Cabot Lodge",
      era: "tardia", fecha: { anio: 1919, mes: 6, dia: 4, texto: "1919" }, estado: "verificada",
      resena: [
        "Henry Cabot Lodge, senador republicano por Massachusetts y figura dominante de su partido, se opuso durante años a la enmienda sufragista.",
        "Votó en contra cuando el Senado la aprobó el 4 de junio de 1919. Su oposición reflejaba la fuerza del antisufragismo en Massachusetts, sede de una de las organizaciones contrarias más antiguas del país."
      ],
      ampliacion: ["Henry Cabot Lodge fue un influyente senador republicano de Massachusetts, representante del conservadurismo estadounidense de principios del siglo XX. Durante buena parte de su trayectoria mantuvo posiciones contrarias al sufragio femenino. Mantuvo esa oposición hasta el final: no cambió de postura ni siquiera cuando su compañero de estado John Weeks perdió el escaño en 1918 por oponerse al sufragio, y siguió en contra cuando el Senado aprobó la enmienda en junio de 1919. Su caso muestra hasta qué punto un dirigente podía resistir aunque su estado y su partido ya hubieran cambiado: Massachusetts ratificó la enmienda en junio de 1919 y la mayoría de los senadores republicanos votó a favor."],
      actualizacion: { titulo: "Jesse Helms y el día de Martin Luther King", periodo: "1983",
        texto: ["En 1983, el senador republicano Jesse Helms, de Carolina del Norte, encabezó la oposición a convertir el cumpleaños de Martin Luther King en fiesta nacional: recurrió al obstruccionismo parlamentario y repartió un extenso dosier que presentaba a King como simpatizante comunista. No sirvió de nada. El 19 de octubre el Senado aprobó la ley por 78 votos contra 22, con 37 de los 55 senadores republicanos a favor, y el presidente Reagan la firmó en noviembre. Como Lodge en 1919, Helms siguió en contra cuando la mayoría de su propio partido ya había cambiado de bando; curiosamente, en ambas votaciones fueron 37 los senadores republicanos que apoyaron la reforma."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Senador+Henry+Cabot+Lodge+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Jesse+Helms+1983+Martin+Luther+King+Day+Senate" },
      wiki: ["Henry Cabot Lodge"],
      fuentes: [{ texto: "Wikipedia: Henry Cabot Lodge", url: "https://en.wikipedia.org/wiki/Henry_Cabot_Lodge" }]
    },
    {
      id: "senator-william-borah", n: 52, titulo: "Senator William Borah", titulo_es: "Senador William Borah",
      era: "tardia", fecha: { anio: 1919, texto: "1918–1919" }, estado: "verificada",
      resena: [
        "William Borah, senador republicano por Idaho, un estado donde las mujeres votaban desde 1896, apoyaba el voto femenino pero se oponía a imponerlo mediante una enmienda federal.",
        "Sostenía que era una cuestión que debía decidir cada estado. Su postura muestra cómo el argumento de los derechos de los estados permitía votar contra la enmienda sin declararse antisufragista."
      ],
      ampliacion: ["William Borah fue un senador republicano de Idaho conocido por su independencia política y por defender determinadas reformas progresistas. Borah apoyaba el sufragio femenino dentro de los estados, pero rechazaba que se impusiera mediante una enmienda constitucional federal. Idaho ya había reconocido el voto femenino en 1896. Para Borah, la cuestión fundamental era qué autoridad debía decidir sobre el sufragio, más que la conveniencia de reconocerlo a las mujeres. Su figura muestra cómo un político puede apoyar un derecho y, al mismo tiempo, bloquear el instrumento jurídico necesario para extenderlo universalmente."],
      actualizacion: { titulo: "Ron Paul y los límites del poder federal", periodo: "2007–2012",
        texto: ["El político republicano Ron Paul ha defendido una interpretación restrictiva de las competencias del Gobierno federal y una amplia autonomía de los estados y los individuos. Sus posiciones libertarias lo han llevado a coincidir con sectores progresistas en algunas cuestiones, como la oposición a determinadas intervenciones militares, mientras discrepaba profundamente en otras. En relación con el matrimonio, defendió que el Estado debía reducir su intervención en las relaciones personales. No existe una equivalencia ideológica absoluta entre Borah y Ron Paul, pero ambos representan políticos independientes cuya concepción de las competencias estatales y federales condiciona su posición ante las reformas sociales."] },
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Senador+William+Borah+woman+suffrage+USA", actuales: "https://www.google.com/search?tbm=isch&q=Ron+Paul+y+los+l%C3%ADmites+del+poder+federal+%282007-2012%29" },
      wiki: ["William Borah"],
      fuentes: [
        { texto: "Senado de EE. UU.: el papel del Senado en la lucha por el voto", url: "https://www.senate.gov/artandhistory/senate-stories/Discovering-the-Role-of-the-Senate-in-Womens-Fight-for-the-Vote.htm" },
        { texto: "Wikipedia: William Borah", url: "https://en.wikipedia.org/wiki/William_Borah" }
      ]
    }
  ]
});
