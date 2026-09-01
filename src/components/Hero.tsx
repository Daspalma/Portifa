import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="flex flex-col items-center text-center gap-7 pt-10 sm:pt-14 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative group"
      >
        {/* Soft glowing aura behind avatar */}
        <div className="absolute -inset-2 bg-gradient-to-tr from-sky-400/30 to-sky-200/50 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300 pointer-events-none" />
        
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 bg-white/95 backdrop-blur-md rounded-full p-2 shadow-[0_15px_35px_rgba(14,165,233,0.2)] border-2 border-white ring-4 ring-sky-100/60 transition-transform duration-300 group-hover:scale-105">
          <img
            src="https://i.imgur.com/BsVLqfk.png"
            alt="Gabriel Palma"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </motion.div>

      <div className="max-w-2xl flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black text-sky-950 tracking-tight mb-4"
        >
          Gabriel Palma
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="text-lg sm:text-xl md:text-2xl text-sky-900/80 font-medium leading-relaxed max-w-xl"
        >
          Explore minha jornada técnica e os marcos da minha evolução.
        </motion.p>
      </div>
    </section>
  );
}


