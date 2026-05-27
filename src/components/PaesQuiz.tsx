import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { quizQuestions } from '../data/questions';
import { CheckCircle2, XCircle, Award, RefreshCw, ChevronRight, HelpCircle, BookCheck } from 'lucide-react';

export default function PaesQuiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [wrongQuestions, setWrongQuestions] = useState<number[]>([]);

  const question = quizQuestions[currentIdx];

  const handleOptionSelect = (optionIdx: number) => {
    if (isAnswered) return;
    setSelectedOptIdx(optionIdx);
    setIsAnswered(true);

    const isCorrect = optionIdx === question.answerIndex;
    if (isCorrect) {
      setScore(prev => prev + 1);
    } else {
      setWrongQuestions(prev => [...prev, question.number]);
    }
  };

  const handleNext = () => {
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptIdx(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
    setWrongQuestions([]);
  };

  // Chilean student performance evaluation
  const getPerformanceFeedback = () => {
    const percentage = (score / quizQuestions.length) * 100;
    if (percentage === 100) {
      return {
        title: '¡Nivel Dios de los Ecos! (1000 Puntos PAES)',
        desc: 'Dominas la novela de cabo a rabo. Eres capaz de desenredar la polifonía y los saltos narrativos de Juan Rulfo sin despeinarte. ¡Te espera un puntaje nacional en Competencia Lectora!',
        color: 'text-ocre-solid'
      };
    } else if (percentage >= 80) {
      return {
        title: '¡Cacique Lector de Comala! (850 - 950 Puntos)',
        desc: 'Excelente comprensión lectora. Entiendes las alegorías espaciales de la Media Luna y la psicología de los espectros. Fallaste un detalle menor, pero tienes clarísimo el Realismo Mágico.',
        color: 'text-amber-500'
      };
    } else if (percentage >= 50) {
      return {
        title: 'Tejedores de Ilusión (600 - 800 Puntos)',
        desc: 'Vas por muy buen camino, pero los murmullos de Comala te jugaron una pequeña trampa. Te sugerimos repasar el hilo narrativo de Pedro Páramo o mirar nuestro mapa conceptual interactivo de ecos.',
        color: 'text-orange-400'
      };
    } else {
      return {
        title: 'Alma en pena vagando... (Bajo los 550 Puntos)',
        desc: 'Te desorientaste en la arena de Comala, como le pasó a Juan Preciado. ¡No te asustes! La estructura fragmentaria es difícil al principio. Dale otra leída a las fichas de las ánimas y repite el test.',
        color: 'text-red-400'
      };
    }
  };

  const fb = getPerformanceFeedback();

  return (
    <div className="max-w-3xl mx-auto bg-comala-950 border border-comala-900 rounded-xl overflow-hidden shadow-2xl">
      
      {/* Header del cuestionario */}
      <div className="bg-comala-900 border-b border-comala-800 p-5 flex items-center justify-between">
        <div>
          <span className="text-[10px] tracking-wider uppercase font-mono text-ocre-solid">
            PREPARACIÓN OFICIAL PAES • CHILE
          </span>
          <h3 className="text-xl font-serif font-bold text-comala-100 mt-1">
            Ensayo Pedro Páramo
          </h3>
        </div>
        {!showResults && (
          <div className="bg-comala-950 text-xs font-mono py-1.5 px-3 rounded text-comala-400 border border-comala-800">
            Pregunta {currentIdx + 1} de {quizQuestions.length}
          </div>
        )}
      </div>

      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Categoría Evaluada por el DEMRE */}
              <div className="flex items-center gap-1.5 text-xs text-comala-405 font-mono">
                <HelpCircle className="w-3.5 h-3.5 text-ocre-solid" />
                <span>Habilidad DEMRE:</span>
                <span className="text-comala-300 font-semibold">{question.paesCategory}</span>
              </div>

              {/* Texto de la Pregunta */}
              <h4 className="text-lg md:text-xl font-serif text-comala-100 font-medium leading-relaxed">
                {question.questionText}
              </h4>

              {/* Botones de Opciones */}
              <div className="space-y-3">
                {question.options.map((option, idx) => {
                  let btnStyle = 'bg-comala-900/60 border-comala-800 hover:border-comala-700 text-comala-300';
                  
                  if (isAnswered) {
                    if (idx === question.answerIndex) {
                      // Correct answer
                      btnStyle = 'bg-emerald-950/40 border-emerald-500 text-emerald-200';
                    } else if (idx === selectedOptIdx) {
                      // Selected incorrect answer
                      btnStyle = 'bg-red-950/40 border-red-500 text-red-200';
                    } else {
                      // Unselected remaining ones
                      btnStyle = 'bg-comala-950/40 border-comala-900 text-comala-500 opacity-60';
                    }
                  }

                  return (
                    <button
                      id={`quiz-option-q${question.number}-${idx}`}
                      key={idx}
                      onClick={() => handleOptionSelect(idx)}
                      disabled={isAnswered}
                      className={`cursor-pointer w-full text-left p-4 rounded-lg border transition-all text-sm/relaxed flex items-start gap-3 select-none ${btnStyle}`}
                    >
                      {/* Círculo indicador */}
                      <span className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-[10px] font-mono border ${
                        isAnswered && idx === question.answerIndex
                          ? 'bg-emerald-500 border-emerald-600 text-comala-950 font-bold'
                          : isAnswered && idx === selectedOptIdx
                          ? 'bg-red-500 border-red-650 text-comala-950 font-bold'
                          : 'bg-comala-950 border-comala-750 text-comala-400'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{option.substring(3)}</span>
                    </button>
                  );
                })}
              </div>

              {/* Retroalimentación Interactiva */}
              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-5 rounded-lg border bg-comala-900/50 border-comala-800 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      {selectedOptIdx === question.answerIndex ? (
                        <div className="flex items-center gap-1.5 text-emerald-450 font-semibold text-sm font-sans">
                          <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                          ¡Alternativa Correcta!
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-red-450 font-semibold text-sm font-sans">
                          <XCircle className="w-5 h-5 text-red-500" />
                          ¡Incorrecta! La clave era la {String.fromCharCode(65 + question.answerIndex)}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-xs text-comala-300 leading-relaxed font-sans mt-1">
                      <span className="font-mono text-ocre-solid uppercase font-bold block mb-1">Clave de Retroalimentación:</span>
                      {question.explanation}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Botón Siguiente */}
              {isAnswered && (
                <div className="flex justify-end pt-2">
                  <button
                    id="btn-quiz-next"
                    onClick={handleNext}
                    className="cursor-pointer bg-ocre-solid hover:bg-ocre-hover text-comala-950 font-semibold py-2.5 px-6 rounded-md text-sm transition-all flex items-center gap-1 shadow-md shadow-ocre-solid/10"
                  >
                    <span>{currentIdx === quizQuestions.length - 1 ? 'Ver Diagnóstico' : 'Siguiente Pregunta'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            // Pantalla de Resultados Finales
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-6"
            >
              <div className="inline-flex items-center justify-center p-4 rounded-full bg-ocre-solid/10 border-2 border-ocre-solid mb-2 animate-ghost-float">
                <Award className="w-12 h-12 text-ocre-solid" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase text-comala-450 tracking-widest block">
                  Cuestionario Completado
                </span>
                <h3 className="text-3xl font-serif font-bold text-comala-100">
                  Tu Resultado: <span className="text-ocre-solid">{score} / {quizQuestions.length}</span>
                </h3>
                <span className="text-sm font-mono text-comala-500 block">
                  Equivale al {(score / quizQuestions.length) * 100}% de logro
                </span>
              </div>

              {/* Cuadro de Evaluación customizada */}
              <div className="bg-comala-900 border border-comala-800 p-5 rounded-xl max-w-xl mx-auto space-y-2 text-left shadow-lg">
                <h5 className={`font-serif text-lg font-bold flex items-center gap-2 ${fb.color}`}>
                  <BookCheck className="w-5 h-5 text-ocre-solid shrink-0" />
                  {fb.title}
                </h5>
                <p className="text-sm text-comala-300 leading-relaxed font-sans">
                  {fb.desc}
                </p>
              </div>

              {/* Recomendaciones de estudio */}
              {wrongQuestions.length > 0 && (
                <div className="text-left max-w-xl mx-auto text-xs text-comala-400 font-sans space-y-1.5 pt-2">
                  <span className="font-bold text-comala-300 block font-mono uppercase tracking-wider">
                    Temas sugeridos que deberías repasar:
                  </span>
                  <ul className="list-disc list-inside space-y-1 pl-1">
                    {wrongQuestions.includes(1) && <li>Estética y geografía mística de Comala.</li>}
                    {wrongQuestions.includes(2) && <li>Polifonía y voces de ultratumba (Diálogos del ataúd).</li>}
                    {wrongQuestions.includes(3) && <li>Rol ético-social del Padre Rentería y amiguismos de poder.</li>}
                    {wrongQuestions.includes(4) && <li>Tiranía agraria, "brazos cruzados" de Pedro y su impacto espacial.</li>}
                    {wrongQuestions.includes(5) && <li>Metamorfosis física (El desmoronamiento mineral de Pedro).</li>}
                  </ul>
                </div>
              )}

              {/* Botón Reiniciar */}
              <div className="pt-4">
                <button
                  id="btn-quiz-reset"
                  onClick={handleReset}
                  className="cursor-pointer bg-comala-900 hover:bg-comala-800 border border-comala-800 text-comala-250 font-semibold py-2.5 px-6 rounded-md text-sm transition-all flex items-center justify-center gap-2 mx-auto"
                >
                  <RefreshCw className="w-4 h-4 text-ocre-solid" />
                  <span>Volver a Intentar</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
