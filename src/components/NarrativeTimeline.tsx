import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { plotTimeline } from '../data/plot';
import { BookOpen, User, Calendar, MapPin, Sparkles, BookCheck } from 'lucide-react';

export default function NarrativeTimeline() {
  const [activeTimeline, setActiveTimeline] = useState<'juan' | 'pedro'>('juan');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const filteredNodes = plotTimeline.filter(node => node.timelineType === activeTimeline).sort((a,b) => a.order - b.order);

  const selectedNode = plotTimeline.find(node => node.id === selectedNodeId) || filteredNodes[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Explicación de la fragmentación en Comala */}
      <div className="lg:col-span-12 bg-comala-900 border border-comala-800 p-5 rounded-lg shadow-xl mb-2">
        <h3 className="text-xl font-serif text-ocre-solid mb-2 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-ocre-solid" />
          La Estructura Fragmentada de Juan Rulfo
        </h3>
        <p className="text-sm text-comala-300 leading-relaxed">
          En <em className="text-comala-100 font-serif">Pedro Páramo</em>, el tiempo no avanza de forma recta como en el colegio. Rulfo rompió lo lineal para confundir aposta la vida y la muerte, la lucidez y el delirio. Para facilitártelo, ordenamos pedagógicamente los <span className="text-ocre-solid font-semibold">dos grandes hilos de voz</span> que trenzan la novela. Haz clic para viajar en el tiempo histórico o de ultratumba:
        </p>
        
        {/* Switcheador de Hilos */}
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            id="tab-btn-juan-timeline"
            onClick={() => {
              setActiveTimeline('juan');
              setSelectedNodeId(null);
            }}
            className={`flex-1 py-3 px-4 rounded-md transition-all font-sans text-sm font-semibold flex items-center justify-center gap-2 border ${
              activeTimeline === 'juan'
                ? 'bg-ocre-solid text-comala-950 border-ocre-hover shadow-lg shadow-ocre-solid/10'
                : 'bg-comala-950 text-comala-400 border-comala-800 hover:text-comala-200'
            }`}
          >
            <User className="w-4 h-4" />
            <div className="text-left">
              <span className="block text-xs uppercase tracking-wider leading-none">Hilo de Ultratumba</span>
              <span className="block text-sm/tight">Juan Preciado (El Hijo)</span>
            </div>
          </button>

          <button
            id="tab-btn-pedro-timeline"
            onClick={() => {
              setActiveTimeline('pedro');
              setSelectedNodeId(null);
            }}
            className={`flex-1 py-3 px-4 rounded-md transition-all font-sans text-sm font-semibold flex items-center justify-center gap-2 border ${
              activeTimeline === 'pedro'
                ? 'bg-ocre-solid text-comala-950 border-ocre-hover shadow-lg shadow-ocre-solid/10'
                : 'bg-comala-950 text-comala-400 border-comala-800 hover:text-comala-200'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <div className="text-left">
              <span className="block text-xs uppercase tracking-wider leading-none">Hilo Histórico</span>
              <span className="block text-sm/tight">Pedro Páramo (El Padre)</span>
            </div>
          </button>
        </div>
      </div>

      {/* Lista del Timeline Recortado (Izquierda/Columnas) */}
      <div className="lg:col-span-5 space-y-4">
        <h4 className="text-xs uppercase tracking-wider text-comala-400 font-mono flex items-center gap-1">
          <span>Estaciones del viaje:</span>
          <span className="text-ocre-solid font-bold">{activeTimeline === 'juan' ? 'Búsqueda espiritual (Presente aparente)' : 'Tiranía feudal (Pasado histórico)'}</span>
        </h4>
        
        <div className="space-y-2 relative pl-4 border-l border-comala-800 py-1">
          {filteredNodes.map((node, index) => {
            const isSelected = selectedNode.id === node.id;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                onClick={() => setSelectedNodeId(node.id)}
                className={`relative group cursor-pointer p-3 rounded-lg border transition-all ${
                  isSelected
                    ? 'bg-comala-800/80 border-ocre-solid text-comala-50'
                    : 'bg-comala-950/60 border-comala-900 text-comala-400 hover:border-comala-700 hover:text-comala-250'
                }`}
                id={`timeline-node-${node.id}`}
              >
                {/* Indicador de nodo */}
                <div className={`absolute -left-[21px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border transition-all ${
                  isSelected ? 'bg-ocre-solid border-comala-950 scale-125' : 'bg-comala-900 border-comala-700'
                }`} />

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-mono mb-1 text-ocre-solid/90 bg-comala-900/80 p-0.5 px-1.5 rounded uppercase">
                      Hito {node.order}
                    </span>
                    <h5 className={`font-serif text-base leading-tight font-medium ${isSelected ? 'text-ocre-solid' : 'text-comala-200'}`}>
                      {node.title}
                    </h5>
                    <p className="text-xs text-comala-400 font-sans mt-1 line-clamp-1">
                      {node.subtitle}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-comala-500 whitespace-nowrap mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-comala-600 inline" /> {node.location.split('/')[0]}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detalle ampliado del hito activo (Derecha) */}
      <div className="lg:col-span-7 bg-comala-950 border-2 border-comala-900 rounded-xl overflow-hidden p-6 shadow-2xl relative">
        <div className="absolute right-3 top-3 opacity-10 select-none">
          {activeTimeline === 'juan' ? (
            <span className="text-7xl font-serif">J</span>
          ) : (
            <span className="text-7xl font-serif">P</span>
          )}
        </div>

        <AnimatePresence mode="wait">
          {selectedNode && (
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs uppercase bg-comala-900 border border-comala-800 text-ocre-solid font-mono py-1 px-2.5 rounded">
                    Estación {selectedNode.order} • {activeTimeline === 'juan' ? 'Juan Preciado' : 'Pedro Páramo'}
                  </span>
                  <span className="text-[11px] font-mono text-comala-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-ocre-solid" />
                    {selectedNode.location}
                  </span>
                </div>
                <h4 className="text-2xl font-serif text-comala-100 font-bold leading-tight">
                  {selectedNode.title}
                </h4>
                <p className="text-xs italic text-comala-400 font-serif mt-1">
                  &ldquo;{selectedNode.subtitle}&rdquo;
                </p>
              </div>

              {/* Cita Clave del Libro */}
              <div className="bg-comala-920 border-l-4 border-scre-solid p-4 rounded-r-md bg-comala-900/50">
                <p className="text-base text-comala-200 font-serif italic relative z-10">
                  {selectedNode.keyQuote}
                </p>
                <div className="text-right text-[11px] font-mono text-ocre-solid mt-2">
                  — Juan Rulfo, Pedro Páramo.
                </div>
              </div>

              {/* Descripción Narrativa */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono uppercase tracking-wider text-comala-300">Resumen e Hilo del Suceso:</h5>
                <p className="text-sm font-sans text-comala-300 leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              {/* Análisis Literario Crítico */}
              <div className="border-t border-comala-900 pt-4">
                <h5 className="text-xs font-mono uppercase tracking-wider text-ocre-solid mb-1.5 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  ¿Por qué es clave esto en el libro?
                </h5>
                <p className="text-sm font-serif italic text-comala-200 leading-relaxed">
                  {selectedNode.analysis}
                </p>
              </div>

              {/* Caja de Ayuda para el examen de Selección chileno */}
              <div className="bg-ocre-solid/5 border border-ocre-solid/35 p-4 rounded-lg">
                <h5 className="text-xs font-mono uppercase text-ocre-solid font-bold mb-1 flex items-center gap-1">
                  <BookCheck className="w-4 h-4 text-ocre-solid" />
                  ¡ESTUDIA ESTO PARA LA PAES!
                </h5>
                <span className="text-xs text-comala-300 leading-relaxed block font-sans">
                  {selectedNode.paesTip}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
