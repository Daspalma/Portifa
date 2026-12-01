import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TRIMESTER_DATA } from '../constants';
import { Subject, Activity } from '../types';
import pdfPagesData from '../pdf-pages.json';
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
  FileText,
  Download,
  X,
  FolderArchive
} from 'lucide-react';
import { cn } from '../lib/utils';

export type LearningTab = 1 | 2 | 3 | 'outros';

const PREVIOUS_PORTFOLIOS = [
  {
    year: '1º Ano',
    period: '2024',
    platform: 'Canva',
    title: 'Portfólio do 1º Ano',
    description:
      'Acesse meu portfólio completo do 1º ano do Ensino Médio e Técnico com as produções, projetos iniciais e registros de aprendizagem desenvolvidos ao longo de 2024.',
    url: 'https://canva.link/7of1edajoqw9d3v',
  },
  {
    year: '2º Ano',
    period: '2025',
    platform: 'Google Sites',
    title: 'Portfólio do 2º Ano',
    description:
      'Acesse meu portfólio completo do 2º ano do Ensino Médio e Técnico reunindo os projetos integradores, atividades da Base Comum e evolução técnica em 2025.',
    url: 'https://sites.google.com/estudante.sesisenai.org.br/portifolio-2/in%C3%ADcio',
  },
];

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
  onOpenPdf: (pdf: { url: string; title: string }) => void;
}

