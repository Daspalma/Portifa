import { motion } from 'motion/react';
import { Calendar, Trophy, School } from 'lucide-react';

export function About() {
  return (
    <section id="sobre" className="bg-white/92 backdrop-blur-xl rounded-[2.5rem] p-7 sm:p-10 md:p-14 border border-white shadow-[0_20px_55px_rgba(7,37,92,0.18)] scroll-mt-28 relative overflow-hidden">
      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex items-center gap-3">
          <span className="w-10 h-1.5 bg-gradient-to-r from-blue-600 to-sky-400 rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-black text-sky-950 tracking-tight">Sobre Mim</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 bg-white rounded-[2rem] p-2 shadow-xl shadow-sky-900/10 border border-sky-100 mx-auto md:mx-0 overflow-hidden"
          >
            <img
              src="https://i.imgur.com/KSwU0gr.png"
              alt="Gabriel Palma"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-[1.5rem]"
            />
          </motion.div>

          <div className="space-y-4 text-sky-950/85 text-sm sm:text-base leading-relaxed font-normal flex-1">
            <p className="bg-sky-50/75 p-4 rounded-2xl border border-sky-100">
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
              Minhas expectativas para o futuro incluem cursar Nutrição — uma área com a qual me identifico muito por gostar bastante de comidas saudáveis e de cuidar da alimentação — além de trabalhar em home office, morar sozinho e construir minha própria família. 
              Também sou apaixonado por tecnologia e vejo no estudo constante o caminho para alcançar meus objetivos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4 border-t border-sky-100">
          <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
              <Calendar size={18} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-sky-600 block">Aniversário</span>
              <span className="text-sky-950 font-bold text-sm tabular-nums">20/02/2009</span>
            </div>
          </div>

          <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
              <Trophy size={18} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-sky-600 block">Esportes</span>
              <span className="text-sky-950 font-bold text-sm">Basquete, Boxe, Jiu-jitsu</span>
            </div>
          </div>

          <div className="bg-sky-50/50 p-4 rounded-2xl border border-sky-100 flex items-center gap-3.5 hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-white border border-sky-100 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
              <School size={18} />
            </div>
            <div>
              <span className="text-[11px] font-bold text-sky-600 block">Filiação</span>
              <span className="text-sky-950 font-bold text-sm">SESI SENAI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
