/*
 * Votes for Women (Fort Circle Games, 2022) — Mazo sufragista (52 cartas)
 *
 * Mismos campos que data/oposicion.js, con dos diferencias:
 *   - «titulo» (original en inglés) solo figura cuando está confirmado; si falta,
 *     la web muestra únicamente el título de la edición en español («titulo_es»).
 *   - «actualizacion» es una lista: algunas cartas tienen un referente adicional.
 *     Cada referente puede llevar «imagenes» (enlace de búsqueda).
 *
 * Contenido: material de trabajo de Manolo (ampliación y actualización), verificado.
 */
(window.GAME_DECKS = window.GAME_DECKS || []).unshift({
  id: "sufragistas",
  nombre: "Sufragistas",
  descripcion: "Cartas moradas: las activistas, organizaciones, ideas y victorias que conquistaron el voto para las mujeres.",
  color: "#6b2c91",
  cartas: [
    {
      id: "la-convencion-de-seneca-falls", n: 1, titulo: "Seneca Falls Convention", titulo_es: "La Convención de Seneca Falls",
      era: "inicio", fecha: {anio: 1848, texto: "1848"}, estado: "verificada",
      ampliacion: ["En julio de 1848, Elizabeth Cady Stanton y Lucretia Mott organizaron en Seneca Falls, Nueva York, una de las primeras convenciones dedicadas específicamente a los derechos de las mujeres. De aquella reunión surgió la Declaración de Sentimientos, inspirada en la Declaración de Independencia estadounidense, pero introduciendo una modificación fundamental: todos los hombres y las mujeres habían sido creados iguales. Las participantes denunciaron la subordinación jurídica, las dificultades educativas, la desigualdad económica y la exclusión política. La reivindicación del voto fue una de las propuestas más controvertidas. La convención se convirtió en un acontecimiento fundacional del feminismo organizado estadounidense."],
      actualizacion: [
        { titulo: "Las primeras Jornadas Nacionales por la Liberación de la Mujer en España", periodo: "1975",
          texto: ["En diciembre de 1975, pocas semanas después de la muerte de Franco, se celebraron en Madrid estas jornadas. Las participantes debatieron sobre discriminación laboral, sexualidad, matrimonio, educación, anticonceptivos y subordinación jurídica. El encuentro contribuyó a articular el feminismo durante la Transición. Ambos acontecimientos representan el momento en que un movimiento disperso comienza a organizarse y transforma experiencias individuales de discriminación en reivindicaciones colectivas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Las+primeras+Jornadas+Nacionales+por+la+Liberaci%C3%B3n+de+la+Mujer+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Seneca+Falls+Convention+suffrage" },
      wiki: ["Seneca Falls Convention"],
      fuentes: [{ texto: "Wikipedia: Seneca Falls Convention", url: "https://en.wikipedia.org/wiki/Seneca_Falls_Convention" }]
    },

    /* ───────────────────────── ERA INICIAL ───────────────────────── */
    {
      id: "la-decimoquinta-enmienda", n: 2, titulo: "Fifteenth Amendment", titulo_es: "La Decimoquinta Enmienda",
      era: "temprana", fecha: {anio: 1870, texto: "1870"}, estado: "verificada",
      ampliacion: ["La XV Enmienda prohibió negar el voto por motivos de raza, color o anterior condición de esclavitud. Representó una conquista fundamental del abolicionismo, aunque continuó permitiendo la exclusión electoral de las mujeres. Algunas sufragistas apoyaron la reforma como avance hacia la igualdad; otras consideraron inaceptable que se reconociera el sufragio masculino sin incluir a las mujeres. La enmienda tampoco impidió que posteriormente se desarrollaran mecanismos para dificultar el voto de la población negra."],
      actualizacion: [
        { titulo: "Las primeras elecciones democráticas de Sudáfrica", periodo: "1994",
          texto: ["Tras décadas de apartheid, Sudáfrica celebró elecciones nacionales plenamente democráticas en las que pudieron participar ciudadanos de todas las razas. Nelson Mandela se convirtió en presidente. La igualdad política no eliminó automáticamente las desigualdades económicas y sociales heredadas del apartheid. Ambos acontecimientos muestran que el voto es una herramienta fundamental, aunque no garantiza por sí solo la igualdad efectiva."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Las+primeras+elecciones+democr%C3%A1ticas+de+Sud%C3%A1frica" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Fifteenth+Amendment+suffrage" },
      wiki: ["Fifteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Fifteenth Amendment to the United States Constitution", url: "https://en.wikipedia.org/wiki/Fifteenth_Amendment_to_the_United_States_Constitution" }]
    },
    {
      id: "sojourner-truth", n: 3, titulo_es: "Sojourner Truth",
      era: "temprana", fecha: {anio: 1851, texto: "1851"}, estado: "verificada",
      ampliacion: ["Nació esclavizada en Nueva York y escapó de la esclavitud en 1826. Se convirtió en activista abolicionista y defensora de los derechos de las mujeres. En 1851 pronunció un discurso en Akron, Ohio, conocido posteriormente como <em>¿Acaso no soy una mujer?</em> Cuestionó la idea de que las mujeres fueran seres frágiles necesitados de protección masculina mediante su experiencia como mujer negra que había realizado trabajos físicamente exigentes. La experiencia de las mujeres blancas acomodadas no representaba a todas. La versión más conocida del discurso fue publicada años después y no reproduce necesariamente sus palabras exactas."],
      actualizacion: [
        { titulo: "Angela Davis y el feminismo antirracista", periodo: "1970–actualidad",
          texto: ["Angela Davis ha denunciado las relaciones entre racismo, discriminación sexual y explotación económica. Su libro <em>Mujeres, raza y clase</em> (1981) cuestionó las interpretaciones del feminismo que ignoraban las experiencias de las mujeres negras y trabajadoras. Ambas representan una tradición emancipadora que considera insuficiente combatir una forma de discriminación mientras se ignoran las demás."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Angela+Davis+y+el+feminismo+antirracista" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Sojourner+Truth+suffrage" },
      wiki: ["Sojourner Truth"],
      fuentes: [{ texto: "Wikipedia: Sojourner Truth", url: "https://en.wikipedia.org/wiki/Sojourner_Truth" }]
    },
    {
      id: "anna-dickinson", n: 4, titulo_es: "Anna Dickinson",
      era: "temprana", fecha: {anio: 1863, texto: "1863–1864", aprox: true}, estado: "verificada",
      ampliacion: ["Joven oradora estadounidense que destacó por sus discursos contra la esclavitud y a favor de los derechos de las mujeres. Durante la Guerra de Secesión intervino en campañas políticas y defendió la abolición. En 1864 pronunció un discurso ante una audiencia del Congreso estadounidense, en un acto al que asistieron importantes representantes políticos. Su capacidad oratoria desafiaba la idea de que las mujeres carecían de preparación para intervenir en los grandes debates nacionales."],
      actualizacion: [
        { titulo: "Emilia Pardo Bazán", periodo: "1851–1921",
          texto: ["La escritora española defendió la educación femenina y denunció que la formación de las mujeres estaba destinada a satisfacer las expectativas masculinas. Encontró resistencia a su incorporación a la Real Academia Española. En 1892 intervino en el Congreso Pedagógico Hispano-Portugués-Americano defendiendo la educación femenina. Ambas desafiaron la exclusión de las mujeres de los espacios intelectuales y públicos. Pardo Bazán procedía de una tradición católica y conservadora en otros aspectos, aunque defendía posiciones avanzadas en educación."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Emilia+Pardo+Baz%C3%A1n" },
        { titulo: "Malala Yousafzai y su discurso ante Naciones Unidas", periodo: "2013",
          texto: ["Malala se convirtió siendo adolescente en activista internacional por el derecho de las niñas a recibir educación. En 2013 pronunció un discurso ante Naciones Unidas y en 2014 recibió el Nobel de la Paz. Ambas accedieron siendo muy jóvenes a espacios de enorme relevancia política para defender los derechos de colectivos históricamente excluidos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Malala+Yousafzai+y+su+discurso+ante+Naciones+Unidas" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Anna+Dickinson+suffrage" },
      wiki: ["Anna Elizabeth Dickinson"],
      fuentes: [{ texto: "Wikipedia: Anna Elizabeth Dickinson", url: "https://en.wikipedia.org/wiki/Anna_Elizabeth_Dickinson" }]
    },
    {
      id: "las-mujeres-votan", n: 5, titulo_es: "Las mujeres votan",
      era: "temprana", fecha: {anio: 1868, texto: "1868"}, estado: "verificada",
      ampliacion: ["En Vineland, Nueva Jersey, un grupo de mujeres organizó una votación simbólica durante las elecciones presidenciales de 1868. Aunque sus papeletas no tenían validez oficial, pretendían demostrar que estaban capacitadas para participar en política. Estas acciones cuestionaban la legitimidad de unas elecciones que excluían aproximadamente a la mitad de la población. El sufragismo desarrollaba actos simbólicos destinados a anticipar la sociedad que pretendía construir."],
      actualizacion: [
        { titulo: "Las mujeres españolas votan en las elecciones generales de 1933",
          texto: ["El 19 de noviembre de 1933 las españolas participaron por primera vez en unas elecciones generales en igualdad de condiciones electorales con los hombres. La Constitución republicana de 1931 había reconocido ese derecho. Clara Campoamor defendió que los derechos democráticos no podían depender de las preferencias políticas atribuidas a sus titulares. Aquellas mujeres depositando sus papeletas materializaron lo que las sufragistas estadounidenses habían escenificado décadas antes."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Las+mujeres+espa%C3%B1olas+votan+en+las+elecciones+generales+de+1933" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Las+mujeres+votan+suffrage" },
      wiki: ["Timeline of women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "frances-harper", n: 6, titulo_es: "Frances Harper",
      era: "temprana", fecha: {anio: 1866, texto: "1866–1890", aprox: true}, estado: "verificada",
      ampliacion: ["Frances Ellen Watkins Harper fue escritora, poeta, abolicionista y sufragista afroamericana. Defendió que la emancipación debía incorporar la lucha contra la discriminación racial y la pobreza. En 1866 intervino en la Convención Nacional sobre los Derechos de la Mujer, denunciando que las experiencias de las mujeres negras eran frecuentemente ignoradas. Apoyó la XV Enmienda pese a que las mujeres continuaban excluidas. Su trayectoria representa la búsqueda de alianzas entre movimientos emancipadores."],
      actualizacion: [
        { titulo: "Carmen de Burgos, Colombine", periodo: "1867–1932",
          texto: ["La escritora y periodista almeriense utilizó artículos y novelas para denunciar la desigualdad jurídica, defender el divorcio y promover el sufragio femenino. En 1921 participó en una movilización sufragista ante el Congreso. Su libro <em>La mujer moderna y sus derechos</em> (1927) expone sus reivindicaciones. Tanto Harper como Colombine utilizaron la palabra escrita para visibilizar injusticias normalizadas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Carmen+de+Burgos%2C+Colombine" },
        { titulo: "Maya Angelou y la literatura como instrumento de emancipación", periodo: "1960–2014",
          texto: ["Escritora, poeta y activista estadounidense comprometida con los derechos civiles, abordó el racismo, la violencia sexual, la identidad femenina y las dificultades de las mujeres afroamericanas. Colaboró con Martin Luther King y Malcolm X. Ambas utilizaron la literatura y la intervención pública para visibilizar experiencias de discriminación frecuentemente ignoradas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Maya+Angelou+y+la+literatura+como+instrumento+de+emancipaci%C3%B3n" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Frances+Harper+suffrage" },
      wiki: ["Frances Harper"],
      fuentes: [{ texto: "Wikipedia: Frances Harper", url: "https://en.wikipedia.org/wiki/Frances_Harper" }]
    },
    {
      id: "lucy-stone", n: 7, titulo_es: "Lucy Stone",
      era: "temprana", fecha: {anio: 1850, texto: "1850–1893", aprox: true}, estado: "verificada",
      ampliacion: ["Abolicionista y sufragista, pionera en el acceso femenino a la educación universitaria. Al casarse con Henry Blackwell en 1855, ambos denunciaron las leyes que otorgaban al marido superioridad jurídica. Conservó su apellido de nacimiento. Apoyó la XV Enmienda y participó en la fundación de la American Woman Suffrage Association en 1869. Defendía una estrategia gradualista de reformas sucesivas."],
      actualizacion: [
        { titulo: "Concepción Arenal", periodo: "1820–1893",
          texto: ["La intelectual y reformadora española denunció la exclusión educativa y profesional de las mujeres. En <em>La mujer del porvenir</em> (1869) cuestionó los argumentos que pretendían justificar científicamente la inferioridad femenina. También defendió la reforma penitenciaria y la dignidad de las personas desfavorecidas. Ambas apostaron por la educación y la reforma social, aunque Arenal no desarrolló una campaña sufragista equivalente."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Concepci%C3%B3n+Arenal" },
        { titulo: "Ruth Bader Ginsburg y la conquista gradual de la igualdad jurídica", periodo: "1970–2020",
          texto: ["Antes de convertirse en magistrada del Tribunal Supremo, Ginsburg desarrolló una estrategia jurídica para eliminar progresivamente las leyes discriminatorias por sexo. Seleccionaba casos para establecer precedentes. Ambas combinaron objetivos ambiciosos con una estrategia reformista y gradual. La película <em>Una cuestión de género</em> (2018) recrea parte de la trayectoria de Ginsburg."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Ruth+Bader+Ginsburg+y+la+conquista+gradual+de+la+igualdad+jur%C3%ADdica" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Lucy+Stone+suffrage" },
      wiki: ["Lucy Stone"],
      fuentes: [{ texto: "Wikipedia: Lucy Stone", url: "https://en.wikipedia.org/wiki/Lucy_Stone" }]
    },
    {
      id: "frances-willard", n: 8, titulo_es: "Frances Willard",
      era: "temprana", fecha: {anio: 1879, texto: "1879–1898", aprox: true}, estado: "verificada",
      ampliacion: ["Presidenta de la Woman’s Christian Temperance Union, relacionaba el abuso de alcohol con pobreza, violencia doméstica e inseguridad económica familiar. Defendió el sufragio como herramienta de protección política frente a estos problemas. Incorporó al movimiento a numerosas mujeres religiosas y tradicionales. Su trayectoria presenta contradicciones: Ida B. Wells criticó algunas de sus declaraciones raciales y su actitud ante los linchamientos."],
      actualizacion: [
        { titulo: "Mary Whitehouse y el activismo moral cristiano", periodo: "1964–1990",
          texto: ["La activista británica organizó campañas contra contenidos televisivos que consideraba perjudiciales para las familias. Sus posiciones eran socialmente conservadoras y religiosas. Aunque no representa un equivalente feminista de Willard, ambas muestran cómo mujeres de ambientes religiosos pueden organizarse y adquirir influencia política. La diferencia fundamental es que Willard utilizó esa movilización para ampliar los derechos políticos femeninos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Mary+Whitehouse+y+el+activismo+moral+cristiano" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Frances+Willard+suffrage" },
      wiki: ["Frances Willard"],
      fuentes: [{ texto: "Wikipedia: Frances Willard", url: "https://en.wikipedia.org/wiki/Frances_Willard" }]
    },
    {
      id: "reconstruccion", n: 9, titulo_es: "Reconstrucción",
      era: "temprana", fecha: {anio: 1865, texto: "1865–1877", aprox: true}, estado: "contexto",
      ampliacion: ["Tras la Guerra de Secesión, Estados Unidos inició la Reconstrucción. Se abolió constitucionalmente la esclavitud, se amplió la ciudadanía y se reconocieron nuevos derechos políticos a la población negra. Las sufragistas vieron una oportunidad extraordinaria para reclamar la igualdad política. Aunque no consiguieron inmediatamente su objetivo, el debate sobre la ciudadanía abrió nuevas posibilidades."],
      actualizacion: [
        { titulo: "La Transición española", periodo: "1975–1978",
          texto: ["La desaparición de la dictadura permitió replantear las instituciones y normas sociales. Las feministas reivindicaron igualdad jurídica, despenalización de anticonceptivos, eliminación de normas discriminatorias y libertad sexual. La Constitución de 1978 estableció la igualdad ante la ley sin discriminación por sexo. Ambos periodos representan oportunidades excepcionales para ampliar derechos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+Transici%C3%B3n+espa%C3%B1ola" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Reconstrucci%C3%B3n+suffrage" },
      wiki: ["Reconstruction era"],
      fuentes: [{ texto: "Wikipedia: Reconstruction era", url: "https://en.wikipedia.org/wiki/Reconstruction_era" }]
    },
    {
      id: "convencion-nacional-sobre-los-derechos-de-la-mujer", n: 10, titulo_es: "Convención Nacional sobre los Derechos de la Mujer",
      era: "temprana", fecha: {anio: 1850, texto: "1850"}, estado: "verificada",
      ampliacion: ["En octubre de 1850 se celebró en Worcester, Massachusetts, la primera Convención Nacional sobre los Derechos de la Mujer. Aspiraba a coordinar el movimiento a escala nacional. Se debatieron sufragio, educación, empleo, propiedad e igualdad jurídica. Las sucesivas convenciones permitieron establecer redes, compartir estrategias y dar continuidad a las reivindicaciones."],
      actualizacion: [
        { titulo: "La Conferencia Mundial sobre la Mujer de Pekín", periodo: "1995",
          texto: ["Naciones Unidas organizó la IV Conferencia Mundial sobre la Mujer. Representantes de 189 gobiernos adoptaron una plataforma de acción para combatir la discriminación. Hillary Clinton defendió que los derechos de las mujeres son derechos humanos. Ambos encuentros muestran la importancia de coordinar movimientos y convertir problemas dispersos en compromisos colectivos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+Conferencia+Mundial+sobre+la+Mujer+de+Pek%C3%ADn" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Convenci%C3%B3n+Nacional+sobre+los+Derechos+de+la+Mujer+suffrage" },
      wiki: ["National Women's Rights Convention"],
      fuentes: [{ texto: "Wikipedia: National Women's Rights Convention", url: "https://en.wikipedia.org/wiki/National_Women's_Rights_Convention" }]
    },
    {
      id: "frederick-douglass", n: 11, titulo_es: "Frederick Douglass",
      era: "temprana", fecha: {anio: 1848, texto: "1848–1895", aprox: true}, estado: "verificada",
      ampliacion: ["Nació esclavizado y escapó en 1838. Fue uno de los principales intelectuales abolicionistas. Participó en Seneca Falls en 1848 y defendió incluir el sufragio femenino entre sus reivindicaciones. Utilizó su prestigio como orador y periodista para apoyar los derechos de las mujeres. Aunque discrepó con algunas sufragistas sobre la prioridad de la XV Enmienda, continuó defendiendo el voto femenino."],
      actualizacion: [
        { titulo: "Nelson Mandela y la igualdad democrática", periodo: "1994",
          texto: ["Mandela dedicó buena parte de su vida a combatir la segregación racial sudafricana. Durante la transición democrática defendió también la incorporación de las mujeres a la vida política. La Constitución sudafricana de 1996 prohibió la discriminación por motivos como raza, sexo y orientación sexual. Ambos dirigentes antirracistas reconocieron que la emancipación de sus colectivos debía formar parte de una transformación democrática más amplia."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Nelson+Mandela+y+la+igualdad+democr%C3%A1tica" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Frederick+Douglass+suffrage" },
      wiki: ["Frederick Douglass"],
      fuentes: [{ texto: "Wikipedia: Frederick Douglass", url: "https://en.wikipedia.org/wiki/Frederick_Douglass" }]
    },
    {
      id: "peticion-al-congreso", n: 12, titulo_es: "Petición al Congreso",
      era: "temprana", fecha: {anio: 1866, texto: "1866"}, estado: "verificada",
      ampliacion: ["Durante los debates sobre las reformas constitucionales posteriores a la guerra, las sufragistas presentaron peticiones al Congreso reclamando el sufragio universal. Pretendían impedir que la ampliación de derechos políticos siguiera excluyendo a las mujeres. Las peticiones permitían intervenir indirectamente en las instituciones a quienes no podían elegir representantes y demostrar un respaldo social organizado."],
      actualizacion: [
        { titulo: "La iniciativa legislativa popular para regularizar a inmigrantes en España", periodo: "2024",
          texto: ["En abril de 2024 el Congreso aprobó la toma en consideración de una iniciativa de regularización extraordinaria que reunió más de 600.000 firmas. Muchos beneficiarios no podían votar en las elecciones generales. En ambos casos la movilización y la recogida de firmas trasladaron al Parlamento reivindicaciones de colectivos sin plena representación política."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+iniciativa+legislativa+popular+para+regularizar+a+inmigrantes+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Petici%C3%B3n+al+Congreso+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "mujeres-pioneras", n: 13, titulo_es: "Mujeres pioneras",
      era: "temprana", fecha: {anio: 1869, texto: "1869–1896", aprox: true}, estado: "contexto",
      ampliacion: ["Wyoming reconoció el voto femenino en 1869. Utah, Colorado e Idaho siguieron progresivamente su ejemplo. Las motivaciones fueron diversas: convicciones igualitarias, intereses políticos y deseo de atraer población. La experiencia demostró que la participación electoral femenina no provocaba el desorden anunciado por sus adversarios. Los territorios pioneros sirvieron como ejemplos prácticos para defender la extensión nacional del voto."],
      actualizacion: [
        { titulo: "Islandia y la movilización femenina de 1975",
          texto: ["El 24 de octubre de 1975 una movilización de mujeres islandesas paralizó buena parte de la actividad laboral y doméstica para demostrar la importancia económica y social de su trabajo. En 1980 Vigdís Finnbogadóttir fue elegida presidenta, la primera mujer elegida democráticamente como jefa de Estado de una república. Como los territorios pioneros estadounidenses, Islandia ofreció un ejemplo práctico a otros movimientos feministas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Islandia+y+la+movilizaci%C3%B3n+femenina+de+1975" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Mujeres+pioneras+suffrage" },
      wiki: ["Esther Hobart Morris", "Women's suffrage in the United States"],
      fuentes: [{ texto: "Wikipedia: Esther Hobart Morris", url: "https://en.wikipedia.org/wiki/Esther_Hobart_Morris" }]
    },
    {
      id: "derechos-de-propiedad-de-las-mujeres", n: 14, titulo_es: "Derechos de propiedad de las mujeres",
      era: "temprana", fecha: {anio: 1848, texto: "1848"}, estado: "verificada",
      ampliacion: ["Las mujeres casadas tenían importantes limitaciones para controlar bienes e ingresos. Activistas como Ernestine Rose reclamaron reformas para administrar sus propiedades independientemente de sus maridos. Nueva York aprobó una importante ley en 1848 y amplió posteriormente estos derechos. La independencia económica era fundamental para la libertad personal: sin controlar recursos era mucho más difícil abandonar un matrimonio perjudicial o desarrollar un proyecto independiente."],
      actualizacion: [
        { titulo: "La eliminación del permiso marital en España", periodo: "1975",
          texto: ["La Ley 14/1975 eliminó el permiso marital y reformó aspectos importantes de la capacidad jurídica de las mujeres casadas. Una figura fundamental fue María Telo (1915-2014), jurista feminista que dedicó buena parte de su trayectoria a eliminar la discriminación jurídica. Tanto las sufragistas estadounidenses como las juristas españolas combatieron un sistema que convertía el matrimonio en una pérdida de autonomía económica y personal."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+eliminaci%C3%B3n+del+permiso+marital+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Derechos+de+propiedad+de+las+mujeres+suffrage" },
      wiki: ["Ernestine Rose"],
      fuentes: [{ texto: "Wikipedia: Ernestine Rose", url: "https://en.wikipedia.org/wiki/Ernestine_Rose" }]
    },
    {
      id: "vindicacion-de-los-derechos-de-la-mujer", n: 15, titulo_es: "Vindicación de los derechos de la mujer",
      era: "temprana", fecha: {anio: 1792, texto: "1792"}, estado: "verificada",
      ampliacion: ["Mary Wollstonecraft publicó una obra fundamental del pensamiento feminista. Cuestionaba que las mujeres fueran naturalmente inferiores y consideraba que muchas diferencias eran consecuencia de una educación que las preparaba para agradar a los hombres y depender de ellos. Defendió su acceso a la educación y autonomía. Su obra proporcionó fundamentos intelectuales al sufragismo posterior."],
      actualizacion: [
        { titulo: "Simone de Beauvoir y El segundo sexo", periodo: "1949",
          texto: ["La filósofa francesa publicó una de las obras más influyentes del feminismo contemporáneo. Su afirmación «No se nace mujer: se llega a serlo» cuestionaba que los papeles tradicionalmente asignados a las mujeres fueran una consecuencia inevitable de la biología. Ambas escritoras analizaron cómo la educación y las estructuras sociales condicionaban las posibilidades vitales de las mujeres."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Simone+de+Beauvoir+y+El+segundo+sexo" },
        { titulo: "Betty Friedan y La mística de la feminidad", periodo: "1963",
          texto: ["Friedan analizó el malestar de mujeres estadounidenses que, pese a cierta comodidad económica, sentían sus vidas limitadas al matrimonio, maternidad y tareas domésticas. Su libro contribuyó a la segunda ola feminista y a la fundación de NOW en 1966. Ambas cuestionaron que las aspiraciones tradicionales fueran inevitables y denunciaron cómo la educación y las expectativas sociales condicionaban el desarrollo personal. Sus libros, separados por 171 años, fundamentaron dos grandes etapas del feminismo."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Betty+Friedan+y+La+m%C3%ADstica+de+la+feminidad" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Vindicaci%C3%B3n+de+los+derechos+de+la+mujer+suffrage" },
      wiki: ["A Vindication of the Rights of Woman", "Mary Wollstonecraft"],
      fuentes: [{ texto: "Wikipedia: A Vindication of the Rights of Woman", url: "https://en.wikipedia.org/wiki/A_Vindication_of_the_Rights_of_Woman" }, { texto: "Wikipedia: Mary Wollstonecraft", url: "https://en.wikipedia.org/wiki/Mary_Wollstonecraft" }]
    },
    {
      id: "victoria-de-la-union", n: 16, titulo_es: "Victoria de la Unión",
      era: "temprana", fecha: {anio: 1865, texto: "1865"}, estado: "contexto",
      ampliacion: ["La victoria de la Unión sobre la Confederación permitió consolidar la abolición de la esclavitud y abrió profundas reformas constitucionales. Muchas sufragistas habían concentrado sus esfuerzos en la causa abolicionista. El final de la guerra permitió recuperar las campañas por los derechos de las mujeres. Esperaban que la derrota de un sistema de desigualdad racial facilitara la igualdad política entre sexos, pero comprobaron que eliminar una opresión no elimina necesariamente las demás."],
      actualizacion: [
        { titulo: "La Revolución de los Claveles en Portugal", periodo: "1974",
          texto: ["El 25 de abril de 1974 terminó la dictadura portuguesa. Se abrió un periodo de transformaciones políticas, sociales y jurídicas. Las mujeres avanzaron hacia la igualdad electoral, laboral y matrimonial; la Constitución de 1976 y las reformas civiles consolidaron avances. La derrota de un sistema político puede abrir oportunidades para movimientos emancipadores, aunque no garantiza automáticamente la igualdad."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+Revoluci%C3%B3n+de+los+Claveles+en+Portugal" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Victoria+de+la+Uni%C3%B3n+suffrage" },
      wiki: ["Battle of Appomattox Court House"],
      fuentes: [{ texto: "Wikipedia: Battle of Appomattox Court House", url: "https://en.wikipedia.org/wiki/Battle_of_Appomattox_Court_House" }]
    },
    {
      id: "el-procesamiento-de-susan-b-anthony", n: 17, titulo_es: "El procesamiento de Susan B. Anthony",
      era: "temprana", fecha: {anio: 1872, texto: "1872–1873", aprox: true}, estado: "verificada",
      ampliacion: ["En noviembre de 1872 Anthony consiguió registrarse y votar en las elecciones presidenciales pese a la prohibición en Nueva York. Argumentaba que la XIV Enmienda le reconocía como ciudadana y le otorgaba el derecho a votar. Fue detenida y procesada en 1873. El juez ordenó al jurado emitir un veredicto de culpabilidad e impuso una multa de 100 dólares que se negó a pagar. El juicio se convirtió en una plataforma de denuncia."],
      actualizacion: [
        { titulo: "Clara Campoamor y el sufragio femenino español", periodo: "1931",
          texto: ["Campoamor defendió ante las Cortes Constituyentes de la Segunda República la igualdad electoral. Se enfrentó incluso a sectores progresistas que temían que el voto femenino favoreciera a las fuerzas conservadoras. Victoria Kent defendió su aplazamiento. Campoamor sostuvo que un derecho democrático no podía condicionarse al comportamiento electoral esperado. Aunque Anthony utilizó la desobediencia civil y Campoamor la vía parlamentaria, ambas rechazaban una ciudadanía femenina incompleta."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Clara+Campoamor+y+el+sufragio+femenino+espa%C3%B1ol" },
        { titulo: "Loujain al-Hathloul y el derecho de las mujeres saudíes a conducir", periodo: "2014–2021",
          texto: ["En 2014 fue detenida al intentar entrar conduciendo en Arabia Saudí desde Emiratos Árabes Unidos. En 2018, poco antes de eliminarse la prohibición, volvió a ser detenida en una campaña represiva contra activistas. Fue condenada en 2020 y liberada condicionalmente en 2021. Ambas utilizaron la desobediencia civil: ejercieron públicamente una actividad permitida a los hombres pero prohibida a ellas, actuando como si ya tuvieran ese derecho."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Loujain+al-Hathloul+y+el+derecho+de+las+mujeres+saud%C3%ADes+a+conducir" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+procesamiento+de+Susan+B.+Anthony+suffrage" },
      wiki: ["United States v. Susan B. Anthony"],
      fuentes: [{ texto: "Wikipedia: United States v. Susan B. Anthony", url: "https://en.wikipedia.org/wiki/United_States_v._Susan_B._Anthony" }]
    },
    {
      id: "the-union-signal", n: 18, titulo: "The Union Signal", titulo_es: "The Union Signal",
      era: "temprana", fecha: {anio: 1883, texto: "1883"}, estado: "verificada",
      ampliacion: ["Comenzó a publicarse en 1883 como órgano de la Woman’s Christian Temperance Union. Difundía información sobre alcoholismo, derechos de las mujeres, reformas sociales y sufragio. Permitía compartir experiencias y coordinar campañas. En una época de prensa predominantemente masculina, un medio propio permitía establecer prioridades sin intermediarios. Contribuyó a extender el sufragismo entre sectores religiosos inicialmente no identificados con el feminismo."],
      actualizacion: [
        { titulo: "Lidia Falcón y la revista Vindicación Feminista", periodo: "1976–1979",
          texto: ["En 1976 Lidia Falcón y Carmen Alcalde impulsaron una de las publicaciones más representativas del feminismo español durante la Transición. Abordaba el aborto, la violencia contra las mujeres, la sexualidad, la discriminación laboral y la dependencia económica. Aunque <em>The Union Signal</em> tenía una orientación cristiana y <em>Vindicación Feminista</em> una orientación feminista radical y de izquierdas, ambas proporcionaron a las mujeres un medio propio para intervenir en el debate público."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Lidia+Falc%C3%B3n+y+la+revista+Vindicaci%C3%B3n+Feminista" },
        { titulo: "La revista Ms. y Gloria Steinem", periodo: "1971–actualidad",
          texto: ["A principios de los setenta Steinem y otras periodistas impulsaron <em>Ms.</em>, una de las publicaciones feministas más influyentes de Estados Unidos. Abordó violencia doméstica, aborto, discriminación laboral y desigualdad económica, conectando activistas y difundiendo campañas. Aunque las orientaciones culturales y religiosas eran distintas, ambas publicaciones proporcionaron a las mujeres un medio propio para intervenir en el debate público. La emancipación requiere también capacidad de producir y difundir información."],
          imagenes: "https://www.google.com/search?tbm=isch&q=La+revista+Ms.+y+Gloria+Steinem" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=The+Union+Signal+suffrage" },
      wiki: ["Woman's Christian Temperance Union"],
      fuentes: [{ texto: "Wikipedia: Woman's Christian Temperance Union", url: "https://en.wikipedia.org/wiki/Woman's_Christian_Temperance_Union" }]
    },

    /* ───────────────────────── ERA MEDIA ───────────────────────── */
    {
      id: "debatan-con-nosotras-cobardes", n: 19, titulo: "Debate Us, You Cowards!", titulo_es: "¡Debatan con nosotras, cobardes!",
      era: "media", fecha: {anio: 1900, texto: "Hacia 1900–1915", aprox: true}, estado: "contexto",
      ampliacion: ["Las sufragistas desafiaban públicamente a sus adversarios a debatir sobre el derecho al voto. Pretendían demostrar su preparación intelectual y cuestionar racionalmente los argumentos antisufragistas. Resultaba contradictorio negarles capacidad política y, al mismo tiempo, impedirles defender sus argumentos en igualdad de condiciones. Los debates eran también una herramienta de propaganda."],
      actualizacion: [
        { titulo: "El 8M en España", periodo: "2018",
          texto: ["La huelga feminista situó en el debate público la brecha salarial, la violencia sexual, los cuidados y la discriminación laboral. Ambos movimientos obligaron a la sociedad a pronunciarse sobre problemas que anteriormente podía ignorar."],
          imagenes: "https://www.google.com/search?tbm=isch&q=El+8M+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Debate+Us%2C+You+Cowards%21+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "ida-b-wells-barnett", n: 20, titulo_es: "Ida B. Wells-Barnett",
      era: "media", fecha: {anio: 1892, texto: "1892–1913", aprox: true}, estado: "verificada",
      ampliacion: ["Periodista afroamericana, sufragista y activista contra los linchamientos racistas. Investigó estos crímenes y desmontó sus justificaciones. En 1913 fundó el Alpha Suffrage Club de Chicago y, durante la marcha sufragista de Washington, se resistió a desfilar separada de las mujeres blancas. Su trayectoria reveló las contradicciones raciales del propio sufragismo."],
      actualizacion: [
        { titulo: "Tarana Burke y MeToo", periodo: "2006–actualidad",
          texto: ["Burke comenzó a utilizar Me Too en 2006 para apoyar a víctimas de violencia sexual, especialmente jóvenes de comunidades desfavorecidas. En 2017 las denuncias contra Harvey Weinstein dieron repercusión internacional al movimiento. Ambas representan un feminismo que evita relegar las experiencias de las mujeres negras y desfavorecidas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Tarana+Burke+y+MeToo" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Ida+B.+Wells-Barnett+suffrage" },
      wiki: ["Ida B. Wells"],
      fuentes: [{ texto: "Wikipedia: Ida B. Wells", url: "https://en.wikipedia.org/wiki/Ida_B._Wells" }]
    },
    {
      id: "jeannette-rankin", n: 21, titulo_es: "Jeannette Rankin",
      era: "media", fecha: {anio: 1916, texto: "1916–1917", aprox: true}, estado: "verificada",
      ampliacion: ["Elegida en Montana en 1916, fue la primera mujer en el Congreso estadounidense, antes del reconocimiento nacional del sufragio femenino. Republicana, reformista y pacifista, votó contra la entrada de Estados Unidos en la Primera Guerra Mundial en 1917 y fue la única integrante del Congreso que votó contra la declaración de guerra a Japón en 1941."],
      actualizacion: [
        { titulo: "Petra Kelly (1983) e Irene Montero (2020–2023)",
          texto: ["Petra Kelly, fundadora de Los Verdes alemanes, llevó al Parlamento federal reivindicaciones feministas, ecologistas y pacifistas en 1983. Irene Montero, ministra de Igualdad entre 2020 y 2023, vinculó el feminismo con la cultura de paz y defendió soluciones diplomáticas tras la invasión rusa de Ucrania en 2022. El paralelismo es la defensa institucional del pacifismo, aunque Rankin mantuvo una oposición especialmente radical a la participación militar de su país. Kelly es el referente más cercano en ese aspecto."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Petra+Kelly+e+Irene+Montero" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Jeannette+Rankin+suffrage" },
      wiki: ["Jeannette Rankin"],
      fuentes: [{ texto: "Wikipedia: Jeannette Rankin", url: "https://en.wikipedia.org/wiki/Jeannette_Rankin" }]
    },
    {
      id: "alice-paul-y-lucy-burns", n: 22, titulo_es: "Alice Paul y Lucy Burns",
      era: "media", fecha: {anio: 1913, texto: "1913–1917", aprox: true}, estado: "verificada",
      ampliacion: ["Conocieron en Gran Bretaña las tácticas de las sufragistas británicas e introdujeron métodos más combativos en Estados Unidos. Organizaron manifestaciones, concentraciones frente a la Casa Blanca y desobediencia civil. Fueron encarceladas y participaron en huelgas de hambre. En 1916 impulsaron el National Woman’s Party para conseguir una enmienda federal."],
      actualizacion: [
        { titulo: "Femen", periodo: "2008–actualidad",
          texto: ["Nacido en Ucrania, Femen adquirió notoriedad mediante protestas de gran repercusión mediática. En España realizó acciones contra las restricciones al aborto. Aunque los métodos y objetivos no son idénticos, ambos movimientos consideraban insuficiente la negociación convencional. ¿Hasta qué punto es necesario incomodar a la sociedad para ser escuchadas?"],
          imagenes: "https://www.google.com/search?tbm=isch&q=Femen" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Alice+Paul+y+Lucy+Burns+suffrage" },
      wiki: ["Alice Paul", "Lucy Burns"],
      fuentes: [{ texto: "Wikipedia: Alice Paul", url: "https://en.wikipedia.org/wiki/Alice_Paul" }, { texto: "Wikipedia: Lucy Burns", url: "https://en.wikipedia.org/wiki/Lucy_Burns" }]
    },
    {
      id: "el-movimiento-de-los-clubs-de-mujeres", n: 23, titulo_es: "El movimiento de los clubs de mujeres",
      era: "media", fecha: {anio: 1890, texto: "Hacia 1890–1915", aprox: true}, estado: "contexto",
      ampliacion: ["Los clubs de mujeres desarrollaban actividades educativas, culturales, benéficas y sociales. En 1896 nació la Asociación Nacional de Mujeres de Color, con el lema <em>Lifting as We Climb</em>. Estos espacios permitieron adquirir experiencia organizativa, coordinar campañas y extender el sufragismo más allá de los círculos intelectuales."],
      actualizacion: [
        { titulo: "Asociaciones de mujeres rurales en España", periodo: "1980–actualidad",
          texto: ["Organizaciones como FADEMUR han impulsado la formación, la independencia económica y el reconocimiento del trabajo femenino rural, incluida la titularidad compartida de explotaciones agrarias. Ambos casos muestran cómo las asociaciones se convierten en instrumentos de emancipación."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Asociaciones+de+mujeres+rurales+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+movimiento+de+los+clubs+de+mujeres+suffrage" },
      wiki: ["National Association of Colored Women's Clubs", "General Federation of Women's Clubs"],
      fuentes: [{ texto: "Wikipedia: National Association of Colored Women's Clubs", url: "https://en.wikipedia.org/wiki/National_Association_of_Colored_Women's_Clubs" }, { texto: "Wikipedia: General Federation of Women's Clubs", url: "https://en.wikipedia.org/wiki/General_Federation_of_Women's_Clubs" }]
    },
    {
      id: "emmeline-pankhurst", n: 24, titulo_es: "Emmeline Pankhurst",
      era: "media", fecha: {anio: 1903, texto: "1903–1914", aprox: true}, estado: "verificada",
      ampliacion: ["Fundó en 1903 la Women’s Social and Political Union británica, cuyo lema era «Hechos, no palabras». Sus integrantes recurrieron a manifestaciones, interrupciones de actos políticos, daños contra propiedades y huelgas de hambre. Sus métodos dividieron al sufragismo e influyeron en Alice Paul y Lucy Burns. Pankhurst evolucionó desde ambientes reformistas y socialistas hacia posiciones conservadoras y nacionalistas."],
      actualizacion: [
        { titulo: "Nawal El Saadawi", periodo: "1970–2021",
          texto: ["La médica y escritora egipcia denunció la mutilación genital femenina, la subordinación de las mujeres y las interpretaciones religiosas que justificaban la desigualdad. Fue encarcelada en 1981. Ambas desafiaron a las autoridades, aunque no compartieron toda su evolución ideológica ni sus métodos. Referencia cinematográfica: <em>Sufragistas</em> (2015), con Meryl Streep como Pankhurst."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Nawal+El+Saadawi" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Emmeline+Pankhurst+suffrage" },
      wiki: ["Emmeline Pankhurst"],
      fuentes: [{ texto: "Wikipedia: Emmeline Pankhurst", url: "https://en.wikipedia.org/wiki/Emmeline_Pankhurst" }]
    },
    {
      id: "maria-de-lopez", n: 25, titulo_es: "María de López",
      era: "media", fecha: {anio: 1911, texto: "1911–1913", aprox: true}, estado: "verificada",
      ampliacion: ["Educadora y sufragista estadounidense de origen mexicano, divulgó en español los argumentos a favor del voto femenino en California, que lo reconoció en 1911. Su trabajo acercó la campaña a comunidades que podían quedar excluidas por las barreras lingüísticas."],
      actualizacion: [
        { titulo: "Dolores Huerta", periodo: "1962–actualidad",
          texto: ["Cofundadora junto a César Chávez del movimiento sindical que se convertiría en United Farm Workers, defendió los derechos de trabajadores agrícolas, muchos de origen mexicano, y el feminismo. Ambas incorporaron a la población hispanohablante a movimientos de transformación social."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Dolores+Huerta" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Mar%C3%ADa+de+L%C3%B3pez+suffrage" },
      wiki: ["Women's suffrage in California"],
      fuentes: [{ texto: "Wikipedia: Women's suffrage in California", url: "https://en.wikipedia.org/wiki/Women's_suffrage_in_California" }]
    },
    {
      id: "carrie-chapman-catt", n: 26, titulo_es: "Carrie Chapman Catt",
      era: "media", fecha: {anio: 1900, texto: "1900–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Dirigente de la NAWSA, desarrolló en 1916 el <em>Winning Plan</em>, que combinaba campañas estatales y presión sobre el Congreso. Apostó por la organización y la negociación institucional frente a métodos más combativos. Su trabajo fue decisivo para la XIX Enmienda, aunque también utilizó argumentos de supremacía blanca para atraer apoyos en el sur."],
      actualizacion: [
        { titulo: "Carmen Alborch", periodo: "1993–2018",
          texto: ["Ministra de Cultura y feminista española, defendió transformar las instituciones desde dentro. Ambas representan una estrategia reformista basada en la organización y la intervención política. La comparación se refiere a sus métodos, no a las posiciones raciales de Catt."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Carmen+Alborch" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Carrie+Chapman+Catt+suffrage" },
      wiki: ["Carrie Chapman Catt"],
      fuentes: [{ texto: "Wikipedia: Carrie Chapman Catt", url: "https://en.wikipedia.org/wiki/Carrie_Chapman_Catt" }]
    },
    {
      id: "el-despertar-del-oeste", n: 27, titulo_es: "El despertar del Oeste",
      era: "media", fecha: {anio: 1915, texto: "1915"}, estado: "contexto",
      ampliacion: ["La ilustración <em>The Awakening</em> de Henry Mayer mostraba una figura femenina que simbolizaba la libertad avanzando desde el oeste hacia el este. Los estados occidentales habían sido pioneros en reconocer el sufragio. Su experiencia demostraba que el voto femenino era compatible con el funcionamiento democrático."],
      actualizacion: [
        { titulo: "Expansión del matrimonio igualitario en Europa", periodo: "2001–actualidad",
          texto: ["Países Bajos legalizó el matrimonio entre personas del mismo sexo en 2001; España y otros países europeos siguieron su ejemplo. Los avances territoriales proporcionaron argumentos y experiencias prácticas a otros movimientos. Ambos mapas permiten visualizar la expansión de los derechos civiles."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Expansi%C3%B3n+del+matrimonio+igualitario+en+Europa" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+despertar+del+Oeste+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "granjeros-por-el-sufragio", n: 28, titulo_es: "Granjeros por el sufragio",
      era: "media", fecha: {anio: 1890, texto: "Hacia 1890–1915", aprox: true}, estado: "contexto",
      ampliacion: ["El sufragismo encontró aliados en organizaciones agrícolas y movimientos populistas. Las mujeres participaban activamente en la economía de las explotaciones familiares, pese a su exclusión política. Organizaciones como la Grange facilitaron su participación asociativa y difundieron reivindicaciones igualitarias."],
      actualizacion: [
        { titulo: "Ley de titularidad compartida de explotaciones agrarias", periodo: "España, 2011",
          texto: ["Muchas mujeres trabajaban en explotaciones familiares sin figurar como titulares, lo que dificultaba el reconocimiento de sus ingresos y derechos sociales. La Ley 35/2011 reguló la titularidad compartida. Ambos casos convierten una participación económica invisible en derechos reconocidos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Ley+de+titularidad+compartida+de+explotaciones+agrarias" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Granjeros+por+el+sufragio+suffrage" },
      wiki: ["National Grange of the Order of Patrons of Husbandry"],
      fuentes: [{ texto: "Wikipedia: National Grange of the Order of Patrons of Husbandry", url: "https://en.wikipedia.org/wiki/National_Grange_of_the_Order_of_Patrons_of_Husbandry" }]
    },
    {
      id: "zitkala-sa", n: 29, titulo_es: "Zitkala-Ša",
      era: "media", fecha: {anio: 1900, texto: "1900–1924", aprox: true}, estado: "verificada",
      ampliacion: ["Escritora, música y activista yankton dakota, denunció las políticas de asimilación cultural de los niños indígenas. Defendió los derechos políticos de los pueblos originarios y la igualdad femenina. La XIX Enmienda no garantizó el voto a todas las indígenas; muchas carecían de ciudadanía. La ley de 1924 reconoció la ciudadanía indígena, aunque persistieron obstáculos electorales."],
      actualizacion: [
        { titulo: "Rigoberta Menchú", periodo: "1980–actualidad",
          texto: ["La activista guatemalteca denunció la persecución de los pueblos indígenas y recibió el Nobel de la Paz en 1992. Ambas utilizaron su identidad cultural y capacidad comunicativa para denunciar la discriminación y defender la participación política de sus comunidades."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Rigoberta+Mench%C3%BA" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Zitkala-%C5%A0a+suffrage" },
      wiki: ["Zitkala-Ša"],
      fuentes: [{ texto: "Wikipedia: Zitkala-Ša", url: "https://en.wikipedia.org/wiki/Zitkala-%C5%A0a" }]
    },
    {
      id: "helen-keller", n: 30, titulo_es: "Helen Keller",
      era: "media", fecha: {anio: 1909, texto: "1909–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Escritora que perdió la vista y el oído durante su infancia. Con ayuda de Anne Sullivan desarrolló una extraordinaria capacidad comunicativa. Fue socialista, sufragista, pacifista y defensora de los derechos laborales; ingresó en el Partido Socialista en 1909. Relacionó la pobreza y las condiciones laborales con la discapacidad."],
      actualizacion: [
        { titulo: "Rosa Luxemburgo (1912–1919) y Judith Heumann (1970–2023)",
          texto: ["Luxemburgo vinculó el sufragio femenino con la lucha de clases en su discurso de 1912. Como Keller, se opuso a la Primera Guerra Mundial y defendió el socialismo internacionalista. Judith Heumann protagonizó protestas contra la discriminación en 1977 y contribuyó al movimiento que impulsó la ley estadounidense de discapacidad de 1990. Luxemburgo ilumina la dimensión socialista de Keller; Heumann, su lucha por la autonomía. Películas: <em>El milagro de Ana Sullivan</em> (1962) y <em>Crip Camp</em> (2020)."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Rosa+Luxemburgo+y+Judith+Heumann" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Helen+Keller+suffrage" },
      wiki: ["Helen Keller"],
      fuentes: [{ texto: "Wikipedia: Helen Keller", url: "https://en.wikipedia.org/wiki/Helen_Keller" }]
    },
    {
      id: "la-estrategia-meridional", n: 31, titulo_es: "La estrategia meridional",
      era: "media", fecha: {anio: 1890, texto: "Hacia 1890–1920", aprox: true}, estado: "contexto",
      ampliacion: ["Algunas sufragistas buscaron apoyos en el sur argumentando que el voto de las mujeres blancas reforzaría el predominio electoral blanco. La estrategia planteaba una contradicción moral: ampliar derechos legitimando la discriminación de otro colectivo. No todas las sufragistas la aceptaron."],
      actualizacion: [
        { titulo: "Combahee River Collective", periodo: "1977",
          texto: ["Esta organización feminista negra denunció el racismo dentro del feminismo y el sexismo dentro de movimientos antirracistas. Su declaración de 1977 defendió una emancipación que no sacrificara los derechos de otros colectivos. Es una respuesta crítica a la estrategia histórica, no una continuación de ella."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Combahee+River+Collective" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+estrategia+meridional+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "marie-louise-bottineau-baldwin", n: 32, titulo_es: "Marie Louise Bottineau Baldwin",
      era: "media", fecha: {anio: 1913, texto: "1913–1914", aprox: true}, estado: "verificada",
      ampliacion: ["Activista y jurista indígena de ascendencia ojibwa, trabajó en la Oficina de Asuntos Indígenas y defendió los derechos de los pueblos originarios. Participó en la marcha sufragista de Washington de 1913 y obtuvo su título de Derecho en 1914. Cuestionó prejuicios sobre sexo, origen y capacidad profesional."],
      actualizacion: [
        { titulo: "Deb Haaland", periodo: "2018–2025",
          texto: ["Elegida en 2018 como una de las primeras mujeres indígenas en el Congreso, en 2021 fue la primera persona indígena en el gabinete presidencial estadounidense, como secretaria del Interior. Impulsó la investigación de abusos en antiguos internados indígenas. Ambas representan la incorporación de colectivos excluidos a las instituciones."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Deb+Haaland" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Marie+Louise+Bottineau+Baldwin+suffrage" },
      wiki: ["Marie Louise Bottineau Baldwin"],
      fuentes: [{ texto: "Wikipedia: Marie Louise Bottineau Baldwin", url: "https://en.wikipedia.org/wiki/Marie_Louise_Bottineau_Baldwin" }]
    },
    {
      id: "liga-de-igualdad-de-mujeres-autosuficientes", n: 33, titulo_es: "Liga de Igualdad de Mujeres Autosuficientes",
      era: "media", fecha: {anio: 1907, texto: "1907"}, estado: "verificada",
      ampliacion: ["Harriot Stanton Blatch fundó la Equality League of Self-Supporting Women para incorporar a las trabajadoras al sufragismo. Estableció vínculos entre sufragistas y sindicalistas. El voto podía servir para mejorar las condiciones laborales y conseguir independencia económica."],
      actualizacion: [
        { titulo: "Las Kellys", periodo: "2016–actualidad",
          texto: ["Las camareras de piso españolas se organizaron contra la precariedad, la externalización y las cargas de trabajo perjudiciales para su salud. Ambos movimientos incorporaron a las trabajadoras a la lucha colectiva, evitando reducir el feminismo a las aspiraciones de las mujeres acomodadas."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Las+Kellys" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Liga+de+Igualdad+de+Mujeres+Autosuficientes+suffrage" },
      wiki: ["Harriot Stanton Blatch"],
      fuentes: [{ texto: "Wikipedia: Harriot Stanton Blatch", url: "https://en.wikipedia.org/wiki/Harriot_Stanton_Blatch" }]
    },
    {
      id: "inez-milholland", n: 34, titulo_es: "Inez Milholland",
      era: "media", fecha: {anio: 1913, texto: "1913–1916", aprox: true}, estado: "verificada",
      ampliacion: ["Abogada, sufragista, pacifista y activista laboral. Encabezó la marcha de Washington de 1913 vestida de blanco y montada a caballo. Su imagen contradecía las caricaturas antisufragistas. En 1916 sufrió un colapso durante una gira y falleció por enfermedad a los 30 años, convirtiéndose en símbolo del movimiento."],
      actualizacion: [
        { titulo: "Marielle Franco", periodo: "2016–2018",
          texto: ["Concejala brasileña de izquierdas, feminista y defensora de los derechos humanos, denunció la violencia policial y el racismo. Su asesinato en 2018 provocó movilizaciones internacionales. Las circunstancias de sus muertes fueron distintas; el paralelismo es la transformación de una activista fallecida prematuramente en símbolo colectivo."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Marielle+Franco" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Inez+Milholland+suffrage" },
      wiki: ["Inez Milholland"],
      fuentes: [{ texto: "Wikipedia: Inez Milholland", url: "https://en.wikipedia.org/wiki/Inez_Milholland" }]
    },
    {
      id: "asociacion-nacional-para-el-sufragio-de-las-mujeres-estadounidenses", n: 35, titulo_es: "Asociación Nacional para el Sufragio de las Mujeres Estadounidenses",
      era: "media", fecha: {anio: 1890, texto: "1890"}, estado: "verificada",
      ampliacion: ["La NAWSA nació de la unión de las dos principales organizaciones sufragistas, separadas desde 1869 por discrepancias sobre la XV Enmienda y la estrategia política. La reunificación permitió concentrar recursos, coordinar campañas y contribuir decisivamente a la XIX Enmienda de 1920."],
      actualizacion: [
        { titulo: "National Organization for Women", periodo: "1966–actualidad",
          texto: ["Fundada en 1966 por activistas entre las que destacaba Betty Friedan, impulsó campañas contra la discriminación laboral, política y jurídica, por los derechos reproductivos y la Enmienda de Igualdad de Derechos. Ambas organizaciones transformaron reivindicaciones dispersas en una fuerza nacional."],
          imagenes: "https://www.google.com/search?tbm=isch&q=National+Organization+for+Women" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Asociaci%C3%B3n+Nacional+para+el+Sufragio+de+las+Mujeres+Estadounidenses+suffrage" },
      wiki: ["National American Woman Suffrage Association"],
      fuentes: [{ texto: "Wikipedia: National American Woman Suffrage Association", url: "https://en.wikipedia.org/wiki/National_American_Woman_Suffrage_Association" }]
    },

    /* ───────────────────────── ERA TARDÍA ───────────────────────── */
    {
      id: "marchas-por-el-sufragio", n: 36, titulo_es: "Marchas por el sufragio",
      era: "tardia", fecha: {anio: 1913, texto: "1913–1917", aprox: true}, estado: "verificada",
      ampliacion: ["El 3 de marzo de 1913, un día antes de la toma de posesión de Woodrow Wilson, miles de sufragistas desfilaron por Washington. La marcha, organizada principalmente por Alice Paul y Lucy Burns, consiguió gran repercusión. Muchas participantes sufrieron insultos y agresiones, mientras la protección policial resultó insuficiente. Las marchas demostraban la capacidad de movilización del sufragismo."],
      actualizacion: [
        { titulo: "8M de 2019 en España",
          texto: ["Las manifestaciones consolidaron la presencia multitudinaria del feminismo en las calles españolas. Participaron mujeres de distintas generaciones y procedencias, así como hombres. Como las marchas estadounidenses, transformaron reivindicaciones individuales en demandas colectivas visibles."],
          imagenes: "https://www.google.com/search?tbm=isch&q=8M+de+2019+en+Espa%C3%B1a" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Marchas+por+el+sufragio+suffrage" },
      wiki: ["Woman Suffrage Procession"],
      fuentes: [{ texto: "Wikipedia: Woman Suffrage Procession", url: "https://en.wikipedia.org/wiki/Woman_Suffrage_Procession" }]
    },
    {
      id: "mary-mcleod-bethune", n: 37, titulo_es: "Mary McLeod Bethune",
      era: "tardia", fecha: {anio: 1904, texto: "1904–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Hija de antiguos esclavos, nació en 1875. En 1904 fundó en Florida una escuela para niñas negras. Tras la XIX Enmienda organizó campañas de registro electoral desafiando la intimidación racista. Posteriormente asesoró a Franklin D. Roosevelt y participó en la fundación del Consejo Nacional de Mujeres Negras."],
      actualizacion: [
        { titulo: "Wangari Maathai", periodo: "1977–2011",
          texto: ["Fundó en 1977 el Movimiento Cinturón Verde, que combinaba protección ambiental, formación y autonomía económica femenina. Defendió los derechos humanos y la democratización de Kenia. Recibió el Nobel de la Paz en 2004. Ambas utilizaron la educación y la organización comunitaria para aumentar el poder político de colectivos desfavorecidos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Wangari+Maathai" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Mary+McLeod+Bethune+suffrage" },
      wiki: ["Mary McLeod Bethune"],
      fuentes: [{ texto: "Wikipedia: Mary McLeod Bethune", url: "https://en.wikipedia.org/wiki/Mary_McLeod_Bethune" }]
    },
    {
      id: "woodrow-wilson", n: 38, titulo_es: "Woodrow Wilson",
      era: "tardia", fecha: {anio: 1913, texto: "1913–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Presidente entre 1913 y 1921, inicialmente prefería que cada estado decidiera sobre el sufragio. Las sufragistas intensificaron la presión, incluso ante la Casa Blanca. En 1918 defendió la enmienda federal, vinculándola a la contribución femenina al esfuerzo bélico. Su presidencia también desarrolló políticas de segregación racial."],
      actualizacion: [
        { titulo: "John Stuart Mill (1806–1873) y José Luis Rodríguez Zapatero (2004–2011)",
          texto: ["Mill presentó en 1866 una petición sufragista y en 1867 propuso eliminar la exclusión electoral por sexo. En <em>La esclavitud femenina</em> (1869) cuestionó la subordinación jurídica y social, influido por Harriet Taylor Mill. A diferencia de Wilson, defendió tempranamente el sufragio por convicción filosófica. Durante la presidencia de Zapatero se aprobaron las leyes de violencia de género (2004) e igualdad efectiva (2007). Los ejemplos ilustran el papel masculino en la ampliación institucional de derechos, sin equiparar ideologías."],
          imagenes: "https://www.google.com/search?tbm=isch&q=John+Stuart+Mill+y+Jos%C3%A9+Luis+Rodr%C3%ADguez+Zapatero" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Woodrow+Wilson+suffrage" },
      wiki: ["Woodrow Wilson"],
      fuentes: [{ texto: "Wikipedia: Woodrow Wilson", url: "https://en.wikipedia.org/wiki/Woodrow_Wilson" }]
    },
    {
      id: "dra-mabel-ping-hua-lee", n: 39, titulo_es: "Dra. Mabel Ping-Hua Lee",
      era: "tardia", fecha: {anio: 1912, texto: "1912–1921", aprox: true}, estado: "verificada",
      ampliacion: ["Activista de origen chino, participó a caballo en una marcha sufragista de Nueva York en 1912, con unos 16 años. Defendió la educación y autonomía femenina. En 1921 obtuvo un doctorado en Economía en Columbia. La XIX Enmienda no garantizó su propio voto: las restricciones a la ciudadanía de inmigrantes chinos persistían."],
      actualizacion: [
        { titulo: "Mona Eltahawy", periodo: "2011–actualidad",
          texto: ["La periodista egipcio-estadounidense denuncia la discriminación femenina, el autoritarismo y las estructuras patriarcales. Ambas muestran la importancia de las mujeres de origen inmigrante en el feminismo y cómo nacionalidad, cultura y sexo pueden generar exclusión."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Mona+Eltahawy" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Dra.+Mabel+Ping-Hua+Lee+suffrage" },
      wiki: ["Mabel Ping-Hua Lee"],
      fuentes: [{ texto: "Wikipedia: Mabel Ping-Hua Lee", url: "https://en.wikipedia.org/wiki/Mabel_Ping-Hua_Lee" }]
    },
    {
      id: "maud-wood-park", n: 40, titulo_es: "Maud Wood Park",
      era: "tardia", fecha: {anio: 1916, texto: "1916–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Dirigente especializada en negociación y presión parlamentaria, encabezó el comité que promovía la enmienda ante el Congreso. Identificaba aliados y argumentos para convencer a legisladores. En 1920 fue la primera presidenta de la Liga de Mujeres Votantes, dedicada también a la formación electoral."],
      actualizacion: [
        { titulo: "María Teresa Fernández de la Vega", periodo: "2004–2010",
          texto: ["Primera mujer vicepresidenta del Gobierno español, participó en una etapa de reformas legislativas de igualdad. Ambas ilustran la transformación mediante negociación, conocimiento institucional y procedimientos legislativos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Mar%C3%ADa+Teresa+Fern%C3%A1ndez+de+la+Vega" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Maud+Wood+Park+suffrage" },
      wiki: ["Maud Wood Park"],
      fuentes: [{ texto: "Wikipedia: Maud Wood Park", url: "https://en.wikipedia.org/wiki/Maud_Wood_Park" }]
    },
    {
      id: "la-decimoctava-enmienda", n: 41, titulo_es: "La Decimoctava Enmienda",
      era: "tardia", fecha: {anio: 1919, texto: "1919–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Ratificada en 1919 y aplicada desde 1920, prohibió la fabricación, venta y transporte de bebidas alcohólicas. Organizaciones femeninas relacionaban el alcoholismo con pobreza, violencia doméstica y dependencia económica. Fue una victoria de la templanza, aunque favoreció mercados ilegales y crimen organizado. Se derogó en 1933."],
      actualizacion: [
        { titulo: "Ley española contra la violencia de género", periodo: "2004",
          texto: ["La Ley Orgánica 1/2004 introdujo medidas de prevención, asistencia y protección frente a la violencia de parejas o exparejas masculinas. Ambos ejemplos convierten problemas considerados privados en responsabilidad pública. La diferencia es que la ley española se dirige específicamente contra la violencia, no contra el alcohol."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Ley+espa%C3%B1ola+contra+la+violencia+de+g%C3%A9nero" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+Decimoctava+Enmienda+suffrage" },
      wiki: ["Eighteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Eighteenth Amendment to the United States Constitution", url: "https://en.wikipedia.org/wiki/Eighteenth_Amendment_to_the_United_States_Constitution" }]
    },
    {
      id: "las-mujeres-en-la-primera-guerra-mundial", n: 42, titulo_es: "Las mujeres en la Primera Guerra Mundial",
      era: "tardia", fecha: {anio: 1914, texto: "1914–1918", aprox: true}, estado: "contexto",
      ampliacion: ["Numerosas mujeres se incorporaron a actividades industriales, agrícolas, sanitarias y administrativas. Las sufragistas cuestionaron la contradicción de exigir responsabilidades mientras se negaban derechos políticos. La guerra modificó la percepción de sus capacidades, sin eliminar automáticamente las desigualdades laborales."],
      actualizacion: [
        { titulo: "Trabajadoras esenciales durante la pandemia", periodo: "2020",
          texto: ["Enfermeras, auxiliares, cuidadoras, limpiadoras y trabajadoras de supermercados adquirieron especial visibilidad. El reconocimiento público no siempre se acompañó de mejoras laborales. Ambas crisis revelaron la dependencia social de trabajos femeninos insuficientemente reconocidos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Trabajadoras+esenciales+durante+la+pandemia" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Las+mujeres+en+la+Primera+Guerra+Mundial+suffrage" },
      wiki: ["Women in World War I"],
      fuentes: [{ texto: "Wikipedia: Women in World War I", url: "https://en.wikipedia.org/wiki/Women_in_World_War_I" }]
    },
    {
      id: "elecciones-de-medio-mandato-de-1918", n: 43, titulo_es: "Elecciones de medio mandato de 1918",
      era: "tardia", fecha: {anio: 1918, texto: "1918"}, estado: "verificada",
      ampliacion: ["Las elecciones modificaron la composición del Congreso. Las sufragistas apoyaron candidatos favorables al voto y presionaron a sus adversarios. El nuevo Congreso aprobó la enmienda en 1919. Así influyeron electoralmente incluso sin poder votar en muchos estados."],
      actualizacion: [
        { titulo: "Elecciones legislativas estadounidenses de 2018",
          texto: ["Un siglo después aumentó la representación femenina y su diversidad. Fueron elegidas Alexandria Ocasio-Cortez, Ilhan Omar, Rashida Tlaib y Deb Haaland. El paralelismo muestra el paso de influir sobre los representantes a ocupar directamente los escaños."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Elecciones+legislativas+estadounidenses+de+2018" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Elecciones+de+medio+mandato+de+1918+suffrage" },
      wiki: ["1918 United States elections", "National Woman's Party", "John W. Weeks"],
      fuentes: [{ texto: "Wikipedia: 1918 United States elections", url: "https://en.wikipedia.org/wiki/1918_United_States_elections" }]
    },
    {
      id: "la-gira-prison-special", n: 44, titulo_es: "La gira «Prison Special»",
      era: "tardia", fecha: {anio: 1919, texto: "1919"}, estado: "verificada",
      ampliacion: ["En febrero de 1919, 26 sufragistas anteriormente encarceladas iniciaron una gira en tren, <em>Democracy Limited</em>. Relataron sus condiciones de prisión y malos tratos, algunas con reproducciones de uniformes penitenciarios. Recorrieron quince grandes ciudades y convirtieron la represión en argumento favorable a su causa."],
      actualizacion: [
        { titulo: "Madres de Plaza de Mayo", periodo: "1977–actualidad",
          texto: ["Durante la dictadura argentina comenzaron a manifestarse para exigir información sobre sus hijos desaparecidos. Sus pañuelos blancos se convirtieron en símbolo internacional. Ambos movimientos transformaron el sufrimiento personal en denuncia colectiva de la represión."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Madres+de+Plaza+de+Mayo" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+gira+%C2%ABPrison+Special%C2%BB+suffrage" },
      wiki: ["Prison Special", "Silent Sentinels"],
      fuentes: [{ texto: "Wikipedia: Prison Special", url: "https://en.wikipedia.org/wiki/Prison_Special" }, { texto: "National Park Service: Democracy Limited, The Prison Special", url: "https://home.nps.gov/articles/democracy-limited-the-prison-special.htm" }]
    },
    {
      id: "la-joven-ciudadana", n: 45, titulo_es: "La joven ciudadana",
      era: "tardia", fecha: {anio: 1918, texto: "1918"}, estado: "verificada",
      ampliacion: ["Mary Austin publicó <em>The Young Woman Citizen</em> en 1918 para orientar a las mujeres en sus responsabilidades políticas. La proximidad del sufragio planteaba la necesidad de formar electoras informadas e independientes."],
      actualizacion: [
        { titulo: "Bertrand Russell: educación, libertad y ciudadanía", periodo: "1907–1960",
          texto: ["En 1907 Russell se presentó a las elecciones parciales de Wimbledon apoyado por la National Union of Women’s Suffrage Societies. No consiguió el escaño, pero difundió la causa. En 1910 publicó <em>Anti-Suffragist Anxieties</em>, cuestionando argumentos contrarios al voto femenino. Sus obras educativas defendieron el pensamiento independiente. El vínculo con Austin reside en formar ciudadanos capaces de decidir libremente. Russell reconoció también la influencia de John Stuart Mill."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Bertrand+Russell%3A+educaci%C3%B3n%2C+libertad+y+ciudadan%C3%ADa" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=La+joven+ciudadana+suffrage" },
      wiki: ["Mary Hunter Austin"],
      fuentes: [{ texto: "Wikipedia: Mary Hunter Austin", url: "https://en.wikipedia.org/wiki/Mary_Hunter_Austin" }]
    },
    {
      id: "el-mapa-de-la-victoria", n: 46, titulo_es: "El mapa de la victoria",
      era: "tardia", fecha: {anio: 1920, texto: "1920"}, estado: "contexto",
      ampliacion: ["Tras la aprobación de la XIX Enmienda en 1919, se necesitaba la ratificación de 36 de los 48 estados. Los mapas mostraban avances y resistencias, orientando las campañas. Tennessee fue el trigésimo sexto estado en agosto de 1920."],
      actualizacion: [
        { titulo: "Expansión internacional del sufragio femenino",
          texto: ["Suiza reconoció el voto femenino federal en 1971. En Arabia Saudí las mujeres participaron como electoras y candidatas en elecciones municipales en 2015. Los distintos ritmos muestran que la conquista de derechos no es simultánea ni uniforme."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Expansi%C3%B3n+internacional+del+sufragio+femenino" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=El+mapa+de+la+victoria+suffrage" },
      wiki: ["Nineteenth Amendment to the United States Constitution"],
      fuentes: [{ texto: "Wikipedia: Nineteenth Amendment to the United States Constitution", url: "https://en.wikipedia.org/wiki/Nineteenth_Amendment_to_the_United_States_Constitution" }]
    },
    {
      id: "la-sra-burn-gana-el-ultimo-voto", n: 47, titulo: "Miss Febb Wins the Last Vote", titulo_es: "La Sra. Burn gana el último voto",
      era: "tardia", fecha: {anio: 1920, texto: "1920"}, estado: "verificada",
      ampliacion: ["El 18 de agosto de 1920, Harry Burn, legislador republicano de Tennessee de 24 años, recibió presiones para oponerse al sufragio. Su madre, Phoebe Ensminger Burn, le escribió animándole a apoyarlo. Su voto favorable resultó decisivo para la ratificación."],
      actualizacion: [
        { titulo: "Libertad de voto y matrimonio igualitario en Alemania", periodo: "2017",
          texto: ["Angela Merkel permitió a los parlamentarios de su formación votar según su conciencia. Aunque ella votó en contra, numerosos diputados conservadores apoyaron la reforma, que fue aprobada. El paralelo es la posibilidad de actuar según convicciones personales frente a la posición predominante del entorno; no dependió de un único voto."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Libertad+de+voto+y+matrimonio+igualitario+en+Alemania" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Miss+Febb+Wins+the+Last+Vote+suffrage" },
      wiki: ["Harry T. Burn"],
      fuentes: [{ texto: "Wikipedia: Harry T. Burn", url: "https://en.wikipedia.org/wiki/Harry_T._Burn" }]
    },
    {
      id: "anota-un-home-run-a-favor-del-sufragio", n: 48, titulo_es: "Anota un home run a favor del sufragio",
      era: "tardia", fecha: {anio: 1915, texto: "Hacia 1915", aprox: true}, estado: "contexto",
      ampliacion: ["Las sufragistas aprovecharon el béisbol para difundir sus reivindicaciones entre públicos que no asistían a reuniones políticas. El deporte permitía normalizar la presencia femenina en espacios tradicionalmente masculinos y cuestionar prejuicios."],
      actualizacion: [
        { titulo: "Billie Jean King (1973) y #SeAcabó (2023)",
          texto: ["King derrotó a Bobby Riggs en La batalla de los sexos, seguida por millones de espectadores, y defendió la igualdad salarial y la organización profesional de las tenistas. En España, tras el Mundial femenino y el beso no consentido de Luis Rubiales a Jennifer Hermoso, numerosas deportistas reclamaron cambios estructurales. El deporte se convirtió en plataforma de reivindicación. Película: <em>La batalla de los sexos</em> (2017)."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Billie+Jean+King+y+%23SeAcab%C3%B3" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Anota+un+home+run+a+favor+del+sufragio+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "liga-sindical-de-mujeres", n: 49, titulo_es: "Liga Sindical de Mujeres",
      era: "tardia", fecha: {anio: 1903, texto: "1903–1920", aprox: true}, estado: "verificada",
      ampliacion: ["La Women’s Trade Union League, fundada en 1903, promovió la sindicalización, la reducción de jornada, la seguridad laboral y la lucha contra la explotación. Apoyó el sufragio como herramienta para influir en la legislación laboral, conectando feminismo y movimiento obrero."],
      actualizacion: [
        { titulo: "Huelga de Dagenham", periodo: "1968",
          texto: ["Las trabajadoras de Ford que confeccionaban asientos protestaron contra la discriminación salarial. Su movilización contribuyó a la Ley de Igualdad Salarial británica de 1970. Destacaron Rose Boland y Eileen Pullen. Ambos movimientos muestran la importancia de la organización colectiva. Película: <em>Pago justo</em> (2010)."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Huelga+de+Dagenham" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Liga+Sindical+de+Mujeres+suffrage" },
      wiki: ["Women's Trade Union League"],
      fuentes: [{ texto: "Wikipedia: Women's Trade Union League", url: "https://en.wikipedia.org/wiki/Women's_Trade_Union_League" }]
    },
    {
      id: "tes-por-el-sufragio", n: 50, titulo_es: "Tés por el sufragio",
      era: "tardia", fecha: {anio: 1910, texto: "Hacia 1910–1920", aprox: true}, estado: "contexto",
      ampliacion: ["Las sufragistas organizaban meriendas y encuentros en domicilios para recaudar fondos, difundir ideas y captar simpatizantes. Las mujeres acomodadas aprovechaban sus recursos y relaciones. Transformaron actividades asociadas al ámbito doméstico en instrumentos políticos."],
      actualizacion: [
        { titulo: "Grupos feministas de autoconciencia", periodo: "1967–1980",
          texto: ["Pequeños grupos compartían experiencias sobre sexualidad, matrimonio, maternidad, trabajo y violencia. Kathie Sarachild contribuyó a desarrollar estas prácticas, que identificaban causas sociales de problemas individuales. Popularizaron la idea de que lo personal es político. Los espacios privados se convirtieron en lugares de organización."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Grupos+feministas+de+autoconciencia" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=T%C3%A9s+por+el+sufragio+suffrage" },
      wiki: ["Women's suffrage in the United States"],
      fuentes: []
    },
    {
      id: "mary-church-terrell", n: 51, titulo_es: "Mary Church Terrell",
      era: "tardia", fecha: {anio: 1896, texto: "1896–1920", aprox: true}, estado: "verificada",
      ampliacion: ["Educadora y sufragista afroamericana nacida en 1863, fue primera presidenta de la Asociación Nacional de Mujeres de Color en 1896. Defendió educación, igualdad política y eliminación de la segregación. En los años cincuenta, con más de ochenta años, seguía combatiendo la segregación en restaurantes de Washington."],
      actualizacion: [
        { titulo: "Rosa Parks", periodo: "1955–2005",
          texto: ["En diciembre de 1955 se negó a ceder su asiento a un pasajero blanco en Montgomery. Su detención desencadenó un boicot colectivo. Ya tenía experiencia en organizaciones de derechos civiles y campañas contra la violencia sexual sufrida por mujeres negras. Ambas muestran la continuidad entre igualdad racial y derechos femeninos."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Rosa+Parks" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Mary+Church+Terrell+suffrage" },
      wiki: ["Mary Church Terrell"],
      fuentes: [{ texto: "Wikipedia: Mary Church Terrell", url: "https://en.wikipedia.org/wiki/Mary_Church_Terrell" }]
    },
    {
      id: "registro-electoral", n: 52, titulo: "Voter Registration", titulo_es: "Registro electoral",
      era: "tardia", fecha: {anio: 1920, texto: "1920"}, estado: "contexto",
      ampliacion: ["La XIX Enmienda prohibió excluir del voto por razón de sexo, pero era necesario registrarse y cumplir requisitos estatales. Impuestos electorales, pruebas de alfabetización e intimidación dificultaban el voto negro; también persistían obstáculos de ciudadanía para colectivos indígenas y asiáticos."],
      actualizacion: [
        { titulo: "Martin Luther King y Fannie Lou Hamer", periodo: "1962–1977",
          texto: ["Las marchas de Selma a Montgomery de 1965, con King, John Lewis y otros activistas, contribuyeron a la Ley de Derecho al Voto de 1965. Hamer luchó por el registro electoral de la población negra de Misisipi y sufrió amenazas, represalias y agresiones. La enseñanza final: reconocer legalmente un derecho no equivale a poder ejercerlo."],
          imagenes: "https://www.google.com/search?tbm=isch&q=Martin+Luther+King+y+Fannie+Lou+Hamer" }
      ],
      buscarImagenes: { historicas: "https://www.google.com/search?tbm=isch&q=Voter+Registration+suffrage" },
      wiki: ["League of Women Voters"],
      fuentes: [{ texto: "Wikipedia: League of Women Voters", url: "https://en.wikipedia.org/wiki/League_of_Women_Voters" }]
    }
  ]
});
