import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  MapPin, 
  Sparkles, 
  Users, 
  HelpCircle, 
  Compass, 
  VolumeX, 
  Volume2, 
  BookMarked,
  Info,
  Layers
} from 'lucide-react';
import NarrativeTimeline from './components/NarrativeTimeline';
import AnimasGallery from './components/AnimasGallery';
import EcosMap from './components/EcosMap';
import PaesQuiz from './components/PaesQuiz';

export default function App() {
  const [activeTab, setActiveTab] = useState<'timeline' | 'gallery' | 'map' | 'quiz'>('timeline');
  const [comalaSoil, setComalaSoil] = useState<'ceniza' | 'colores'>('ceniza'); // Toggle between dry ash comala and dolores memory
  const [showGlossary, setShowGlossary] = useState<boolean>(false);

  // Glossary of difficult Mexican terms in Pedro Paramo for Chilean 16yo students
  const glossaryTerms = [
    { term: 'Equipal', def: 'Butaca o asiento tradicional mexicano hecho de varas de madera tejidas y cuero de res. Pedro Páramo muere sentado en uno de ellos.' },
    { term: 'Cacique', def: 'Señor de un pueblo o terrateniente que ejerce un poder feudal abusivo, arbitrario e incuestionable sobre la región. Pedro Páramo es el cacique supremo.' },
    { term: 'Media Luna', def: 'Hacienda principal de Pedro Páramo. Se llama así por el extenso contorno geográfico semicircular de sus linderos.' },
    { term: 'Ánima en pena', def: 'Espíritu sin bautismo, perdón o que murió con pecados graves que hereda el purgatorio de Comala. No descansan por los sobornos de Pedro.' },
    { term: 'Soplillo', def: 'Utensilio de paja o palma usado para avivar el fuego en el hogar rústico. Eduviges lo menciona en sus labores domésticas.' },
    { term: 'Murmullos', def: 'Los ruidos, rezos apagados y conversaciones sordas de los muertos enterrados en Comala. Son tan densos que matan a Juan Preciado de pavor.' }
  ];

  return (
    <div className={`min-h-screen text-comala-100 transition-colors duration-1000 font-sans ${
      comalaSoil === 'ceniza' 
        ? 'bg-[#15110f] comala-noise-bg border-comala-900' 
        : 'bg-[#211d13] comala-noise-bg border-[#4a3921]'
    }`}>
      {/* HEADER DE LA APLICACIÓN */}
      <header className="border-b border-comala-900/60 bg-[#120e0d]/90 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-comala-900 select-none border border-comala-800 animate-ghost-float">
              <span className="font-serif text-2xl font-bold text-ocre-solid tracking-tighter">PP</span>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-serif tracking-tight font-bold text-comala-50 flex items-center gap-1.5">
                Murmullos de Comala
              </h1>
              <span className="text-xs text-comala-400 block font-mono">
                Guía Interactiva de Pedro Páramo • Juan Rulfo
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-stretch sm:self-auto">
            {/* Switcheador de atmósfera */}
            <div className="flex bg-[#1c1715] p-1 rounded-md border border-comala-800 text-xs font-mono grow sm:grow-0">
              <button
                id="btn-soil-ceniza"
                onClick={() => setComalaSoil('ceniza')}
                className={`flex-1 py-1 px-2.5 rounded transition-all flex items-center justify-center gap-1.5 ${
                  comalaSoil === 'ceniza'
                    ? 'bg-comala-805 bg-comala-800 text-ocre-solid font-semibold border border-comala-700/60'
                    : 'text-comala-450 hover:text-comala-250'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Cenizas de Comala
              </button>
              <button
                id="btn-soil-colores"
                onClick={() => setComalaSoil('colores')}
                className={`flex-1 py-1 px-2.5 rounded transition-all flex items-center justify-center gap-1.5 ${
                  comalaSoil === 'colores'
                    ? 'bg-ocre-solid text-comala-950 font-bold border border-ocre-hover'
                    : 'text-comala-450 hover:text-comala-350'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Deseo de Dolores
              </button>
            </div>

            {/* Botón Glosario */}
            <button
              id="btn-toggle-glossary"
              onClick={() => setShowGlossary(prev => !prev)}
              className="py-1.5 px-3 rounded-md bg-comala-900 hover:bg-comala-800 border border-comala-800 text-xs font-mono text-comala-300 flex items-center gap-1 cursor-pointer"
            >
              <BookMarked className="w-4 h-4 text-ocre-solid" />
              <span>Glosario</span>
            </button>
          </div>
        </div>
      </header>

      {/* CUERPO CENTRAL DE LA EXPERIENCIA EDTECH */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 space-y-8">
        
        {/* BANNER BIENVENIDA / HERO PORTADA */}
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1d1715] to-[#251f1c] border-2 border-comala-900 p-6 md:p-10 shadow-2xl space-y-6">
          <div className="absolute top-0 right-0 p-8 text-right pointer-events-none opacity-5 hidden lg:block">
            <span className="text-9xl font-serif font-black italic select-none">Rulfo</span>
          </div>

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ocre-solid bg-comala-900/90 py-1 px-3 rounded border border-comala-800">
              <Compass className="w-3.5 h-3.5 text-ocre-solid animate-spin" />
              Realismo Mágico • Material de Estudio de Lengua y Literatura
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-comala-50 font-bold leading-tight">
              &ldquo;Estás ante un pueblo que se quedó suspendido en las cenizas del infierno...&rdquo;
            </h2>
            <p className="text-sm md:text-base text-comala-300 leading-relaxed font-sans">
              Publicada en 1955 por el mexicano <span className="text-comala-100 font-serif">Juan Rulfo</span>, <em className="text-ocre-solid font-serif">Pedro Páramo</em> es considerada una de las cumbres de la literatura hispana. Pensada especialmente para estudiantes chilenos de <strong>Enseñanza Media y postulantes de la PAES</strong>, esta bitácora interactiva decodifica los ecos y la fragmentación temporal de Comala para que descubras por qué las ánimas en pena aún hablan entre el lodo sordo.
            </p>
          </div>

          {/* Glosario de términos desplegable inline */}
          <AnimatePresence>
            {showGlossary && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-comala-950 rounded-xl p-5 border border-ocre-solid/25 shadow-inner space-y-4 overflow-hidden"
              >
                <div className="flex items-center justify-between border-b border-comala-900 pb-2">
                  <h4 className="text-sm font-mono font-bold text-ocre-solid flex items-center gap-1.5">
                    <BookMarked className="w-4 h-4" />
                    GLOSARIO COMALEÑO (Mexicanismos rústicos traducidos para Chile)
                  </h4>
                  <button
                    onClick={() => setShowGlossary(false)}
                    className="text-xs text-comala-500 hover:text-comala-250 cursor-pointer"
                  >
                    Cerrar✕
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {glossaryTerms.map((term, index) => (
                    <div key={index} className="space-y-1">
                      <span className="font-serif text-sm font-semibold text-comala-200 block border-b border-comala-900 pb-0.5">
                        {term.term}
                      </span>
                      <p className="text-xs text-comala-400 font-sans leading-relaxed">
                        {term.def}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* MENÚ DE PESTAÑAS (TABS GENERALES) */}
        <div className="border-b border-comala-900 flex flex-wrap gap-1 sm:gap-2">
          <button
            id="tab-timeline"
            onClick={() => setActiveTab('timeline')}
            className={`py-3 px-4 md:px-6 text-xs md:text-sm font-sans font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'timeline'
                ? 'border-ocre-solid text-ocre-solid bg-comala-950/40 font-bold'
                : 'border-transparent text-comala-400 hover:text-comala-200'
            }`}
          >
            <BookOpen className="w-4 h-4 text-ocre-solid" />
            <span>El Camino a Comala</span>
          </button>

          <button
            id="tab-gallery"
            onClick={() => setActiveTab('gallery')}
            className={`py-3 px-4 md:px-6 text-xs md:text-sm font-sans font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'gallery'
                ? 'border-ocre-solid text-ocre-solid bg-comala-950/40 font-bold'
                : 'border-transparent text-comala-400 hover:text-comala-200'
            }`}
          >
            <Users className="w-4 h-4 text-ocre-solid" />
            <span>Galería de Ánimas</span>
          </button>

          <button
            id="tab-map"
            onClick={() => setActiveTab('map')}
            className={`py-3 px-4 md:px-6 text-xs md:text-sm font-sans font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'map'
                ? 'border-ocre-solid text-ocre-solid bg-comala-950/40 font-bold'
                : 'border-transparent text-comala-400 hover:text-comala-200'
            }`}
          >
            <Compass className="w-4 h-4 text-ocre-solid" />
            <span>Mapa de Ecos</span>
          </button>

          <button
            id="tab-quiz"
            onClick={() => setActiveTab('quiz')}
            className={`py-3 px-4 md:px-6 text-xs md:text-sm font-sans font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'quiz'
                ? 'border-ocre-solid text-ocre-solid bg-comala-950/40 font-bold'
                : 'border-transparent text-comala-400 hover:text-comala-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 text-ocre-solid" />
            <span>Cuestionario PAES</span>
          </button>
        </div>

        {/* CONTAINER DINÁMICO DE PESTAÑAS */}
        <section className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {activeTab === 'timeline' && <NarrativeTimeline />}
              {activeTab === 'gallery' && <AnimasGallery />}
              {activeTab === 'map' && <EcosMap />}
              {activeTab === 'quiz' && <PaesQuiz />}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* MÍNIMA SECCIÓN EXPLICATIVA SOBRE EL CONCEPTO DE LA MUERTE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-comala-950/50 p-6 rounded-xl border border-comala-900">
          <div className="space-y-2">
            <h4 className="font-serif text-base font-semibold text-comala-200 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-ocre-solid" />
              El Concepto de la Muerte en Pedro Páramo
            </h4>
            <p className="text-xs text-comala-400 leading-relaxed font-sans">
              Al leer debes tener claro que, en Comala, <span className="text-comala-350 italic">la muerte civil no tiene ceremonia</span>. Un personaje puede seguir lavando sábanas, galopando a caballo o cobrando deudas eternas de forma verbal. Lo que mata no es la herida, sino la incapacidad de sentir olvido. Las ánimas siguen hablando en la superficie del pueblo porque carecen de oraciones que las rediman.
            </p>
          </div>
          <div className="space-y-2">
            <h5 className="font-serif text-base font-semibold text-comala-200 flex items-center gap-1.5">
              <VolumeX className="w-4 h-4 text-ocre-solid" />
              El Rol Fatídico de los Ecos y la plaza
            </h5>
            <p className="text-xs text-comala-400 leading-relaxed font-sans">
              A diferencia de los espectros clásicos ingleses o góticos, los ruidos en Comala tienen masa física. Juan Preciado no fallece por manos espectrales, sino porque el eco de la plaza principal acumulado durante sesenta años le entra por el laberinto timpánico hasta taparle las vías aéreas y obligarlo a ahogarse en polvo.
            </p>
          </div>
        </div>
      </main>

      {/* FOOTER DESOLADOR CON CITA CÉLEBRE */}
      <footer className="bg-[#0b0808] border-t border-comala-900/80 py-10 text-center mt-12">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <p className="font-serif text-lg md:text-xl text-comala-400 italic">
            &ldquo;Me cruzaré de brazos y Comala se morirá de hambre. Y así lo hizo.&rdquo;
          </p>
          <div className="text-xs font-mono text-comala-550 uppercase">
            — Sentencia final de Pedro Páramo por la muerte de Susana San Juan.
          </div>
          <div className="border-t border-comala-900/60 max-w-sm mx-auto pt-4 text-[10px] text-comala-600 font-mono">
            Desarrollado para Estudiantes de Enseñanza Media en Chile • 2026.
          </div>
        </div>
      </footer>
    </div>
  );
}
