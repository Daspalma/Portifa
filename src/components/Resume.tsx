import { useState, useEffect } from 'react';
import { GraduationCap, Briefcase, BookMarked, FileText, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import pdfPagesData from '../pdf-pages.json';

const CV_PDF_URL = '/assets/aistudio/_Modelo_de_CV_a28df84e.pdf';
const CV_TITLE = 'Currículo — Gabriel Palma da Silva';

export function Resume() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  useEffect(() => {
    if (!isCvOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsCvOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCvOpen]);

  const cvPages = (pdfPagesData as Record<string, string[]>)[CV_PDF_URL] ?? [];

  return (
    <section id="curriculo" className="flex flex-col gap-8 scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-1.5 bg-gradient-to-r from-white to-sky-200 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-[0_2px_10px_rgba(6,28,74,0.3)]">
            Meu Currículo
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsCvOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 hover:bg-white text-sky-900 border border-white shadow-[0_10px_28px_rgba(7,37,92,0.18)] text-xs sm:text-sm font-bold transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <FileText size={16} className="text-sky-700 shrink-0" />
          Visualizar Currículo
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white/92 backdrop-blur-xl p-7 sm:p-9 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(7,37,92,0.16)] flex flex-col justify-between transition-all duration-300">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-800 to-sky-500 flex items-center justify-center text-white shadow-md shadow-sky-900/20">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-sky-950 font-black text-lg tracking-tight">
                Educação
              </h3>
            </div>

            <div className="space-y-3.5">
              <div className="p-4 bg-sky-50/70 hover:bg-sky-50 transition-colors rounded-2xl border border-sky-100 group">
                <div className="flex items-center gap-2 mb-1">
                  <BookMarked size={15} className="text-sky-700 shrink-0" />
                  <p className="text-sm font-bold text-sky-950 group-hover:text-sky-700 transition-colors">
                    Técnico em Desenvolvimento de Sistemas
                  </p>
                </div>
                <p className="text-xs text-sky-700 font-medium pl-6 tabular-nums">SENAI • 2024 - 2026</p>
              </div>

              <div className="p-4 bg-sky-50/70 hover:bg-sky-50 transition-colors rounded-2xl border border-sky-100 group">
                <div className="flex items-center gap-2 mb-1">
                  <BookMarked size={15} className="text-sky-700 shrink-0" />
                  <p className="text-sm font-bold text-sky-950 group-hover:text-sky-700 transition-colors">
                    Ensino Médio
                  </p>
                </div>
                <p className="text-xs text-sky-700 font-medium pl-6 tabular-nums">SESI • 2024 - 2026</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/92 backdrop-blur-xl p-7 sm:p-9 rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(7,37,92,0.16)] flex flex-col justify-between transition-all duration-300">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-800 to-sky-500 flex items-center justify-center text-white shadow-md shadow-sky-900/20">
                <Briefcase size={19} />
              </div>
              <h3 className="text-sky-950 font-black text-lg tracking-tight">
                Habilidades
              </h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {['Trabalho em Equipe', 'Inglês Avançado', 'SQL', 'IoT', 'Lógica de Programação', 'Arduino / C++'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2.5 bg-sky-50/80 hover:bg-sky-800 hover:text-white rounded-2xl text-xs font-bold text-sky-900 border border-sky-100 shadow-xs transition-colors duration-200 cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CV PDF Modal Viewer */}
      <AnimatePresence>
        {isCvOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCvOpen(false)}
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
                      {CV_TITLE}
                    </h3>
                    {cvPages.length > 0 && (
                      <p className="text-[11px] font-semibold text-sky-600">
                        {cvPages.length} {cvPages.length === 1 ? 'página' : 'páginas'}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={CV_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700 bg-white hover:bg-sky-600 hover:text-white px-3.5 py-2 rounded-full border border-sky-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download size={13} />
                    <span className="hidden sm:inline">Abrir PDF original</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsCvOpen(false)}
                    className="w-9 h-9 rounded-full bg-white hover:bg-sky-100 text-sky-800 border border-sky-200 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Fechar visualizador de currículo"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="flex-1 bg-slate-100 overflow-y-auto p-4 sm:p-6">
                {cvPages.length > 0 ? (
                  <div className="flex flex-col items-center gap-5 max-w-4xl mx-auto">
                    {cvPages.map((pageUrl, pageIndex) => (
                      <div key={pageUrl} className="w-full flex flex-col items-center gap-2">
                        <img
                          src={pageUrl}
                          alt={`${CV_TITLE} - Página ${pageIndex + 1}`}
                          loading={pageIndex < 2 ? 'eager' : 'lazy'}
                          className="w-full h-auto rounded-xl shadow-md border border-slate-200 bg-white"
                        />
                        <span className="text-[11px] font-semibold text-slate-500">
                          Página {pageIndex + 1} de {cvPages.length}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <iframe
                    src={CV_PDF_URL}
                    title={CV_TITLE}
                    className="w-full h-full min-h-[65vh] sm:min-h-[75vh] border-0 rounded-xl"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