function ActivityCard({ activity, index, onOpenPdf }: ActivityCardProps) {
  return (
    <motion.div
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.06, duration: 0.25 }}
      className="bg-white/95 backdrop-blur-md p-6 rounded-[2rem] border border-white shadow-[0_12px_30px_rgba(7,37,92,0.12)] flex flex-col gap-4 hover:shadow-[0_16px_38px_rgba(7,37,92,0.18)] hover:border-sky-200 transition-all"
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

      {(activity.link || activity.pdf) && (
        <div className="pt-1 flex flex-wrap items-center gap-2.5">
          {activity.link && (
            <a 
              href={activity.link} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-sky-700 bg-sky-50/80 hover:bg-sky-600 hover:text-white px-4 py-2.5 rounded-full border border-sky-200/80 shadow-xs hover:shadow-md transition-all duration-200 group"
            >
              <span>Ver Atividade Completa</span>
              <ExternalLink size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          )}

          {activity.pdf && (
            <>
              <button
                type="button"
                onClick={() => onOpenPdf({ url: activity.pdf!, title: activity.title })}
                className="inline-flex items-center gap-2 text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 px-4 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer"
              >
                <FileText size={13} />
                <span>Visualizar PDF</span>
              </button>
              <a
                href={activity.pdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-sky-50/80 hover:bg-sky-100 px-3.5 py-2.5 rounded-full border border-sky-200/80 shadow-xs transition-all duration-200"
                title="Abrir ou baixar PDF"
              >
                <Download size={13} />
                <span>Abrir PDF</span>
              </a>
            </>
          )}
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

interface SubjectAreasProps {
  activeTab: LearningTab;
  onTabChange: (tab: LearningTab) => void;
}

export function SubjectAreas({ activeTab, onTabChange }: SubjectAreasProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activePdf, setActivePdf] = useState<{ url: string; title: string } | null>(null);

  useEffect(() => {
    if (!activePdf) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePdf(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePdf]);

  useEffect(() => {
    setSelectedId(null);
  }, [activeTab]);

  const currentData =
    typeof activeTab === 'number' ? TRIMESTER_DATA[activeTab] || TRIMESTER_DATA[3] : TRIMESTER_DATA[3];

  const handleTabChange = (tab: LearningTab) => {
    onTabChange(tab);
    setSelectedId(null);
  };

  const renderSubjectList = (list: Subject[], icon: ReactNode, title: string) => (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 px-2 mb-1">
        <span className="p-2.5 bg-white/95 rounded-2xl text-sky-800 shadow-md border border-white">
          {icon}
        </span>
        <div className="flex items-center justify-between flex-1">
          <h3 className="font-black text-white uppercase tracking-widest text-xs drop-shadow-[0_2px_6px_rgba(6,28,74,0.35)]">
            {title}
          </h3>
          <span className="text-xs font-bold text-sky-50/95 tabular-nums drop-shadow-[0_1px_4px_rgba(6,28,74,0.3)]">
            {list.length} {list.length === 1 ? 'matéria' : 'matérias'}
          </span>
        </div>
      </div>

      {list.map((subject) => {
        const isOpen = selectedId === subject.id;
        return (
          <div key={subject.id} className="relative pt-5">
            <button
              type="button"
              onClick={() => setSelectedId(isOpen ? null : subject.id)}
              className={cn(
                "relative w-full flex items-center justify-between px-7 sm:px-8 py-5 sm:py-6 rounded-[2.75rem] transition-all duration-200 cursor-pointer group",
                isOpen
                  ? "bg-sky-800 text-white drop-shadow-[0_16px_28px_rgba(7,37,92,0.32)]"
                  : "bg-white text-sky-950 hover:bg-sky-50 hover:-translate-y-0.5 drop-shadow-[0_12px_24px_rgba(7,37,92,0.16)]"
              )}
            >
              {/* Cloud top domes (inherit button background seamlessly) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3.5 left-7 w-14 h-14 rounded-full bg-inherit transition-colors duration-200"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-16 w-20 h-20 rounded-full bg-inherit transition-colors duration-200"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-32 w-16 h-16 rounded-full bg-inherit transition-colors duration-200"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-10 w-14 h-14 rounded-full bg-inherit transition-colors duration-200"
              />

              <div className="relative z-10 flex items-center gap-3 min-w-0">
                <span className="font-bold text-base md:text-lg tracking-tight text-left">
                  {subject.name}
                </span>
                <span className={cn(
                  "text-xs font-semibold tabular-nums whitespace-nowrap shrink-0",
                  isOpen ? "text-sky-200" : "text-sky-700/80"
                )}>
                  · {subject.activities.length} {subject.activities.length === 1 ? 'atividade' : 'atividades'}
                </span>
              </div>
              <div className={cn(
                "relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shrink-0",
                isOpen ? "bg-white/20 text-white rotate-180" : "bg-sky-100/80 text-sky-800 group-hover:bg-sky-200/80"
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
                      <ActivityCard
                        key={`${subject.id}-${idx}`}
                        activity={activity}
                        index={idx}
                        onOpenPdf={setActivePdf}
                      />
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
          <p className="text-xs font-bold uppercase tracking-widest text-sky-100 mb-2 drop-shadow-[0_1px_4px_rgba(6,28,74,0.35)]">
            Ensino Médio e Técnico
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-3 drop-shadow-[0_3px_14px_rgba(6,28,74,0.35)] text-balance">
            Meu Aprendizado
          </h2>
          <p className="text-sky-50/95 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed drop-shadow-[0_1px_6px_rgba(6,28,74,0.28)]">
            Explore as produções, relatórios e projetos práticos desenvolvidos em cada trimestre.
          </p>
        </div>

        {/* Trimestre & Outros Anos Selector Switch */}
        <div className="bg-white/92 backdrop-blur-xl p-1.5 rounded-full border border-white shadow-[0_14px_38px_rgba(7,37,92,0.18)] flex flex-wrap justify-center items-center gap-1 relative z-20">
          {([1, 2, 3] as const).map((trim) => (
            <button
              key={trim}
              type="button"
              onClick={() => handleTabChange(trim)}
              className={cn(
                "px-3.5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all relative cursor-pointer whitespace-nowrap shrink-0",
                activeTab === trim
                  ? "bg-gradient-to-r from-sky-800 to-sky-600 text-white shadow-md shadow-sky-900/20"
                  : "text-sky-900 hover:text-sky-800 hover:bg-sky-50"
              )}
            >
              <span className="flex items-center gap-1.5 sm:gap-2">
                <Calendar size={14} />
                {trim}º Trimestre
              </span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => handleTabChange('outros')}
            className={cn(
              "px-3.5 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all relative cursor-pointer whitespace-nowrap shrink-0",
              activeTab === 'outros'
                ? "bg-gradient-to-r from-sky-800 to-sky-600 text-white shadow-md shadow-sky-900/20"
                : "text-sky-900 hover:text-sky-800 hover:bg-sky-50"
            )}
          >
            <span className="flex items-center gap-1.5 sm:gap-2">
              <FolderArchive size={14} />
              Outros Anos
            </span>
          </button>
        </div>
      </div>

      {/* Subjects Grid or Previous Years Portfolios */}
      <AnimatePresence mode="wait">
        {activeTab === 'outros' ? (
          <motion.div
            key="outros"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-2 gap-6 items-stretch"
          >
            {PREVIOUS_PORTFOLIOS.map((portfolio) => (
              <div
                key={portfolio.year}
                className="bg-white/94 backdrop-blur-xl p-7 sm:p-9 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(7,37,92,0.16)] flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-700 tabular-nums">
                    <span>{portfolio.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{portfolio.period}</span>
                    <span aria-hidden="true">·</span>
                    <span>{portfolio.platform}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-sky-950 tracking-tight">
                    {portfolio.title}
                  </h3>
                  <p className="text-sm sm:text-base text-sky-950/80 leading-relaxed">
                    {portfolio.description}
                  </p>
                </div>

                <div className="pt-2">
                  <a
                    href={portfolio.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-sky-800 to-sky-600 hover:from-sky-900 hover:to-sky-700 px-5 py-3 rounded-full shadow-md shadow-sky-900/20 transition-all duration-200 group whitespace-nowrap shrink-0"
                  >
                    <span>Acessar {portfolio.title}</span>
                    <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key={activeTab}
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
        )}
      </AnimatePresence>

      {/* PDF Modal Viewer */}
      <AnimatePresence>
        {activePdf && (() => {
          const pages = (pdfPagesData as Record<string, string[]>)[activePdf.url] ?? [];
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePdf(null)}
              className="fixed inset-0 z-50 bg-sky-950/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-5xl bg-white rounded-[2rem] border border-white/80 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              >
                <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-sky-100 bg-sky-50/70">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                      <FileText size={18} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-sky-950 text-sm sm:text-base truncate">
                        {activePdf.title}
                      </h3>
                      {pages.length > 0 && (
                        <p className="text-[11px] font-semibold text-sky-600">
                          {pages.length} {pages.length === 1 ? 'página' : 'páginas'}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={activePdf.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-white hover:bg-sky-600 hover:text-white px-3.5 py-2 rounded-full border border-sky-200 transition-colors"
                    >
                      <Download size={13} />
                      <span className="hidden sm:inline">Abrir PDF original</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setActivePdf(null)}
                      className="w-9 h-9 rounded-full bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 flex items-center justify-center transition-colors cursor-pointer"
                      aria-label="Fechar visualizador de PDF"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
                <div className="flex-1 bg-slate-100 overflow-y-auto p-4 sm:p-6">
                  {pages.length > 0 ? (
                    <div className="flex flex-col items-center gap-5 max-w-4xl mx-auto">
                      {pages.map((pageUrl, pageIndex) => (
                        <div key={pageUrl} className="w-full flex flex-col items-center gap-2">
                          <img
                            src={pageUrl}
                            alt={`${activePdf.title} - Página ${pageIndex + 1}`}
                            loading={pageIndex < 2 ? 'eager' : 'lazy'}
                            className="w-full h-auto rounded-xl shadow-md border border-slate-200 bg-white"
                          />
                          <span className="text-[11px] font-semibold text-slate-500">
                            Página {pageIndex + 1} de {pages.length}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <iframe
                      src={activePdf.url}
                      title={activePdf.title}
                      className="w-full h-full min-h-[65vh] sm:min-h-[75vh] border-0 rounded-xl"
                    />
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </section>
  );
}



