import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRIMESTER_DATA } from '../constants';
import { Subject, Activity } from '../types';
import { 
  ChevronRight, 
  ChevronDown, 
  Laptop, 
  BookOpen, 
  ExternalLink, 
  Code, 
  Copy, 
  Check, 
  Sparkles,
  Calendar
} from 'lucide-react';
import { cn } from '../lib/utils';

function CodeBlock({ code, language }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-3 rounded-2xl overflow-hidden border border-slate-700/60 bg-slate-950 text-slate-100 shadow-md">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs font-mono text-slate-400">
        <span className="flex items-center gap-1.5 font-semibold text-blue-400">
          <Code size={14} />
          {language ? `${language.toUpperCase()} • Arduino Sketch` : 'Código Arduino'}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded-lg transition-colors"
          title="Copiar código"
        >
          {copied ? (
            <>
              <Check size={12} className="text-emerald-400" />
              <span className="text-emerald-400 font-bold">Copiado!</span>
            </>
          ) : (
            <>
              <Copy size={12} />
              <span>Copiar</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs font-mono overflow-x-auto leading-relaxed text-blue-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface ActivityCardProps {
  key?: string;
  activity: Activity;
  index: number;
}

function ActivityCard({ activity, index }: ActivityCardProps) {
  return (
    <motion.div
      initial={{ x: -16, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: index * 0.08 }}
      className="bg-white/60 backdrop-blur-sm p-6 rounded-[2rem] border border-white/50 shadow-sm flex flex-col gap-3.5 hover:shadow-md hover:border-blue-200 transition-all"
    >
      <div>
        <h4 className="font-bold text-blue-950 text-base mb-1.5 flex items-center gap-2">
          {activity.title}
        </h4>
        <p className="text-blue-800/80 text-sm leading-relaxed">{activity.description}</p>
      </div>

      {activity.code && (
        <CodeBlock code={activity.code} language={activity.codeLanguage} />
      )}

      {activity.link && (
        <a 
          href={activity.link} 
          target="_blank" 
          rel="noreferrer"
          className="w-fit flex items-center gap-2 text-xs font-bold text-blue-600 bg-blue-50/80 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-full border border-blue-200/60 shadow-xs transition-all"
        >
          <span>Ver Atividade Completa</span>
          <ExternalLink size={13} />
        </a>
      )}

      {activity.justification && (
        <div className="pt-3 border-t border-blue-100/60 flex flex-col gap-1">
          <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-wider">
            Competências & Habilidades
          </span>
          <p className="text-xs text-blue-600/90 font-medium">{activity.justification}</p>
        </div>
      )}
    </motion.div>
  );
}

export function SubjectAreas() {
  const [activeTrimester, setActiveTrimester] = useState<1 | 2>(2);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const currentData = TRIMESTER_DATA[activeTrimester] || TRIMESTER_DATA[2];

  const handleTrimesterChange = (trim: 1 | 2) => {
    setActiveTrimester(trim);
    setSelectedId(null);
  };

  const renderSubjectList = (list: Subject[], icon: ReactNode, title: string) => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2.5 px-3 mb-1">
        <span className="p-2 bg-blue-100/80 rounded-xl text-blue-600 shadow-xs">
          {icon}
        </span>
        <div className="flex items-center justify-between flex-1">
          <h3 className="font-black text-blue-900 uppercase tracking-widest text-xs">{title}</h3>
          <span className="text-[11px] font-bold text-blue-400 bg-white/70 px-2.5 py-0.5 rounded-full border border-blue-100">
            {list.length} {list.length === 1 ? 'matéria' : 'matérias'}
          </span>
        </div>
      </div>
      
      {list.map((subject) => {
        const isOpen = selectedId === subject.id;
        return (
          <div key={subject.id} className="relative">
            <button
              onClick={() => setSelectedId(isOpen ? null : subject.id)}
              className={cn(
                "w-full flex items-center justify-between p-6 rounded-[2.5rem] transition-all duration-300 border shadow-xs",
                isOpen 
                  ? "bg-blue-600 text-white border-blue-500 shadow-blue-200/60" 
                  : "bg-white/80 text-blue-900 border-white/60 hover:bg-white hover:border-blue-200 hover:translate-x-1"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-base md:text-lg">{subject.name}</span>
                <span className={cn(
                  "text-[10px] font-extrabold px-2.5 py-0.5 rounded-full",
                  isOpen 
                    ? "bg-white/20 text-white" 
                    : "bg-blue-50 text-blue-500 border border-blue-100"
                )}>
                  {subject.activities.length} {subject.activities.length === 1 ? 'atividade' : 'atividades'}
                </span>
              </div>
              {isOpen ? <ChevronDown size={22} /> : <ChevronRight size={22} className="opacity-40" />}
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 md:p-4 flex flex-col gap-3.5 mt-2">
                    {subject.activities.map((activity, idx) => (
                      <ActivityCard key={`${subject.id}-${idx}`} activity={activity} index={idx} />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );

  return (
    <section id="materias" className="flex flex-col gap-10">
      {/* Header & Trimester Toggle */}
      <div className="flex flex-col items-center gap-6 text-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100 mb-3">
            <Sparkles size={13} />
            <span>Ano Letivo • Ensino Médio & Técnico</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-blue-900 tracking-tight mb-2">
            Meu Aprendizado
          </h2>
          <p className="text-blue-600/80 text-sm font-medium max-w-md mx-auto">
            Explore as produções, relatórios e projetos práticos desenvolvidos em cada trimestre.
          </p>
        </div>

        {/* Trimestre Selector Switch */}
        <div className="bg-white/70 backdrop-blur-md p-1.5 rounded-full border border-white/60 shadow-md shadow-blue-100/80 flex items-center gap-1 relative z-20">
          <button
            onClick={() => handleTrimesterChange(1)}
            className={cn(
              "px-6 py-2.5 rounded-full text-xs font-bold transition-all relative cursor-pointer",
              activeTrimester === 1 
                ? "bg-blue-600 text-white shadow-sm" 
                : "text-blue-700 hover:text-blue-900 hover:bg-blue-50/50"
            )}
          >
            <span className="flex items-center gap-2">
              <Calendar size={13} />
              1º Trimestre
            </span>
          </button>

          <button
            onClick={() => handleTrimesterChange(2)}
            className={cn(
              "px-6 py-2.5 rounded-full text-xs font-bold transition-all relative cursor-pointer",
              activeTrimester === 2 
                ? "bg-blue-600 text-white shadow-sm" 
                : "text-blue-700 hover:text-blue-900 hover:bg-blue-50/50"
            )}
          >
            <span className="flex items-center gap-2">
              <Calendar size={13} />
              2º Trimestre
              <span className={cn(
                "text-[9px] uppercase px-1.5 py-0.5 rounded-full font-black",
                activeTrimester === 2 ? "bg-white/20 text-white" : "bg-blue-100 text-blue-600"
              )}>
                Novo
              </span>
            </span>
          </button>
        </div>
      </div>

      {/* Subjects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTrimester}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.25 }}
          className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start"
        >
          {/* Coluna Geral */}
          {renderSubjectList(currentData.general, <BookOpen size={18} />, "Base Comum (BNCC)")}

          {/* Coluna Técnica */}
          {renderSubjectList(currentData.technical, <Laptop size={18} />, "Formação Técnica")}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

