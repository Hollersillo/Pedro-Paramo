import { QuizQuestion } from '../types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'paes-q1',
    number: 1,
    questionText: '¿Cuál es la función narrativa principal del espacio geográfico de Comala en la obra de Juan Rulfo, considerando su transformación a lo largo de los dos hilos temporales?',
    options: [
      'A) Servir como un mero escenario realista de carácter histórico que retrata las secuelas de la Revolución Mexicana.',
      'B) Actuar como una extensión psicológica del dolor de Susana San Juan y su anhelo existencial por volver a ver el océano.',
      'C) Funcionar como una metáfora espacial donde el clima abrasador y la sequedad simbolizan un castigo y un purgatorio en la tierra para las ánimas penantes.',
      'D) Representar un refugio místico y pacífico donde las almas de las víctimas de Pedro Páramo logran encontrar el perdón que la Iglesia les negó.'
    ],
    answerIndex: 2,
    explanation: 'La alternativa C es correcta. En la novela, Comala no es solo un marco geográfico pasivo, sino un espacio simbólico y mítico que refleja el destino metafísico y moral de sus habitantes muertificados. Los adjetivos que describen el calor extremo ("sobre las brasas de la tierra", "en la mera boca del infierno") refuerzan la condición infernal del pueblo, que opera como un purgatorio literal para las ánimas que carecen del perdón divino.',
    paesCategory: 'Interpretar y Relacionar (Simbolismo del Espacio)'
  },
  {
    id: 'paes-q2',
    number: 2,
    questionText: 'Considerando que Juan Preciado muere a mitad del texto de forma física, ¿cómo altera Rulfo la perspectiva o foco narrativo dominante para el lector a partir de ese momento?',
    options: [
      'A) La obra adopta una voz omnisciente tradicional que explica de forma lógicamente cronológica todas las fechorías restantes de Pedro Páramo.',
      'B) La narración de Juan Preciado se convierte en un diálogo post-mortem desde la sepultura junto a Dorotea, abriendo paso a la polifonía de los murmullos de Comala.',
      'C) Se clausura el hilo argumental de Juan y la novela pasa a presentarse como las actas de confesión judiciales del Padre Rentería.',
      'D) Se detiene la trama para dar paso a monólogos exclusivos de Susana San Juan en tercera persona gramatical.'
    ],
    answerIndex: 1,
    explanation: 'La alternativa B es correcta. Tras la muerte física de Juan Preciado en la plaza principal de Comala, la novela realiza un giro sumamente audaz para la literatura de la época: Juan continúa narrando, pero ahora desde el ataúd compartido con Dorotea. Su voz de narrador homodiegético ya no es el único guía del lector, sino que se transforma en un canal receptor que escucha y debate los diálogos y lamentos ("murmullos") de otras tumbas vecinas, consolidando la estructura polifónica del texto.',
    paesCategory: 'Identificar-Localizar (Perspectiva Narrativa)'
  },
  {
    id: 'paes-q3',
    number: 3,
    questionText: '¿Qué fenómeno narratológico y sociocultural se denuncia en el pasaje de la muerte de Miguel Páramo, cuando Pedro Páramo compra con monedas de oro la indulgencia y el perdón del Padre Rentería para su hijo?',
    options: [
      'A) La devoción ciega del Padre Rentería por el bienestar de los hijos de la clase terrateniente chilena de la época.',
      'B) Una crítica frontal a los excesos de la Revolución Mexicana en su intento de prohibir los sacramentos eclesiales por la fuerza armada.',
      'C) La total abdicación ética de la Iglesia ante el poder económico del caciquismo, que confina perpetuamente a los pobres de Comala al desamparo metafísico.',
      'D) La creencia sincera de Rulfo de que la salvación eterna se puede comprar materialmente en el confesionario católico.'
    ],
    answerIndex: 2,
    explanation: 'La alternativa C es correcta. Al aceptar las monedas de oro de Pedro Páramo para bendecir el alma criminal de Miguel Páramo, el Padre Rentería capitula moralmente ante el tirano. En cambio, niega el perdón y los sacramentos a indigentes y víctimas desvalidas (como Eduviges o la hermana de Donis) que mueren sin dinero, forzándolas a deambular eternamente como fantasmas sin reposo. Esto expone la subordinación del estamento espiritual eclesiástico a la tiranía latifundista del cacique.',
    paesCategory: 'Evaluar y Reflexionar (Crítica Sociocultural)'
  },
  {
    id: 'paes-q4',
    number: 4,
    questionText: 'Cuando Pedro Páramo proclama "Me cruzaré de brazos y Comala se morirá de hambre" tras el velorio insólito y bullicioso de Susana San Juan, ¿qué rasgo de carácter sustancial se proyecta en el desarrollo temático de la obra?',
    options: [
      'A) La debilidad y sumisión sumisa del protagonista frente a las demandas democráticas de la junta vecinal.',
      'B) Su total desapego de los bienes terrenales y una conversión mística hacia la caridad franciscana.',
      'C) El carácter omnímodo, tiránico e implacable de su poder patriarcal en "la Media Luna", capaz de decretar la extinción física e histórica de Comala por mero despecho sentimental.',
      'D) El arrepentimiento sincero de Pedro por todo el daño que le causó a Dolores Preciado y su intento de resarcir al pueblo.'
    ],
    answerIndex: 2,
    explanation: 'La alternativa C es correcta. La frase condensa el poder feudal totalizador que ostenta Pedro Páramo sobre toda Comala y su terrible orgullo del "rencor vivo". Como es dueño absoluto de las tierras y el sustento laboral del pueblo, su pasividad y "cruzada de brazos" ahoga los motores económicos locales, extinguiendo a Comala a una muerte de hambre lenta e irreversible. Esto confirma que el espacio desolado del inicio de la novela fue provocado por el ego de Pedro.',
    paesCategory: 'Interpretar y Relacionar (Inferir sentido global)'
  },
  {
    id: 'paes-q5',
    number: 5,
    questionText: '¿Cómo se vincula el final físico de Pedro Páramo —"se fue desmoronando como si fuera un montón de piedras"— con la propuesta estética del Realismo Mágico y el título de la novela?',
    options: [
      'A) Representa una cura mágica definitiva que devuelve la lozanía juvenil a Comala, volviéndola fértil de nuevo.',
      'B) Constituye una alegoría geológica de la insensibilidad del cacique; su apellido, "Páramo", significa terreno estéril y desértico, fundiéndose físicamente con la tierra baldía que sembró.',
      'C) Es una simple fantasía inverosímil de terror gótico medieval que no posee relación con los temas centrales de la opresión feudal.',
      'D) Demuestra que Pedro Páramo fingió su deceso usando un muñeco de yeso para huir alegremente con Susana San Juan.'
    ],
    answerIndex: 1,
    explanation: 'La alternativa B es correcta. El desmoronamiento de Pedro Páramo como "un montón de piedras" es un cierre estético magistral. Funciona como una metamorfosis literal o mineralización de su propia corporalidad rígida, fría e insensible ("un rencor vivo"). Esto enlaza perfectamente con la onomástica del libro: su apellido "Páramo" designa un terreno infértil, arenoso y yermo. Al morir, su masa gélida y dura se disuelve en el mismo paisaje físico desecado y desértico que sus ambiciones forjaron.',
    paesCategory: 'Interpretar y Relacionar (Estética Literaria y Onomástica)'
  }
];
