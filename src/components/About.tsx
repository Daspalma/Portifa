import { motion } from 'motion/react';
import { Calendar, Trophy, School } from 'lucide-react';

export function About() {
  return (
    <section id="sobre" className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-7 sm:p-10 md:p-14 border border-white/80 shadow-[0_15px_40px_rgba(14,165,233,0.08)] scroll-mt-28 relative overflow-hidden">
      {/* Subtle decorative background light */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex items-center gap-3">
          <span className="w-10 h-1.5 bg-gradient-to-r from-sky-500 to-sky-300 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-black text-sky-950 tracking-tight">Sobre Mim</h2>
        </div>
        
        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 bg-white/95 backdrop-blur-md rounded-[2rem] p-2 shadow-xl shadow-sky-200/50 border-2 border-white ring-4 ring-sky-100/50 mx-auto md:mx-0 overflow-hidden"
          >
            <img
              src="https://i.imgur.com/KSwU0gr.png"
              alt="Gabriel Palma"
              className="w-full h-full object-cover rounded-[1.5rem]"
            />
          </motion.div>
          
          <div className="space-y-4 text-sky-950/85 text-sm sm:text-base leading-relaxed font-normal flex-1">
            <p className="bg-sky-50/40 p-4 rounded-2xl border border-sky-100/40">
              Meu nome é Gabriel Palma da Silva, tenho 17 anos e nasci no dia 20 de fevereiro de 2009, em Caxias do Sul, no Rio Grande do Sul. 
              Mudei-me para Florianópolis quando completei 1 ano de idade.
            </p>
            <p>
              Atualmente estudo na Escola Sesi, após concluir o 9º ano no Colégio Santa Terezinha nos Ingleses. 
              Sou uma pessoa quieta, gosto da academia, de jogar basquete e de praticar artes marciais (boxe e jiu-jitsu), 
              esportes que comecei a aprender aos 7 anos.
            </p>
            <p>
              Vivo com minha mãe e minha avó desde os 2 anos. Minha família é uma grande base para mim, assim como meus amigos, 
              que sempre me apoiam e incentivam a seguir em frente.
            </p>
            <p>
              Minhas expectativas para o futuro incluem trabalhar em home office, morar sozinho e construir minha própria família. 
              Sou apaixonado por tecnologia e vejo no estudo constante o caminho para alcançar meus objetivos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-sky-100/80">
          <div className="bg-white/90 p-4 rounded-2xl shadow-xs border border-sky-100/60 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
              <Calendar size={18} />
            </div>
            <div>
              <span className="text-[10px] font-black text-sky-400 uppercase block tracking-wider">Aniversário</span>
              <span className="text-sky-950 font-bold text-sm">20/02/2009</span>
            </div>
          </div>

          <div className="bg-white/90 p-4 rounded-2xl shadow-xs border border-sky-100/60 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
              <Trophy size={18} />
            </div>
            <div>
              <span className="text-[10px] font-black text-sky-400 uppercase block tracking-wider">Esportes</span>
              <span className="text-sky-950 font-bold text-sm">Basquete, Boxe, Jiu-jitsu</span>
            </div>
          </div>

          <div className="bg-white/90 p-4 rounded-2xl shadow-xs border border-sky-100/60 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 shrink-0">
              <School size={18} />
            </div>
            <div>
              <span className="text-[10px] font-black text-sky-400 uppercase block tracking-wider">Filiação</span>
              <span className="text-sky-950 font-bold text-sm">SESI SENAI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


