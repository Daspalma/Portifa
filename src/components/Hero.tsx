import { motion } from 'motion/react';

export function Hero() {
  return (
    <section id="home" className="flex flex-col items-center text-center gap-7 pt-10 sm:pt-14 relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative group"
      >
        {/* Soft luminous aura behind avatar */}
        <div className="absolute -inset-3 bg-sky-200/35 rounded-full blur-2xl group-hover:bg-white/40 transition-all duration-300 pointer-events-none" />

        <div className="relative w-36 h-36 sm:w-40 sm:h-40 bg-white rounded-full p-1.5 shadow-[0_20px_50px_rgba(6,28,74,0.35)] border-2 border-white ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-105">
          <img
            src="https://i.imgur.com/BsVLqfk.png"
            alt="Gabriel Palma"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </motion.div>

      <div className="max-w-2xl flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight mb-4 drop-shadow-[0_4px_16px_rgba(6,28,74,0.35)] text-balance"
        >
          Gabriel Palma
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="text-lg sm:text-xl md:text-2xl text-sky-50/95 font-medium leading-relaxed max-w-xl drop-shadow-[0_2px_10px_rgba(6,28,74,0.28)]"
        >
          Explore minha jornada técnica e os marcos da minha evolução.
        </motion.p>
      </div>
    </section>
  );
}
