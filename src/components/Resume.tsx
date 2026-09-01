import { GraduationCap, Briefcase, BookMarked, Sparkle } from 'lucide-react';

export function Resume() {
  return (
    <section id="curriculo" className="flex flex-col gap-8 scroll-mt-28">
      <div className="flex items-center gap-3">
         <span className="w-10 h-1.5 bg-gradient-to-r from-sky-500 to-sky-300 rounded-full" />
         <h2 className="text-2xl sm:text-3xl font-black text-sky-950 tracking-tight">Meu Currículo</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white/80 backdrop-blur-xl p-7 sm:p-9 rounded-[2.5rem] border border-white/80 shadow-[0_15px_40px_rgba(14,165,233,0.08)] flex flex-col justify-between hover:shadow-[0_20px_45px_rgba(14,165,233,0.12)] transition-all duration-300">
           <div>
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-400/25">
                 <GraduationCap size={20} />
               </div>
               <h3 className="text-sky-950 font-black text-lg tracking-tight">
                 Educação
               </h3>
             </div>
             
             <div className="space-y-3.5">
               <div className="p-4 bg-sky-50/50 hover:bg-sky-50/90 transition-colors rounded-2xl border border-sky-100/70 group">
                  <div className="flex items-center gap-2 mb-1">
                    <BookMarked size={15} className="text-sky-500 shrink-0" />
                    <p className="text-sm font-bold text-sky-950 group-hover:text-sky-600 transition-colors">Técnico em Desenvolvimento de Sistemas</p>
                  </div>
                  <p className="text-xs text-sky-700 font-medium pl-6">SENAI • 2024 - 2026</p>
               </div>

               <div className="p-4 bg-sky-50/50 hover:bg-sky-50/90 transition-colors rounded-2xl border border-sky-100/70 group">
                  <div className="flex items-center gap-2 mb-1">
                    <BookMarked size={15} className="text-sky-500 shrink-0" />
                    <p className="text-sm font-bold text-sky-950 group-hover:text-sky-600 transition-colors">Ensino Médio</p>
                  </div>
                  <p className="text-xs text-sky-700 font-medium pl-6">SESI • 2024 - 2026</p>
               </div>
             </div>
           </div>
        </div>

        <div className="bg-white/80 backdrop-blur-xl p-7 sm:p-9 rounded-[2.5rem] border border-white/80 shadow-[0_15px_40px_rgba(14,165,233,0.08)] flex flex-col justify-between hover:shadow-[0_20px_45px_rgba(14,165,233,0.12)] transition-all duration-300">
           <div>
             <div className="flex items-center gap-3 mb-6">
               <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-400/25">
                 <Briefcase size={19} />
               </div>
               <h3 className="text-sky-950 font-black text-lg tracking-tight">
                 Habilidades
               </h3>
             </div>

             <div className="flex flex-wrap gap-2.5">
               {['Trabalho em Equipe', 'Inglês Avançado', 'SQL', 'IoT', 'Lógica de Programação', 'Arduino / C++'].map(skill => (
                 <span 
                   key={skill} 
                   className="px-4 py-2.5 bg-white/90 hover:bg-sky-600 hover:text-white rounded-2xl text-xs font-bold text-sky-800 border border-sky-100/80 shadow-xs hover:shadow-md hover:scale-105 transition-all duration-200 cursor-default flex items-center gap-1.5"
                 >
                   <span className="w-1.5 h-1.5 rounded-full bg-sky-400 hover:bg-white inline-block" />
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


