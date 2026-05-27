import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { mapNodes } from '../data/map';
import { MapPin, Info, ArrowRight, Quote, BookCheck, RefreshCw } from 'lucide-react';

export default function EcosMap() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('plaza-principal');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const selectedNode = mapNodes.find(node => node.id === selectedNodeId) || mapNodes[0];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
      {/* Intro al mapa */}
      <div className="xl:col-span-12 bg-comala-900 border border-comala-800 p-5 rounded-lg shadow-xl mb-2">
        <h3 className="text-xl font-serif text-ocre-solid mb-2 flex items-center gap-2">
          <MapPin className="w-5 h-5 text-ocre-solid" />
          El Mapa de Ecos y Geografía Simbólica
        </h3>
        <p className="text-sm text-comala-300 leading-relaxed">
          Comala no es solo polvo y silencio; es una <span className="text-ocre-solid font-semibold">cartografía fantasmagórica</span> donde el norte y el sur se disuelven. Las locaciones no representan simples puntos habitables, sino prisiones morales e ideológicas conectadas entre sí por el pecado, el arrepentimiento y el paso del cacique. Explora interactuando con los ecos del mapa conceptual:
        </p>
      </div>

      {/* Plano del mapa interactivo (Izquierda/Columnas) */}
      <div className="xl:col-span-7 bg-comala-950 border border-comala-900 rounded-xl p-4 shadow-xl select-none relative overflow-hidden">
        
        {/* Fondo con textura cartográfica */}
        <div className="absolute inset-0 opacity-15 pointer-events-none comala-noise-bg" />
        
        <div className="relative w-full aspect-[4/3] rounded-lg bg-comala-950/80 border border-comala-900 overflow-hidden">
          
          {/* Líneas de conexión SVG */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3e332d" />
                <stop offset="50%" stopColor="#c09250" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#3e332d" />
              </linearGradient>
            </defs>
            {/* Dibujar las líneas de conexión basadas en los datos de conexión de cada nodo */}
            {mapNodes.map(node => {
              return node.connectedTo.map(targetId => {
                const targetNode = mapNodes.find(n => n.id === targetId);
                if (!targetNode) return null;
                // Evitamos dibujar duplicados dibujando sólo si origin.id < target.id
                if (node.id > targetId) return null;

                return (
                  <motion.line
                    key={`${node.id}-${targetId}`}
                    x1={`${node.coordinates.x}%`}
                    y1={`${node.coordinates.y}%`}
                    x2={`${targetNode.coordinates.x}%`}
                    y2={`${targetNode.coordinates.y}%`}
                    stroke="url(#beam)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ strokeDashoffset: 0 }}
                    animate={{ strokeDashoffset: -20 }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
                  />
                );
              });
            })}
          </svg>

          {/* Render de los Nodos del mapa */}
          {mapNodes.map(node => {
            const isSelected = selectedNodeId === node.id;
            const isHovered = hoveredNodeId === node.id;

            return (
              <div
                id={`map-node-trigger-${node.id}`}
                key={node.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{ left: `${node.coordinates.x}%`, top: `${node.coordinates.y}%` }}
                onClick={() => setSelectedNodeId(node.id)}
                onMouseEnter={() => setHoveredNodeId(node.id)}
                onMouseLeave={() => setHoveredNodeId(null)}
              >
                {/* Doble círculo pulsante para indicar misticismo */}
                <span className={`absolute inset-0 rounded-full scale-150 transition-all ${
                  isSelected ? 'bg-ocre-solid/10 animate-ping' : 'bg-transparent'
                }`} />

                <div className={`p-1.5 md:p-2 rounded-full border-2 transition-all duration-300 relative ${
                  isSelected
                    ? 'bg-ocre-solid border-comala-950 scale-115 text-comala-950 shadow-md shadow-ocre-solid/40'
                    : 'bg-comala-900 border-comala-700 text-comala-350 hover:border-ocre-solid hover:scale-110 hover:text-ocre-hover'
                }`}>
                  <MapPin className="w-4.5 h-4.5 md:w-5.5 md:h-5.5" />
                </div>

                {/* Globo tooltip de nombre */}
                <div className={`absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap bg-comala-950/95 border border-comala-800 text-[10px] md:text-xs font-serif p-1 px-2.5 rounded transition-all duration-300 ${
                  isSelected || isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
                }`}>
                  <span className={isSelected ? 'text-ocre-solid font-semibold' : 'text-comala-200'}>
                    {node.name}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Gráfico leyendas esquemático de brújula o viento */}
          <div className="absolute right-4 bottom-4 text-right pointer-events-none font-mono text-[9px] text-comala-500 bg-comala-950/80 p-2 rounded border border-comala-900 space-y-0.5">
            <span className="block font-bold text-comala-400">RUMBO DESOLADO</span>
            <span className="block italic">N: Los Confines de Sayula</span>
            <span className="block italic">S: La barda de la Media Luna</span>
            <span className="block italic">O: El camino hacia la cuesta</span>
          </div>

          <div className="absolute left-4 top-4 pointer-events-none">
            <span className="text-[10px] font-mono uppercase bg-comala-900/90 text-ocre-solid border border-comala-800 py-1 px-2 rounded">
              Ecosistemas del Alma
            </span>
          </div>
        </div>

        {/* Guía rápida de interacciones de rutas */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-4 text-xs font-mono text-comala-450 border-t border-comala-900 pt-3">
          <span className="flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 text-comala-600" /> Clickea los hitos del mapa para examinar la geografía.
          </span>
          <span className="text-ocre-solid/90 text-[11px]">
            Conexiones de rezos marcadas en puntos.
          </span>
        </div>
      </div>

      {/* Ficha explicativa del nodo (Derecha) */}
      <div className="xl:col-span-5 bg-comala-950 border border-comala-900 rounded-xl p-6 shadow-2xl relative">
        <div className="absolute top-2 right-2 border-comala-900 pointer-events-none">
          <Info className="w-12 h-12 text-comala-900" />
        </div>

        <AnimatePresence mode="wait">
          {selectedNode && (
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-ocre-solid bg-comala-900 border border-comala-800 py-0.5 px-2 rounded">
                  Espacio Narrativo
                </span>
                <h4 className="text-2xl font-serif font-bold text-comala-100 mt-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-ocre-solid" />
                  {selectedNode.name}
                </h4>
              </div>

              {/* Definición general del lugar */}
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-mono text-comala-450 block">Atmósfera Física:</span>
                <p className="text-sm font-sans text-comala-300 leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              {/* Simbolismo */}
              <div className="space-y-1 bg-comala-900/30 p-3 rounded-lg border border-comala-900">
                <span className="text-[10px] uppercase font-mono text-ocre-solid block font-semibold">Valor Simbólico:</span>
                <p className="text-sm font-serif italic text-comala-250">
                  {selectedNode.symbolism}
                </p>
              </div>

              {/* Citas Claves dadas en este lugar */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-mono text-comala-450 block flex items-center gap-1">
                  <Quote className="w-3 h-3 text-ocre-solid" /> Ecos y voces que retumban aquí:
                </span>
                <div className="space-y-2">
                  {selectedNode.historicalQuotes.map((quote, idx) => (
                    <div key={idx} className="bg-comala-900/50 p-3 rounded border-l-2 border-comala-700 italic text-xs text-comala-300 font-serif">
                      &ldquo;{quote.replace(/"/g, '')}&rdquo;
                    </div>
                  ))}
                </div>
              </div>

              {/* Guía PAES */}
              <div className="bg-ocre-solid/10 border border-ocre-solid/35 p-4 rounded-lg space-y-1">
                <h5 className="text-xs font-mono uppercase text-ocre-solid font-bold flex items-center gap-1">
                  <BookCheck className="w-4 h-4 text-ocre-solid" />
                  ¿Cómo se pregunta en la PAES?
                </h5>
                <p className="text-xs text-comala-300 leading-relaxed font-sans">
                  {selectedNode.paesLink}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
