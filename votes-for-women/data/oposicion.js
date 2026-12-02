/*
 * Votes for Women (Fort Circle Games, 2022) — Mazo de Oposición (52 cartas)
 *
 * Campos de cada carta:
 *   id         slug único: se usa en el enlace directo (#/carta/<id>)
 *   n          posición en el mazo (orden de la lista del juego)
 *   titulo     título original en inglés, tal como aparece en la carta
 *   titulo_es  traducción orientativa
 *   era        inicio | temprana | media | tardia
 *   fecha      { anio, mes?, dia?, texto, aprox? }  → orden cronológico
 *   resena     párrafos en español (array de strings)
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
      wiki: ["Coverture", "Declaration of Sentiments"],
      fuentes: [{ texto: "Wikipedia: Coverture", url: "https://en.wikipedia.org/wiki/Coverture" }]
    },

    /* ───────────────────────── ERA TEMPRANA ───────────────────────── */
    {
      id: "the-civil-war", n: 2, titulo: "The Civil War", titulo_es: "La Guerra Civil",
      era: "temprana", fecha: { anio: 1861, mes: 4, texto: "1861–1865" }, estado: "verificada",
      resena: [
        "Al estallar la Guerra de Secesión, las líderes del movimiento suspendieron sus convenciones anuales por los derechos de la mujer y volcaron su energía en la causa abolicionista: en 1863 Elizabeth Cady Stanton y Susan B. Anthony fundaron la Liga Nacional Leal de Mujeres, que reunió cientos de miles de firmas a favor de una enmienda contra la esclavitud.",
        "El parón tuvo un coste: el sufragio femenino quedó aplazado durante cuatro años y, al terminar la guerra, la prioridad política pasó a ser el voto de los hombres afroamericanos recién emancipados."
      ],
      wiki: ["American Civil War", "Women's Loyal National League"],
      fuentes: [{ texto: "Wikipedia: Women's Loyal National League", url: "https://en.wikipedia.org/wiki/Women%27s_Loyal_National_League" }]
    },
    {
      id: "15th-divides-suffragists", n: 3, titulo: "15th Divides Suffragists", titulo_es: "La Decimoquinta Enmienda divide a las sufragistas",
      era: "temprana", fecha: { anio: 1869, mes: 5, texto: "1869" }, estado: "verificada",
      resena: [
        "La Decimoquinta Enmienda prohibió negar el voto por «raza, color o condición previa de servidumbre», pero no por sexo. El debate rompió la Asociación Americana por la Igualdad de Derechos en 1869.",
        "Stanton y Anthony fundaron la National Woman Suffrage Association, que se opuso a la enmienda y a veces recurrió a argumentos racistas; Lucy Stone y otros crearon la American Woman Suffrage Association, que la apoyó. El movimiento quedó dividido en dos organizaciones rivales durante más de veinte años, hasta su reunificación en 1890."
      ],
      wiki: ["Fifteenth Amendment to the United States Constitution", "American Equal Rights Association"],
      fuentes: [{ texto: "Wikipedia: American Equal Rights Association", url: "https://en.wikipedia.org/wiki/American_Equal_Rights_Association" }]
    },
    {
      id: "senator-joseph-brown", n: 4, titulo: "Senator Joseph Brown", titulo_es: "El senador Joseph Brown",
      era: "temprana", fecha: { anio: 1886, mes: 12, dia: 8, texto: "Diciembre de 1886 – enero de 1887" }, estado: "verificada",
      resena: [
        "Joseph E. Brown, antiguo gobernador confederado de Georgia y senador desde 1880, fue una de las voces más duras en el primer gran debate del Senado sobre la enmienda sufragista.",
        "En sus intervenciones de 1886–1887 sostuvo que la naturaleza y la religión habían asignado a la mujer el hogar y la maternidad, y que llevarla a las urnas degradaría tanto a la mujer como a la familia. Sus discursos se imprimieron y circularon como munición antisufragista durante décadas."
      ],
      wiki: ["Joseph E. Brown"],
      fuentes: [
        { texto: "Wikipedia: Joseph E. Brown", url: "https://en.wikipedia.org/wiki/Joseph_E._Brown" },
        { texto: "Project Gutenberg: discursos de 1886–1887 (Blair, Brown, Dolph, Vest, Hoar)", url: "https://www.gutenberg.org/ebooks/11114" }
      ]
    },
    {
      id: "minor-v-happersett", n: 5, titulo: "Minor v. Happersett", titulo_es: "Minor contra Happersett",
      era: "temprana", fecha: { anio: 1875, mes: 3, dia: 29, texto: "29 de marzo de 1875" }, estado: "verificada",
      resena: [
        "Virginia Minor, sufragista de Misuri, intentó inscribirse para votar en 1872 apoyándose en la Decimocuarta Enmienda: si las mujeres eran ciudadanas, razonaba, tenían derecho al voto. El registrador Reese Happersett se lo negó y ella lo demandó.",
        "El Tribunal Supremo falló por unanimidad que la ciudadanía no conllevaba el derecho al sufragio y que cada estado podía decidir quién votaba. La sentencia cerró la vía judicial y obligó al movimiento a buscar una enmienda constitucional propia."
      ],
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
      wiki: ["Women's suffrage in South Dakota"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in South Dakota", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_South_Dakota" }]
    },
    {
      id: "gerrymandering", n: 8, titulo: "Gerrymandering", titulo_es: "Manipulación de distritos electorales",
      era: "temprana", fecha: { anio: 1870, texto: "Finales del siglo XIX", aprox: true }, estado: "contexto",
      resena: [
        "El trazado interesado de los distritos —el <em>gerrymandering</em>— y el reparto desigual de escaños daban un peso desproporcionado a los distritos rurales y a las maquinarias de partido en muchas legislaturas estatales.",
        "Como la ratificación de una enmienda dependía de esas cámaras, una minoría bien colocada podía bloquear reformas apoyadas por buena parte de la población. Para el movimiento sufragista, ganar la opinión pública no bastaba: había que ganar escaño a escaño."
      ],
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
      wiki: ["Horace Greeley"],
      fuentes: [{ texto: "Wikipedia: Horace Greeley", url: "https://en.wikipedia.org/wiki/Horace_Greeley" }]
    },
    {
      id: "new-york-newspapers", n: 11, titulo: "New York Newspapers", titulo_es: "Los periódicos de Nueva York",
      era: "temprana", fecha: { anio: 1848, mes: 7, texto: "Desde 1848", aprox: true }, estado: "contexto",
      resena: [
        "La Convención de Seneca Falls fue recibida con burlas por buena parte de la prensa: varios diarios ridiculizaron la Declaración de Sentimientos y a sus firmantes, hasta el punto de que algunas de ellas retiraron su firma.",
        "Durante décadas, los grandes periódicos de Nueva York —entonces el centro de la prensa nacional— alternaron la caricatura y la hostilidad abierta, y moldearon la imagen de la sufragista como mujer excéntrica o masculinizada."
      ],
      wiki: ["Seneca Falls Convention"],
      fuentes: [{ texto: "Wikipedia: Seneca Falls Convention", url: "https://en.wikipedia.org/wiki/Seneca_Falls_Convention" }]
    },
    {
      id: "senator-george-vest", n: 12, titulo: "Senator George Vest", titulo_es: "El senador George Vest",
      era: "temprana", fecha: { anio: 1887, mes: 1, texto: "Enero de 1887" }, estado: "verificada",
      resena: [
        "George Graham Vest, senador demócrata por Misuri, pronunció en enero de 1887 uno de los discursos más citados contra la enmienda sufragista.",
        "Vest defendió que la influencia de la mujer debía ejercerse en el hogar y no en la política, y que el voto femenino destruiría la armonía familiar. Su intervención, junto a la de Joseph Brown, contribuyó al rechazo de la enmienda en el Senado ese mismo mes."
      ],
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
      wiki: ["Anti-suffragism"],
      fuentes: [{ texto: "National Park Service: Anti-suffragism in the United States", url: "https://www.nps.gov/articles/anti-suffragism-in-the-united-states.htm" }]
    },
    {
      id: "southern-hospitality", n: 15, titulo: "Southern \"Hospitality\"", titulo_es: "«Hospitalidad» sureña",
      era: "temprana", fecha: { anio: 1867, texto: "Reconstrucción (1865–1877)", aprox: true }, estado: "contexto",
      resena: [
        "Las comillas del título son irónicas. En el Sur de la Reconstrucción, el sufragio femenino se asociaba con el abolicionismo del Norte y con la intervención federal, y las conferenciantes sufragistas encontraban salas cerradas, prensa hostil y escaso público.",
        "Durante décadas, el movimiento apenas pudo organizarse en los antiguos estados confederados, que acabarían concentrando la mayoría de los rechazos a la Decimonovena Enmienda."
      ],
      wiki: ["Reconstruction era"],
      fuentes: [{ texto: "Wikipedia: Reconstruction era", url: "https://en.wikipedia.org/wiki/Reconstruction_era" }]
    },
    {
      id: "beer-brewers", n: 16, titulo: "Beer Brewers", titulo_es: "Los cerveceros",
      era: "temprana", fecha: { anio: 1862, texto: "Desde 1862", aprox: true }, estado: "contexto",
      resena: [
        "La Asociación de Cerveceros de Estados Unidos, fundada en 1862, temía que las mujeres votaran a favor de la prohibición del alcohol, dado el peso de la Unión Cristiana de Mujeres por la Templanza dentro del movimiento sufragista.",
        "Los cerveceros financiaron campañas contra los referendos sufragistas y presionaron a legisladores estatales. Una investigación del Senado en 1918–1919 sacó a la luz parte de ese gasto político."
      ],
      wiki: ["Prohibition in the United States", "Woman's Christian Temperance Union"],
      fuentes: [{ texto: "Wikipedia: Prohibition in the United States", url: "https://en.wikipedia.org/wiki/Prohibition_in_the_United_States" }]
    },
    {
      id: "southern-resentment", n: 17, titulo: "Southern Resentment", titulo_es: "Resentimiento sureño",
      era: "temprana", fecha: { anio: 1877, texto: "Fin de la Reconstrucción (1877)", aprox: true }, estado: "contexto",
      resena: [
        "Tras la Reconstrucción, las élites blancas del Sur vivieron las enmiendas de posguerra como una imposición federal. Cualquier nueva enmienda sobre el voto se interpretaba como una amenaza a la «autonomía» de los estados y al sistema de segregación que estaban levantando.",
        "Ese recelo hacia Washington explica por qué incluso algunos sureños favorables al voto femenino se negaron a apoyar una enmienda federal."
      ],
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
      wiki: ["Lost Cause of the Confederacy"],
      fuentes: [{ texto: "Wikipedia: Lost Cause of the Confederacy", url: "https://en.wikipedia.org/wiki/Lost_Cause_of_the_Confederacy" }]
    },

    /* ───────────────────────── ERA MEDIA ───────────────────────── */
    {
      id: "naows-forms", n: 19, titulo: "NAOWS Forms", titulo_es: "Se funda la NAOWS",
      era: "media", fecha: { anio: 1911, texto: "1911" }, estado: "verificada",
      resena: [
        "La National Association Opposed to Woman Suffrage se fundó en Nueva York en 1911, presidida por Josephine Jewell Dodge, y agrupó a las asociaciones antisufragistas estatales.",
        "Dirigida sobre todo por mujeres de clase alta, publicó panfletos, envió oradoras y presionó en el Congreso. Defendía que la mayoría de las mujeres no quería votar y vinculaba el sufragio con el socialismo y la ruptura de la familia."
      ],
      wiki: ["National Association Opposed to Woman Suffrage"],
      fuentes: [{ texto: "Wikipedia: National Association Opposed to Woman Suffrage", url: "https://en.wikipedia.org/wiki/National_Association_Opposed_to_Woman_Suffrage" }]
    },
    {
      id: "woman-and-the-republic", n: 20, titulo: "Woman and the Republic", titulo_es: "La mujer y la República",
      era: "media", fecha: { anio: 1897, texto: "1897" }, estado: "verificada",
      resena: [
        "<em>Woman and the Republic</em>, de Helen Kendrick Johnson, fue uno de los libros antisufragistas más influyentes.",
        "Johnson repasaba el movimiento desde Seneca Falls y sostenía que las mujeres habían conseguido sus avances en educación, trabajo y derechos civiles sin necesidad del voto, y que el sufragio no era democrático ni beneficioso para ellas. El libro se reeditó y siguió citándose hasta los años 1910."
      ],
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
      wiki: ["Molly Elliot Seawell"],
      fuentes: [{ texto: "Wikipedia: Molly Elliot Seawell", url: "https://en.wikipedia.org/wiki/Molly_Elliot_Seawell" }]
    },
    {
      id: "backlash-to-the-movement", n: 22, titulo: "Backlash to the Movement", titulo_es: "Reacción contra el movimiento",
      era: "media", fecha: { anio: 1896, texto: "1896–1910", aprox: true }, estado: "contexto",
      resena: [
        "Entre 1896 y 1910 ningún estado nuevo aprobó el voto femenino: es el periodo que los historiadores llaman «el estancamiento» (<em>the doldrums</em>).",
        "Los referendos fracasaban uno tras otro, las organizaciones antisufragistas crecían en Massachusetts y Nueva York, y la prensa daba el movimiento por agotado. Solo la victoria de Washington en 1910 rompió la racha."
      ],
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
      wiki: ["Immigration Restriction League"],
      fuentes: [{ texto: "Wikipedia: Immigration Restriction League", url: "https://en.wikipedia.org/wiki/Immigration_Restriction_League" }]
    },
    {
      id: "o-save-us-senators-from-ourselves", n: 24, titulo: "\"O Save Us Senators, From Ourselves\"", titulo_es: "«¡Oh, senadores, salvadnos de nosotras mismas!»",
      era: "media", fecha: { anio: 1907, mes: 2, dia: 23, texto: "23 de febrero de 1907" }, estado: "verificada",
      resena: [
        "El título procede de una viñeta de W. A. Rogers publicada en <em>Harper's Weekly</em> en 1907, en la que un grupo de antisufragistas entrega una petición a los senadores de Nueva York Thomas Grady y John Raines.",
        "La caricatura se burla de la contradicción de unas mujeres que se organizaban y hacían política para pedir que no se les permitiera hacer política, y refleja el momento en que el antisufragismo empezó a organizarse formalmente."
      ],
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
      wiki: ["Anti-suffragism"],
      fuentes: [{ texto: "National Park Service: Anti-Suffrage in Massachusetts", url: "https://www.nps.gov/articles/anti-suffrage-in-massachusetts.htm" }]
    },
    {
      id: "unwarranted-unnecessary-dangerous-interference", n: 28, titulo: "\"Unwarranted, Unnecessary & Dangerous Interference\"", titulo_es: "«Una injerencia injustificada, innecesaria y peligrosa»",
      era: "media", fecha: { anio: 1905, texto: "Hacia 1905–1915", aprox: true }, estado: "pendiente",
      resena: [
        "La cita del título no está identificada todavía: falta saber quién la pronunció y cuándo.",
        "La frase resume un argumento muy repetido entre los antisufragistas de principios del siglo XX: que el voto femenino era una injerencia en el orden natural de la familia, innecesaria porque las mujeres ya estaban «representadas» por sus maridos, y peligrosa para la estabilidad política. Un ejemplo del género es el artículo del expresidente Grover Cleveland «Would Woman Suffrage Be Unwise?» (1905).",
        "<strong>Pendiente:</strong> contrastar con el texto histórico de la carta."
      ],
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
      wiki: ["Kate M. Gordon"],
      fuentes: [{ texto: "Wikipedia: Kate M. Gordon", url: "https://en.wikipedia.org/wiki/Kate_M._Gordon" }]
    },
    {
      id: "western-saloons-push-suffrage-veto", n: 31, titulo: "Western Saloons Push Suffrage Veto", titulo_es: "Las cantinas del Oeste impulsan un veto al sufragio",
      era: "media", fecha: { anio: 1903, texto: "1903", aprox: true }, estado: "contexto",
      resena: [
        "En los territorios y estados del Oeste, los dueños de cantinas y la industria del licor fueron enemigos constantes del voto femenino, porque lo asociaban con la prohibición.",
        "Un ejemplo claro es Arizona: en 1903 su legislatura territorial aprobó el sufragio femenino, pero el gobernador Alexander Brodie lo vetó, y el lobby del licor volvió a frenarlo en la convención constituyente de 1910. Arizona aprobaría el voto femenino por iniciativa popular en 1912."
      ],
      wiki: ["Women's suffrage in Arizona", "Western saloon"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in Arizona", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_Arizona" }]
    },
    {
      id: "transcontinental-railroad", n: 32, titulo: "Transcontinental Railroad", titulo_es: "El ferrocarril transcontinental",
      era: "media", fecha: { anio: 1896, texto: "Hacia 1869–1910", aprox: true }, estado: "contexto",
      resena: [
        "Las compañías ferroviarias nacidas del ferrocarril transcontinental, como la Southern Pacific en California, llegaron a dominar la política de varios estados del Oeste.",
        "Esas maquinarias se oponían a las reformas progresistas que acompañaban al sufragio femenino (regulación de tarifas, iniciativa popular, voto directo) y se alineaban a menudo con los intereses del licor. En California, el sufragio no ganó hasta 1911, cuando los reformistas derrotaron el poder del ferrocarril."
      ],
      wiki: ["First transcontinental railroad", "Southern Pacific Transportation Company"],
      fuentes: [{ texto: "Wikipedia: First transcontinental railroad", url: "https://en.wikipedia.org/wiki/First_transcontinental_railroad" }]
    },
    {
      id: "white-supremacy-and-the-suffrage-movement", n: 33, titulo: "White Supremacy and the Suffrage Movement", titulo_es: "La supremacía blanca y el movimiento sufragista",
      era: "media", fecha: { anio: 1903, texto: "Hacia 1890–1920", aprox: true }, estado: "contexto",
      resena: [
        "En el Sur, el argumento antisufragista de más peso era racial: una enmienda federal daría el voto a las mujeres afroamericanas y abriría la puerta a la intervención de Washington contra las leyes que privaban del voto a los hombres negros.",
        "Parte del movimiento sufragista respondió con estrategias racistas: algunas oradoras defendieron que el voto de las mujeres blancas reforzaría la supremacía blanca, y las organizaciones nacionales marginaron a las sufragistas negras para no perder apoyos en el Sur."
      ],
      wiki: ["Disenfranchisement after the Reconstruction era", "Women's suffrage in the United States"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in the United States", url: "https://en.wikipedia.org/wiki/Women%27s_suffrage_in_the_United_States" }]
    },
    {
      id: "senator-john-weeks", n: 34, titulo: "Senator John Weeks", titulo_es: "El senador John Weeks",
      era: "media", fecha: { anio: 1918, mes: 11, texto: "1918" }, estado: "verificada",
      resena: [
        "John W. Weeks, senador republicano por Massachusetts, votó contra la enmienda sufragista. En 1918, cuando el Senado se quedó a muy pocos votos de aprobarla, las sufragistas lo convirtieron en objetivo de campaña.",
        "Weeks perdió su escaño en las elecciones de noviembre de 1918 frente al demócrata David I. Walsh, partidario del sufragio, y su derrota se leyó como un aviso para los senadores contrarios."
      ],
      wiki: ["John W. Weeks"],
      fuentes: [{ texto: "Wikipedia: John W. Weeks", url: "https://en.wikipedia.org/wiki/John_W._Weeks" }]
    },
    {
      id: "senator-cotton-ed-smith", n: 35, titulo: "Senator \"Cotton Ed\" Smith", titulo_es: "El senador «Cotton Ed» Smith",
      era: "media", fecha: { anio: 1919, mes: 6, texto: "1909–1919" }, estado: "verificada",
      resena: [
        "Ellison D. Smith, apodado «Cotton Ed» por su defensa de los cultivadores de algodón, fue senador demócrata por Carolina del Sur desde 1909 hasta 1944.",
        "Se opuso con firmeza a la enmienda sufragista, a la que presentaba como una amenaza a los derechos de los estados y a la supremacía blanca en el Sur, y votó en contra cuando el Senado la aprobó en junio de 1919."
      ],
      wiki: ["Ellison D. Smith"],
      fuentes: [{ texto: "Wikipedia: Ellison D. Smith", url: "https://en.wikipedia.org/wiki/Ellison_D._Smith" }]
    },

    /* ───────────────────────── ERA TARDÍA ───────────────────────── */
    {
      id: "war-in-europe", n: 36, titulo: "War in Europe", titulo_es: "Guerra en Europa",
      era: "tardia", fecha: { anio: 1914, mes: 7, texto: "1914–1918" }, estado: "verificada",
      resena: [
        "La Primera Guerra Mundial desvió la atención pública, y tras la entrada de Estados Unidos en abril de 1917 los antisufragistas acusaron de antipatriotas a quienes seguían presionando por el voto.",
        "Las «Centinelas Silenciosas» del National Woman's Party, que se manifestaban ante la Casa Blanca con pancartas contra el presidente Wilson, fueron agredidas y encarceladas. A la vez, el esfuerzo de guerra de las mujeres dio al movimiento su mejor argumento, y en 1918 Wilson acabó presentando el sufragio como «medida de guerra»."
      ],
      wiki: ["World War I", "Silent Sentinels"],
      fuentes: [{ texto: "Wikipedia: Silent Sentinels", url: "https://en.wikipedia.org/wiki/Silent_Sentinels" }]
    },
    {
      id: "1918-pandemic", n: 37, titulo: "1918 Pandemic", titulo_es: "La pandemia de 1918",
      era: "tardia", fecha: { anio: 1918, mes: 10, texto: "Otoño de 1918" }, estado: "verificada",
      resena: [
        "La gripe de 1918 obligó a prohibir reuniones públicas en muchas ciudades justo en plena campaña electoral de otoño, y frenó los mítines, desfiles y actos sufragistas.",
        "Las sufragistas tuvieron que recurrir a la prensa, a las cartas y a la presión directa sobre los candidatos, en las elecciones que decidirían la composición del Congreso que aprobaría la enmienda."
      ],
      wiki: ["Spanish flu"],
      fuentes: [{ texto: "Wikipedia: Spanish flu", url: "https://en.wikipedia.org/wiki/Spanish_flu" }]
    },
    {
      id: "the-business-of-being-a-woman", n: 38, titulo: "The Business of Being a Woman", titulo_es: "El oficio de ser mujer",
      era: "tardia", fecha: { anio: 1912, texto: "1912" }, estado: "verificada",
      resena: [
        "Ida Tarbell, la periodista que denunció el monopolio de la Standard Oil, publicó en 1912 <em>The Business of Being a Woman</em>, un libro que defendía que la tarea principal de la mujer era el hogar y la familia.",
        "Que una de las mujeres más exitosas de su tiempo se mostrara escéptica ante el sufragio resultaba muy útil para la causa antisufragista."
      ],
      wiki: ["Ida Tarbell"],
      fuentes: [{ texto: "Wikipedia: Ida Tarbell", url: "https://en.wikipedia.org/wiki/Ida_Tarbell" }]
    },
    {
      id: "the-eden-sphinx", n: 39, titulo: "The Eden Sphinx", titulo_es: "La esfinge del Edén",
      era: "tardia", fecha: { anio: 1919, texto: "Era tardía (1914–1920)", aprox: true }, estado: "pendiente",
      resena: [
        "<strong>Pendiente de identificar.</strong> No he encontrado la referencia histórica de este título. Por su era, corresponde al periodo 1914–1920.",
        "Puede aludir a un personaje apodado «la esfinge» por no revelar su voto, o a una viñeta o publicación de la época. Conviene contrastarlo con el texto histórico de la carta."
      ],
      wiki: [],
      fuentes: []
    },
    {
      id: "big-liquors-big-money", n: 40, titulo: "Big Liquor's Big Money", titulo_es: "El gran dinero de la gran industria del licor",
      era: "tardia", fecha: { anio: 1918, texto: "1918–1920", aprox: true }, estado: "contexto",
      resena: [
        "La industria del alcohol fue uno de los financiadores más constantes de la oposición al sufragio, convencida de que las votantes impulsarían la prohibición.",
        "En la fase final de la ratificación, las sufragistas denunciaron el dinero del licor detrás de los legisladores contrarios, también en la batalla de Tennessee de agosto de 1920. La Decimoctava Enmienda (prohibición, ratificada en 1919) llegó antes que la Decimonovena, lo que restó fuerza a este frente."
      ],
      wiki: ["Prohibition in the United States", "Eighteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Eighteenth Amendment", url: "https://en.wikipedia.org/wiki/Eighteenth_Amendment_to_the_United_States_Constitution" }]
    },
    {
      id: "red-scare", n: 41, titulo: "Red Scare", titulo_es: "El Temor Rojo",
      era: "tardia", fecha: { anio: 1919, texto: "1919–1920" }, estado: "verificada",
      resena: [
        "Tras la Revolución rusa, Estados Unidos vivió el primer «Temor Rojo»: huelgas, atentados anarquistas y redadas contra radicales.",
        "Los antisufragistas aprovecharon el clima para presentar el voto femenino como una puerta al bolchevismo y al feminismo socialista, una acusación que repetía constantemente su periódico <em>The Woman Patriot</em>."
      ],
      wiki: ["First Red Scare"],
      fuentes: [{ texto: "Wikipedia: First Red Scare", url: "https://en.wikipedia.org/wiki/First_Red_Scare" }]
    },
    {
      id: "southern-womens-rejection-league", n: 42, titulo: "Southern Women's Rejection League", titulo_es: "Liga de Mujeres del Sur por el Rechazo",
      era: "tardia", fecha: { anio: 1920, texto: "1920" }, estado: "contexto",
      resena: [
        "La Southern Women's League for the Rejection of the Susan B. Anthony Amendment agrupó en 1920 a antisufragistas sureñas decididas a impedir la ratificación en sus estados.",
        "Movilizó a mujeres contra la enmienda en el Sur y tuvo un papel destacado en Tennessee en el verano de 1920. Sus argumentos combinaban los derechos de los estados, la defensa de la supremacía blanca y la idea de la feminidad sureña tradicional."
      ],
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
      wiki: ["United Daughters of the Confederacy"],
      fuentes: [{ texto: "Wikipedia: United Daughters of the Confederacy", url: "https://en.wikipedia.org/wiki/United_Daughters_of_the_Confederacy" }]
    },
    {
      id: "cheers-to-no-on-suffrage", n: 44, titulo: "Cheers to \"No on Suffrage\"", titulo_es: "Un brindis por el «No al sufragio»",
      era: "tardia", fecha: { anio: 1915, mes: 11, texto: "1915", aprox: true }, estado: "contexto",
      resena: [
        "En noviembre de 1915 los votantes de Nueva York, Massachusetts, Pensilvania y Nueva Jersey rechazaron el sufragio femenino en referéndum. En Massachusetts, los antisufragistas lo celebraron como un triunfo aplastante.",
        "Fue el momento de mayor euforia de la Oposición, aunque duró poco: Nueva York aprobó el voto femenino solo dos años después, en 1917. El brindis del título encaja también con la alianza entre antisufragismo e industria del alcohol."
      ],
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
      wiki: ["National Association Opposed to Woman Suffrage"],
      fuentes: [{ texto: "Jewish Women's Archive: panfleto de la NAOWS", url: "https://cdn.jwa.org/media/pamphlet-distributed-by-national-association-opposed-to-woman-suffrage" }]
    },
    {
      id: "voter-suppression", n: 46, titulo: "Voter Suppression", titulo_es: "Supresión del voto",
      era: "tardia", fecha: { anio: 1920, texto: "Hacia 1890–1920", aprox: true }, estado: "contexto",
      resena: [
        "Impuestos de capitación, pruebas de alfabetización, primarias solo para blancos e intimidación dejaron sin voto a la mayoría de los hombres negros del Sur.",
        "Las mismas herramientas se usaron después de 1920 contra las mujeres afroamericanas, de modo que para muchas de ellas la Decimonovena Enmienda no se tradujo en un voto real hasta la Ley de Derecho al Voto de 1965."
      ],
      wiki: ["Disenfranchisement after the Reconstruction era", "Voting Rights Act of 1965"],
      fuentes: [{ texto: "Wikipedia: Disenfranchisement after the Reconstruction era", url: "https://en.wikipedia.org/wiki/Disenfranchisement_after_the_Reconstruction_era" }]
    },
    {
      id: "anti-suffrage-riots", n: 47, titulo: "Anti-Suffrage Riots", titulo_es: "Disturbios antisufragistas",
      era: "tardia", fecha: { anio: 1917, mes: 8, texto: "1913–1917", aprox: true }, estado: "contexto",
      resena: [
        "El 3 de marzo de 1913, la gran marcha sufragista de Washington fue atacada por una multitud ante la pasividad de la policía, y los heridos se contaron por decenas.",
        "En agosto de 1917, cuando las piquetes de la Casa Blanca exhibieron pancartas que llamaban al presidente «Káiser Wilson», muchedumbres las agredieron y destrozaron sus estandartes. Fueron ellas, y no sus agresores, las detenidas."
      ],
      wiki: ["Woman Suffrage Procession", "Silent Sentinels"],
      fuentes: [{ texto: "Wikipedia: Woman Suffrage Procession", url: "https://en.wikipedia.org/wiki/Woman_Suffrage_Procession" }]
    },
    {
      id: "american-constitutional-league", n: 48, titulo: "American Constitutional League", titulo_es: "Liga Constitucional Americana",
      era: "tardia", fecha: { anio: 1920, texto: "1920" }, estado: "contexto",
      resena: [
        "En la fase final, los antisufragistas crearon organizaciones que presentaban su causa como una defensa de la Constitución y de los derechos de los estados. La American Constitutional League participó en la batalla de la ratificación y en los recursos judiciales posteriores.",
        "La impugnación de la enmienda acabó en el Tribunal Supremo, que confirmó su validez en <em>Leser v. Garnett</em> (1922)."
      ],
      wiki: ["Leser v. Garnett"],
      fuentes: [{ texto: "Wikipedia: Leser v. Garnett", url: "https://en.wikipedia.org/wiki/Leser_v._Garnett" }]
    },
    {
      id: "the-woman-patriot", n: 49, titulo: "The Woman Patriot", titulo_es: "La mujer patriota",
      era: "tardia", fecha: { anio: 1918, texto: "1918" }, estado: "verificada",
      resena: [
        "<em>The Woman Patriot</em> fue el periódico antisufragista nacional, publicado desde 1918 en Washington tras el traslado de la NAOWS a la capital.",
        "Su lema contra «el sufragismo, el socialismo y el feminismo» resume su línea: presentaba el voto femenino como parte de una conspiración radical. Siguió publicándose tras 1920, ya contra otras reformas impulsadas por mujeres."
      ],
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
      wiki: ["Percival W. Clement"],
      fuentes: [{ texto: "Wikipedia: Percival W. Clement", url: "https://en.wikipedia.org/wiki/Percival_W._Clement" }]
    },
    {
      id: "senator-henry-cabot-lodge", n: 51, titulo: "Senator Henry Cabot Lodge", titulo_es: "El senador Henry Cabot Lodge",
      era: "tardia", fecha: { anio: 1919, mes: 6, dia: 4, texto: "1919" }, estado: "verificada",
      resena: [
        "Henry Cabot Lodge, senador republicano por Massachusetts y figura dominante de su partido, se opuso durante años a la enmienda sufragista.",
        "Votó en contra cuando el Senado la aprobó el 4 de junio de 1919. Su oposición reflejaba la fuerza del antisufragismo en Massachusetts, sede de una de las organizaciones contrarias más antiguas del país."
      ],
      wiki: ["Henry Cabot Lodge"],
      fuentes: [{ texto: "Wikipedia: Henry Cabot Lodge", url: "https://en.wikipedia.org/wiki/Henry_Cabot_Lodge" }]
    },
    {
      id: "senator-william-borah", n: 52, titulo: "Senator William Borah", titulo_es: "El senador William Borah",
      era: "tardia", fecha: { anio: 1919, texto: "1918–1919" }, estado: "verificada",
      resena: [
        "William Borah, senador republicano por Idaho, un estado donde las mujeres votaban desde 1896, apoyaba el voto femenino pero se oponía a imponerlo mediante una enmienda federal.",
        "Sostenía que era una cuestión que debía decidir cada estado. Su postura muestra cómo el argumento de los derechos de los estados permitía votar contra la enmienda sin declararse antisufragista."
      ],
      wiki: ["William Borah"],
      fuentes: [
        { texto: "Senado de EE. UU.: el papel del Senado en la lucha por el voto", url: "https://www.senate.gov/artandhistory/senate-stories/Discovering-the-Role-of-the-Senate-in-Womens-Fight-for-the-Vote.htm" },
        { texto: "Wikipedia: William Borah", url: "https://en.wikipedia.org/wiki/William_Borah" }
      ]
    }
  ]
});
