import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { charactersData } from '../data/characters';
import { Sparkles, MessageCircle, Volume2, HelpCircle, UserCheck } from 'lucide-react';

export default function AnimasGallery() {
  const [selectedCharId, setSelectedCharId] = useState<string>('pedro-paramo');
  const [activeWhisper, setActiveWhisper] = useState<string | null>(null);
  const [isWhispering, setIsWhispering] = useState<boolean>(false);

  const selectedChar = charactersData.find(char => char.id === selectedCharId) || charactersData[0];

  const handleWhisper = (whisper: string) => {
    setActiveWhisper(whisper);
    setIsWhispering(true);
    // Auto-dim the active whisper after 8 seconds
    const timer = setTimeout(() => {
      setIsWhispering(false);
    }, 8500);
    return () => clearTimeout(timer);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Intro a las ánimas */}
      <div className="lg:col-span-12 bg-comala-900 border border-comala-800 p-5 rounded-lg shadow-xl mb-2">
        <h3 className="text-xl font-serif text-ocre-solid mb-2 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-ocre-solid" />
          La Galería de Ánimas en Pena
        </h3>
        <p className="text-sm text-comala-300 leading-relaxed">
          En Comala, la línea entre vivos y muertos se ha disuelto por completo. Las personas con las que dialogas no son de carne y hueso; son <span className="text-ocre-solid font-semibold">ánimas que flotan suspendidas en el polvo caliente</span>, atrapadas por rencores rezagados, promesas inconclusas o la incapacidad de expiar sus pecados bajo la tiranía del cacique. Selecciona un anima para revelar su ficha crítica y oír sus murmullos eternos:
        </p>

        {/* Listado de pestañitas rápidas en móviles */}
        <div className="flex flex-wrap gap-2 mt-4">
          {charactersData.map(char => (
            <button
              id={`btn-char-${char.id}`}
              key={char.id}
              onClick={() => {
                setSelectedCharId(char.id);
                setActiveWhisper(null);
                setIsWhispering(false);
              }}
              className={`flex-1 min-w-[130px] font-sans text-xs py-2 px-3 rounded-md border text-center transition-all font-semibold ${
                selectedCharId === char.id
                  ? 'bg-ocre-solid text-comala-950 border-ocre-hover shadow-md'
                  : 'bg-comala-950 text-comala-400 border-comala-900 hover:text-comala-200'
              }`}
            >
              {char.name}
            </button>
          ))}
        </div>
      </div>

      {/* Menú de selección lateral (Escritorio) y Ficha (Derecha) */}
      <div className="lg:col-span-4 hidden lg:flex flex-col gap-2 bg-comala-950/40 p-3 rounded-lg border border-comala-900">
        <span className="text-[10px] uppercase font-mono tracking-wider text-comala-500 px-3 mb-1">
          Lista de Registros Espirituales
        </span>
        {charactersData.map(char => (
          <div
            id={`selector-char-${char.id}`}
            key={char.id}
            onClick={() => {
              setSelectedCharId(char.id);
              setActiveWhisper(null);
              setIsWhispering(false);
            }}
            className={`cursor-pointer p-3 rounded-md border transition-all flex items-center gap-3 ${
              selectedCharId === char.id
                ? 'bg-comala-800 border-ocre-solid text-comala-100 shadow-mdTranslate-x-1'
                : 'bg-comala-950/80 border-comala-900 text-comala-400 hover:border-comala-800 hover:text-comala-250'
            }`}
          >
            <div className={`w-2.5 h-2.5 rounded-full ${
              selectedCharId === char.id ? 'bg-ocre-solid shadow-md shadow-ocre-solid/40 animate-pulse' : 'bg-comala-700'
            }`} />
            <div>
              <h4 className="font-serif text-sm font-semibold leading-tight">{char.name}</h4>
              <span className="text-[10px] text-comala-450 font-mono italic block mt-0.5 line-clamp-1">{char.vitalData}</span>
            </div>
          </div>
        ))}

        {/* Nota ambiente de murmullos */}
        <div className="mt-6 p-4 rounded bg-comala-900/25 border border-dashed border-comala-800 text-center">
          <p className="text-xs text-comala-400 italic font-serif">
            &ldquo;Este pueblo está lleno de ecos. Si cierras los ojos, puedes oír los murmullos de quienes ya partieron...&rdquo;
          </p>
        </div>
      </div>

      {/* Ficha Crítica Ampliada (Derecha) */}
      <div className="lg:col-span-8 bg-comala-950 border border-comala-900 rounded-xl overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedChar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-12"
          >
            {/* Imagen Generada */}
            <div className="md:col-span-5 relative h-72 md:h-full min-h-[300px] bg-comala-900">
              <img
                src={selectedChar.imageSrc}
                alt={`Generación artística de ${selectedChar.name}`}
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Overlay sepia degradado */}
              <div className="absolute inset-0 bg-gradient-to-t from-comala-950 via-comala-950/20 to-transparent md:bg-gradient-to-r md:from-transparent md:to-comala-950" />
              
              <div className="absolute bottom-4 left-4 right-4 md:hidden">
                <span className="text-xs uppercase bg-ocre-solid text-comala-950 font-mono py-0.5 px-2 rounded-sm font-semibold tracking-wider">
                  Ánima Seleccionada
                </span>
                <h3 className="text-2xl font-serif font-bold text-comala-50 mt-1 leading-tight">{selectedChar.name}</h3>
              </div>
            </div>

            {/* Datos y Ficha */}
            <div className="md:col-span-7 p-6 md:p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="hidden md:block">
                  <span className="text-[10px] tracking-widest font-mono uppercase text-ocre-solid bg-comala-900/80 px-2 py-1 rounded">
                    {selectedChar.vitalData}
                  </span>
                  <h3 className="text-3xl font-serif font-bold text-comala-100 mt-2 leading-none">{selectedChar.name}</h3>
                  <p className="text-xs italic font-serif text-comala-400 mt-1.5">{selectedChar.subtitle}</p>
                </div>

                <div className="md:hidden">
                  <span className="text-xs italic text-comala-400 block font-serif">— {selectedChar.subtitle}</span>
                </div>

                {/* Síntesis Crítica de Rulfo */}
                <div className="space-y-1.5 text-sm leading-relaxed text-comala-300">
                  <p>{selectedChar.description}</p>
                </div>

                {/* Simbolismo */}
                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-ocre-solid mb-1 flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5" />
                    Simbolismo en la Novela:
                  </h5>
                  <p className="text-sm font-serif italic text-comala-250 leading-relaxed">
                    {selectedChar.symbolism}
                  </p>
                </div>

                {/* Tip para estudiantes chilenos */}
                <div className="border border-comala-800 p-3 rounded-lg bg-comala-900/30 text-xs text-comala-300 leading-relaxed">
                  {selectedChar.chileanStudentTip}
                </div>
              </div>

              {/* Botón Escuchar Murmullos - Portal de Ecos */}
              <div className="border-t border-comala-900 pt-5 space-y-3">
                <span className="text-xs uppercase font-mono tracking-wider text-comala-400 block">
                  Canalizar Murmullos de {selectedChar.name}:
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedChar.keyWhispers.map((whisper, idx) => (
                    <button
                      id={`btn-whisper-${selectedChar.id}-${idx}`}
                      key={idx}
                      onClick={() => handleWhisper(whisper)}
                      className="cursor-pointer text-xs bg-comala-900 border border-comala-800 py-2 px-3 rounded-md text-comala-300 hover:text-ocre-hover hover:border-ocre-solid/40 transition-all font-sans flex items-center gap-1.5"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-ocre-solid" />
                      Sussuro {idx + 1}
                    </button>
                  ))}
                </div>

                {/* Cuadro de animación del susurro */}
                <AnimatePresence mode="wait">
                  {activeWhisper && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-comala-950 border border-ocre-solid/20 rounded-lg p-3.5 mt-2 relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 p-1 font-mono text-[9px] text-comala-600 uppercase select-none tracking-widest animate-pulse">
                        Ecos de Comala
                      </div>
                      <div className="flex items-start gap-2.5">
                        <MessageCircle className="w-4 h-4 text-ocre-solid shrink-0 mt-0.5 animate-bounce" />
                        <span className={`text-sm font-serif italic text-comala-100 ${isWhispering ? 'animate-murmur' : ''}`}>
                          {activeWhisper}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
