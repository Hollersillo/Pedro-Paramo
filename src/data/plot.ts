import { TimelineNode } from '../types';

export const plotTimeline: TimelineNode[] = [
  // --- Hilo Juan Preciado ---
  {
    id: 'juan-1',
    title: 'La Promesa y la Descenso',
    timelineType: 'juan',
    order: 1,
    subtitle: 'El viaje hacia la boca del infierno',
    description: 'Dolores Preciado le ruega a su hijo Juan en su lecho de muerte que vaya a Comala a exigirle a su padre, Pedro Páramo, lo que les pertenece. Juan desciende la cuesta calurosa de Comala sintiendo que el calor es asfixiante, asemejando el lugar a "la mera boca del infierno". En el camino se encuentra con Abundio, un arriero sordo que le revela que Pedro Páramo es su padre también y que "está muerto".',
    analysis: 'El inicio de la novela utiliza un narrador protagonista (Juan Preciado). El descenso físico al pueblo representa una "catábasis" o descenso alegórico al infierno literario. Abundio actúa como Caronte, el barquero del mito clásico, guiando las almas al reino de los difuntos.',
    paesTip: '💡 PAES: Identifica la atmósfera sensorial. El calor excesivo, la sequedad y la falta de viento en Comala funcionan como símbolos de castigo divino y esterilidad. Comala es un purgatorio físico.',
    keyQuote: '"—Me costará trabajo convencerte de que el calor de aquí es más fuerte que el de ninguna otra parte. Comala está sobre las brasas de la tierra, en la mera boca del infierno..."',
    location: 'La cuesta de Comala / Entrada del pueblo'
  },
  {
    id: 'juan-2',
    title: 'Hospedaje de Ecos',
    timelineType: 'juan',
    order: 2,
    subtitle: 'La casa de Eduviges Dyada',
    description: 'Juan llega a Comala, un pueblo aparentemente abandonado y desértico. Es recibido por Eduviges Dyada, quien afirma haber sido avisada por Dolores de la llegada de Juan "ese mismo día" (aunque Dolores murió en otra ciudad hace días). Eduviges le muestra un cuarto polvoriento y relata anécdotas de la juventud de Dolores, la muerte trágica del caballo de Miguel Páramo, y el dolor de los murmullos del aire.',
    analysis: 'Aquí se rompe el principio de no contradicción de la realidad. El tiempo fluye de manera no lineal: Eduviges habla de sucesos del pasado lejano como si ocurrieran hoy. Juan empieza a notar que los sonidos físicos e históricos coexisten sin barreras.',
    paesTip: '💡 PAES: Atento con la polifonía. En esta sección cobra fuerza el uso de múltiples voces de ultratumba que se solapan. Rulfo utiliza el diálogo indirecto para presentar pedazos del pasado desde un presente estancado.',
    keyQuote: '"—¿Y a ti quién te trajo aquí? —Un arriero que se llama Abundio... —¡Válgame Dios! Pero si Abundio ya murió. Hace años que está enterrado en el camposanto..."',
    location: 'La casa de Eduviges Dyada'
  },
  {
    id: 'juan-3',
    title: 'Los Incestuosos y la Asfixia',
    timelineType: 'juan',
    order: 3,
    subtitle: 'El refugio húmedo de Donis',
    description: 'Juan, aterrorizado tras darse cuenta de que Eduviges no tiene consistencia material y de escuchar el fantasma ahorcado de Toribio Aldrete en su alcoba, huye a la calle. Encuentra a un hombre (Donis) y una mujer que viven recluidos en condiciones miserables. Estos resultan ser hermanos que viven en pecado de incesto, atrapados en una casa asfixiante donde la tierra invade los rincones. La mujer se desintegra literalmente en lodo frente a los ojos de Juan.',
    analysis: 'El incesto de los hermanos simboliza la degradación moral extrema a la que llegó Comala bajo el mandato de Pedro Páramo. El espacio se vuelve ceniza y lodo. La disolución de los cuerpos en tierra (la mujer que se vuelve tierra mojada) muestra la fusión gótica de lo humano con la aridez geológica del entorno.',
    paesTip: '💡 PAES: Comprender el concepto de Realismo Mágico aquí requiere notar que Juan Preciado no huye porque existan fantasmas, sino por la asfixia moral y existencial del lugar. Lo fantástico es tratado como algo cotidiano por los personajes.',
    keyQuote: '"Sentí un aire frío que salía de la tierra húmeda... La mujer estaba hecha de tierra, con costras de lodo por todo el cuerpo, perdiendo su forma."',
    location: 'La casa de Donis y su hermana'
  },
  {
    id: 'juan-4',
    title: 'La Muerte de Juan Preciado',
    timelineType: 'juan',
    order: 4,
    subtitle: 'Ahogado por los murmullos de la plaza',
    description: 'Juan sale corriendo a la plaza del pueblo presa del pánico. En lugar de viento, el aire está saturado de murmullos sordos, llantos lejanos y voces del pasado que le reclaman oraciones y lo asfixian. Juan cae al piso de la plaza, sin poder respirar por el peso de los ecos acumulados, muriendo de puro pavor en medio de la desolación de Comala.',
    analysis: 'Este es el punto de inflexión más drástico de la novela. El narrador protagonista muere, pero la narración no termina. El cuerpo de Juan es enterrado junto al de Dorotea, una loca pordioseadora. El diálogo continúa desde la fosa común, demostrando que la muerte en Comala no es el fin de la conciencia, sino el paso a la polifonía subterránea.',
    paesTip: '💡 PAES: Esta es una pregunta clásica sobre la "Estructura Narrativa". ¿Quién narra a partir de este punto? Juan Preciado se convierte en un oyente de los diálogos de otras tumbas. Rulfo propone una democracia de las almas: en la muerte, todos los murmullos pesan igual.',
    keyQuote: '"—¿Qué te mató, Juan? —¿Me mataron los murmullos... No había aire; sólo la multitud de ruidos flotando en el espacio que me asfixiaba."',
    location: 'La Plaza Principal de Comala'
  },

  // --- Hilo Pedro Páramo ---
  {
    id: 'pedro-1',
    title: 'La Infancia Idealizada',
    timelineType: 'pedro',
    order: 1,
    subtitle: 'El suspiro eterno por Susana',
    description: 'Se presenta la infancia de Pedro Páramo, marcada por la pobreza relativa y un amor platónico obsesivo e idílico por la pequeña Susana San Juan. Mientras está sentado en la letrina o haciendo tareas, su mente vuela hacia Susana, volando volantines o bajo la llovizna. La muerte de su padre, Lucas Páramo, asesinado accidentalmente en una boda, fuerza al joven Pedro a asumir el control y endurecer su alma para cobrar deudas y vengar la muerte familiar.',
    analysis: 'El contraste entre el niño poético enamorado de Susana y el tirano que se gesta tras el asesinato del padre es clave en Rulfo. Susana representa la pureza inaccesible, el único rincón bondadoso del alma de Pedro Páramo, que al serle arrebatado desencadena su total deshumanización.',
    paesTip: '💡 PAES: Observa cómo los saltos temporales yuxtaponen la ternura infantil de Pedro con sus brutales actos de cacique adulto. Rulfo no justifica al personaje, sino que revela su fragmentación psicológica.',
    keyQuote: '"Pensaba en ti, Susana. En las lomas verdes. Cuando volábamos papalotes en la época del aire... Tus ojos de aquamarina. Tu boca mojada de lluvia..."',
    location: 'La Media Luna (Infancia)'
  },
  {
    id: 'pedro-2',
    title: 'El Ascenso del Tirano',
    timelineType: 'pedro',
    order: 2,
    subtitle: 'Artes de manipulación y latifundio',
    description: 'Para sanear las enormes deudas de la Media Luna y adueñarse de las tierras vecinas, Pedro urde un plan frío: se casa de inmediato con Dolores Preciado, cancelando la deuda acumulada con su familia y apropiándose de sus caudales, para luego abandonarla. Poco a poco expande sus dominios mediante pleitos falsos, amenazas físicas y la compra sistemática de voluntades políticas y religiosas de la región, apoyado por su implacable capataz Fulgor Sedano.',
    analysis: 'Esta fase de la novela se enmarca en la crítica sociopolítica del Porfiriato y el feudalismo latinoamericano (Caciquismo). Las leyes no existen en Comala; la única ley es la palabra de Pedro Páramo, legitimada por el Padre Rentería mediante la manipulación eclesiástica del perdón.',
    paesTip: '💡 PAES: La novela aborda el abuso agrario. Dolores Preciado representa a las víctimas despojadas de sus tierras y de su voz, obligadas a huir pero atadas mentalmente al ideal de la Comala verde de su juventud.',
    keyQuote: '"—¿Y qué leyes rigen por aquí, Fulgor? —Las de don Pedro, muchacho. Él hace la ley a su antojo... No se preocupe por los papeles, que la tierra es de quien la trabaja y de quien la quita."',
    location: 'Hacienda La Media Luna'
  },
  {
    id: 'pedro-3',
    title: 'El Rencor de la Pérdida',
    timelineType: 'pedro',
    order: 3,
    subtitle: 'La muerte de Miguel Páramo',
    description: 'Su hijo predilecto e ilegítimo, Miguel Páramo, un violador y asesino que hereda toda la depravación de su padre sin su inteligencia de control, muere trágicamente al saltar una barda con su caballo. Pedro sufre profundamente la pérdida de su descendiente y dobla su amargura. Compra la absolución de Miguel al Padre Rentería con un puñado de monedas de oro, evidenciando la prostitución espiritual de la Iglesia en Comala.',
    analysis: 'Miguel Páramo es el único hijo que Pedro reconoce y ama realmente (porque le recuerda su propia juventud desenfrenada). Su muerte es el primer golpe del destino contra la soberbia del cacique, anticipando que su imperio agrario está fundado sobre la putrefacción y la impunidad.',
    paesTip: '💡 PAES: El Padre Rentería representa la crisis de la fe institucional. Al aceptar las monedas de Pedro Páramo para bendecir a un criminal como Miguel, sella la desgracia espiritual de todas las almas de Comala, condenándolas al limbo eterno.',
    keyQuote: '"—Sé que vienes a cobrarme el alma de mi hijo, Rentería... Toma estas monedas de oro para tus menesteres. Mi hijo era malo, pero ya está ante el juicio de Dios, no ante el tuyo."',
    location: 'La Iglesia de Comala / La Media Luna'
  },
  {
    id: 'pedro-4',
    title: 'Locura de Susana y Brazos Cruzados',
    timelineType: 'pedro',
    order: 4,
    subtitle: 'La venganza total contra el pueblo festivo',
    description: 'Envejecido pero poderoso, Pedro logra traer de vuelta a una Susana San Juan enloquecida tras asesinar a su padre Bartolomé en las minas. Ella delira en su alcoba soñando con Florencio. Cuando Susana muere en medio de visiones desquiciadas, Pedro ordena doblar las campanas de la iglesia en duelo. El pueblo de Comala, sin embargo, interpreta los repiques continuos como anuncio de fiesta y levanta una ruidosa feria. Lleno de rencor, Pedro Páramo sentencia: "Me cruzaré de brazos y Comala se morirá de hambre".',
    analysis: 'La frase es una de las declaraciones de condena más famosas de la literatura universal. El cacique castiga al pueblo negándoles el trabajo y el sustento de la hacienda que alimenta a la región. El espacio próspero de Comala pasa en pocos años a convertirse en el desierto espectral polvoriento que recorre Juan Preciado.',
    paesTip: '💡 PAES: La desolación de Comala no deviene de un desastre natural, sino de la voluntad política y vengativa de Pedro Páramo. Es un castigo señorial que mata de inanición y abandono a sus súbditos.',
    keyQuote: '"—Me cruzaré de brazos y Comala se morirá de hambre. Y así lo hizo."',
    location: 'El dormitorio de Susana / La Media Luna'
  },
  {
    id: 'pedro-5',
    title: 'El Derrumbe del Gigante',
    timelineType: 'pedro',
    order: 5,
    subtitle: 'Un puñado de piedras secas',
    description: 'Años después, en una Comala ya fantasmagórica y hambrienta, Abundio Martínez, ebrio y enloquecido por la muerte de su esposa Refugio, acude a la Media Luna a mendigar ayuda. Al rehusarse el cacique, Abundio lo apuñala brutalmente. Pedro Páramo, el hombre que rigió la vida y muerte de Comala con mano de hierro, intenta levantarse de su equipal de madera, da unos pasos que murmuran en el polvo y se desmorona por completo físicamente "como si fuera un montón de piedras".',
    analysis: 'El final de Pedro es profundamente desmitificador. El gran terrateniente no muere en una batalla heroica, sino apuñalado por un miserable arriero que además es su propio hijo abandonado. Su desintegración en "piedras" (asociada a su apellido "Páramo", que evoca la aridez pedregosa) sella físicamente la mineralización de todo su imperio.',
    paesTip: '💡 PAES: La muerte física de Pedro Páramo cierra el bucle temporal del libro, revelando la estructura circular. Entender que su derrumbe coincide simbólicamente con la petrificación espiritual de Comala ayuda a responder preguntas sobre cohesión temática.',
    keyQuote: '"Dio un golpe seco contra la tierra y se fue desmoronando como si fuera un montón de piedras."',
    location: 'La puerta de la cocina de la Media Luna'
  }
];
