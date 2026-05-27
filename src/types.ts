export interface Character {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  quote: string;
  symbolism: string;
  roleInNovel: string;
  chileanStudentTip: string;
  imageSrc: string;
  vitalData: string; // Brief details like "El cacique de la Media Luna" or "El hijo en busca del padre"
  keyWhispers: string[];
}

export interface TimelineNode {
  id: string;
  title: string;
  timelineType: 'juan' | 'pedro';
  order: number;
  subtitle: string;
  description: string;
  analysis: string;
  paesTip: string;
  keyQuote: string;
  location: string;
}

export interface MapNode {
  id: string;
  name: string;
  symbolism: string;
  coordinates: { x: number; y: number }; // Percentage offsets for SVG rendering
  description: string;
  historicalQuotes: string[];
  paesLink: string;
  connectedTo: string[]; // Neighbor node IDs
}

export interface QuizQuestion {
  id: string;
  number: number;
  questionText: string;
  options: string[];
  answerIndex: number;
  explanation: string;
  paesCategory: string; // e.g. "Localizar-Información", "Evaluar-Reflexionar", "Interpretar-Relacionar"
}
