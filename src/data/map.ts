import { MapNode } from '../types';

export const mapNodes: MapNode[] = [
  {
    id: 'media-luna',
    name: 'La Media Luna',
    symbolism: 'El feudo de la opresión, el poder terrenal y la codicia insaciable.',
    coordinates: { x: 20, y: 35 },
    description: 'La inmensa hacienda agrícola que rodea Comala, propiedad exclusiva de Pedro Páramo. Domina el horizonte físico y económico del relato. Alberga tierras fértiles en el pasado que albergan deudas y crímenes sagrados, y representa la sumisión incondicional de los habitantes ante el terrateniente.',
    historicalQuotes: [
      '"Toda esa tierra que se mira desde aquí es la Media Luna. Toda la tierra que alcanza tu vista es de mi padre..."',
      '"La Media Luna estaba sola, en silencio, y el sol que empezaba a salir parecía no querer tocarla."'
    ],
    paesLink: 'Representa el conflicto agrario y feudal del Chile/México de principios del siglo XX. Vincula el espacio físico con el abuso de poder y la herencia colonial.',
    connectedTo: ['casa-eduviges', 'plaza-principal']
  },
  {
    id: 'casa-eduviges',
    name: 'Casa de Eduviges Dyada',
    symbolism: 'El portal receptor de las almas extraviadas, limbo acogedor pero yermo.',
    coordinates: { x: 50, y: 20 },
    description: 'El primer refugio de Juan Preciado en Comala. Una casa de adobes fríos con olor a rancio y cajones vacíos. Aquí se oye el galopar y relincho fantasmal del caballo de Miguel Páramo, y se repite de noche el grito asfixiado de Toribio Aldrete, ahorcado cruelmente en ese mismo cuarto.',
    historicalQuotes: [
      '"—Este cuarto está muy solo... —Aquí se colgó un hombre hace tiempo... Toribio Aldrete. No llores, Juan: aquí duermen mis recuerdos."',
      '"La luz jugaba con las grietas de la pared, revelando figuras ásperas como las caras de los espectros."'
    ],
    paesLink: 'Demuestra la desmaterialización del tiempo. Espacios donde conviven eventos sucedidos con treinta años de diferencia en el mismo plano de percepción.',
    connectedTo: ['media-luna', 'iglesia-renteria', 'plaza-principal']
  },
  {
    id: 'iglesia-renteria',
    name: 'La Iglesia del Padre Rentería',
    symbolism: 'La claudicación moral y la complicidad espiritual de la Iglesia con el caciquismo.',
    coordinates: { x: 80, y: 35 },
    description: 'El templo católico de Comala, regido por el atribulado Padre Rentería. Lejos de ser un oasis de paz y salvación, la iglesia es un negocio espiritual donde se vende la absolución del pecado al mejor postor (ej. Miguel Páramo) y se niega el sufragio católico a los menesterosos, condenándolos al purgatorio.',
    historicalQuotes: [
      '"—¿Por qué llora, padre? —Por mi cobardía, Ana. Porque le vendí el perdón a quien me quitó la paz... a la familia Páramo."',
      '"Quise venir a Comala a buscar descanso, pero aquí las oraciones rebotan contra las paredes de piedra caliente y no suben al cielo."'
    ],
    paesLink: 'Sustenta el conflicto de la culpa religiosa. Las ánimas de Comala no pueden dejar la tierra porque la Iglesia feudal falló en conferirles el sacramento del perdón.',
    connectedTo: ['casa-eduviges', 'plaza-principal', 'cementerio-fosa']
  },
  {
    id: 'plaza-principal',
    name: 'Plaza Principal de Comala',
    symbolism: 'El crisol del pánico polifónico, el ahogo de la verdad colectiva.',
    coordinates: { x: 50, y: 55 },
    description: 'El corazón de Comala, seco, polvoriento y sin viento. En su centro de adoquines calientes, los murmullos de las mujeres canasteras y los ecos subterráneos flotan compactamente como nubes invisibles e hirvientes. Es el sitio exacto donde Juan Preciado se derrumba víctima del ahogo de los ruidos del pueblo.',
    historicalQuotes: [
      '"Salí a la plaza buscando aire... Los ruidos se me metieron por el oído, voces del mercado, gritos lejanos que ya nadie daba, murmullos de rezos secos."',
      '"Me quedé en Comala porque el pueblo entero era una plaza vacía llena de gente que parecía respirar de mentira."'
    ],
    paesLink: 'Es el escenario clímax del primer hilo narrativo. Representa la muerte trágica por asfixia metafórica ante los pecados colectivos invisibles del pueblo.',
    connectedTo: ['media-luna', 'casa-eduviges', 'iglesia-renteria', 'cementerio-fosa']
  },
  {
    id: 'cementerio-fosa',
    name: 'La Fosa de Juan y Dorotea',
    symbolism: 'El encuentro final con la polifonía de la ultratumba y la desmitificación total de la muerte.',
    coordinates: { x: 50, y: 85 },
    description: 'La humilde fosa compartida bajo la tierra seca de Comala, donde reposan juntos el cuerpo vencido de Juan Preciado y la vieja demente Dorotea "La Cuarraca" (quien vendía niños falsos en sueños). En la oscuridad subterránea, ambos conversan amistosamente, oyendo los murmullos de las tumbas de al lado.',
    historicalQuotes: [
      '"—¿Estás muerto, Dorotea? —Sí, muchacho. Me mató el frío de las noches de Comala... Pero aquí abajo se está tibio, apretados por la tierra y los recuerdos."',
      '"¿No oyes lo que pasa afuera? Parece que están moviendo la tierra... Son las ánimas, Juan, que andan penando porque no encuentran perdón."'
    ],
    paesLink: 'Introduce la técnica narrativa de la "novela de ultratumba". El sepulcro compartido es el dispositivo literario de donde emana toda la re-creación polifónica.',
    connectedTo: ['plaza-principal', 'iglesia-renteria']
  }
];
