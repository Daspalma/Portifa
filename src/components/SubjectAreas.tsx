import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRIMESTER_DATA } from '../constants';
import { Subject, Activity } from '../types';
import { 
  ChevronDown, 
  Laptop, 
  BookOpen, 
  ExternalLink, 
  Code, 
  Copy, 
  Check, 
  Calendar,
  Layers,
  Sparkles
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
    <div className="mt-3.5 rounded-2xl overflow-hidden border border-slate-800 bg-[#0b1120] text-slate-100 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f172a] border-b border-slate-800/80 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="flex items-center gap-1.5 font-semibold text-sky-400 ml-2">
            <Code size={13} />
            {language ? `${language.toUpperCase()} • Arduino Sketch` : 'Código Arduino'}
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800/90 hover:bg-slate-700 px-3 py-1 rounded-lg transition-all cursor-pointer border border-slate-700/60 shadow-xs"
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
      <pre className="p-4 text-xs font-mono overflow-x-auto leading-relaxed text-sky-100/90">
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
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.06, duration: 0.25 }}
      className="bg-white/90 backdrop-blur-md p-6 rounded-[2rem] border border-white/80 shadow-[0_4px_20px_rgba(14,165,233,0.05)] flex flex-col gap-4 hover:shadow-[0_8px_30px_rgba(14,165,233,0.1)] hover:border-sky-200/80 transition-all"
    >
      <div>
        <h4 className="font-black text-sky-950 text-base md:text-lg mb-1.5 flex items-center gap-2 tracking-tight">
          {activity.title}
        </h4>
        <p className="text-sky-950/80 text-sm leading-relaxed font-normal">{activity.description}</p>
      </div>

      {activity.code && (
        <CodeBlock code={activity.code} language={activity.codeLanguage} />
      )}

      {activity.link && (
        <div className="pt-1">
          <a 
            href={activity.link} 
            target="_blank" 
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-bold text-sky-700 bg-sky-50/80 hover:bg-sky-600 hover:text-white px-4 py-2.5 rounded-full border border-sky-200/80 shadow-xs hover:shadow-md transition-all duration-200 group"
          >
            <span>Ver Atividade Completa</span>
            <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      )}

      {activity.justification && (
        <div className="pt-3.5 border-t border-sky-100/80 flex flex-col gap-1">
          <span className="text-[10px] font-black text-sky-500 uppercase tracking-wider flex items-center gap-1">
            <Layers size={11} />
            Competências & Habilidades
          </span>
          <p className="text-xs text-sky-800/90 font-medium leading-relaxed">{activity.justification}</p>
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
      <div className="flex items-center gap-3 px-3 mb-1">
        <span className="p-2.5 bg-white/90 rounded-2xl text-sky-600 shadow-xs border border-sky-100">
          {icon}
        </span>
        <div className="flex items-center justify-between flex-1">
          <h3 className="font-black text-sky-950 uppercase tracking-widest text-xs">{title}</h3>
          <span className="text-[11px] font-bold text-sky-700 bg-white/90 px-3 py-1 rounded-full border border-sky-100 shadow-xs">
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
                "w-full flex items-center justify-between p-5 sm:p-6 rounded-[2.2rem] transition-all duration-300 border shadow-xs cursor-pointer",
                isOpen 
                  ? "bg-gradient-to-r from-sky-600 to-sky-500 text-white border-sky-400 shadow-[0_10px_25px_rgba(14,165,233,0.3)] scale-[1.01]" 
                  : "bg-white/80 text-sky-950 border-white/80 hover:bg-white hover:border-sky-200 hover:shadow-md hover:translate-x-1"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="font-bold text-base md:text-lg tracking-tight">{subject.name}</span>
                <span className={cn(
                  "text-[10px] font-black px-2.5 py-0.5 rounded-full transition-colors",
                  isOpen 
                    ? "bg-white/25 text-white" 
                    : "bg-sky-50 text-sky-600 border border-sky-100"
                )}>
                  {subject.activities.length} {subject.activities.length === 1 ? 'atividade' : 'atividades'}
                </span>
              </div>
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                isOpen ? "bg-white/20 text-white rotate-180" : "bg-sky-50 text-sky-600"
              )}>
                <ChevronDown size={18} />
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="p-2 sm:p-4 flex flex-col gap-3.5 mt-2">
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
    <section id="materias" className="flex flex-col gap-10 scroll-mt-28">
      {/* Header & Trimester Toggle */}
      <div className="flex flex-col items-center gap-6 text-center">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 bg-white/85 px-4 py-1.5 rounded-full border border-white/90 mb-3 shadow-xs">
            <span>Ensino Médio e Técnico</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-sky-950 tracking-tight mb-3">
            Meu Aprendizado
          </h2>
          <p className="text-sky-900/80 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed">
            Explore as produções, relatórios e projetos práticos desenvolvidos em cada trimestre.
          </p>
        </div>

        {/* Trimestre Selector Switch */}
        <div className="bg-white/80 backdrop-blur-xl p-1.5 rounded-full border border-white/90 shadow-[0_8px_30px_rgba(14,165,233,0.1)] flex items-center gap-1 relative z-20">
          <button
            onClick={() => handleTrimesterChange(1)}
            className={cn(
              "px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all relative cursor-pointer",
              activeTrimester === 1 
                ? "bg-gradient-to-r from-sky-600 to-sky-500 text-white shadow-md shadow-sky-500/25" 
                : "text-sky-800 hover:text-sky-950 hover:bg-sky-50/60"
            )}
          >
            <span className="flex items-center gap-2">
              <Calendar size={14} />
              1º Trimestre
            </span>
          </button>

          <button
            onClick={() => handleTrimesterChange(2)}
            className={cn(
              "px-6 sm:px-8 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all relative cursor-pointer",
              activeTrimester === 2 
                ? "bg-gradient-to-r from-sky-600 to-sky-500 text-white shadow-md shadow-sky-500/25" 
                : "text-sky-800 hover:text-sky-950 hover:bg-sky-50/60"
            )}
          >
            <span className="flex items-center gap-2">
              <Calendar size={14} />
              2º Trimestre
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
          className="grid lg:grid-cols-2 gap-8 md:gap-10 items-start"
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



