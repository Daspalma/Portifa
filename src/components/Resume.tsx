import { GraduationCap, Briefcase, BookMarked } from 'lucide-react';

export function Resume() {
  return (
    <section id="curriculo" className="flex flex-col gap-8 scroll-mt-28">
      <div className="flex items-center gap-3">
        <span className="w-10 h-1.5 bg-gradient-to-r from-white to-sky-200 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-[0_2px_10px_rgba(6,28,74,0.3)]">
          Meu Currículo
        </h2>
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
    </section>
  );
}
