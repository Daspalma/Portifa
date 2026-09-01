import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Currículo', href: '#curriculo' },
  { name: 'Matérias', href: '#materias' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl bg-white/75 backdrop-blur-2xl border border-white/80 rounded-full px-6 sm:px-8 py-3 flex items-center justify-between z-50 shadow-[0_10px_35px_rgba(14,165,233,0.12)] transition-all">
      <a 
        href="#home" 
        onClick={(e) => scrollToSection(e, '#home')}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-8 h-8 bg-gradient-to-tr from-sky-600 to-sky-400 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md shadow-sky-500/25 group-hover:scale-105 transition-transform duration-200">
          GP
        </div>
        <span className="font-bold text-sky-950 tracking-tight text-sm sm:text-base group-hover:text-sky-600 transition-colors">
          Gabriel Palma S.
        </span>
      </a>

      <div className="hidden md:flex gap-1.5 items-center bg-sky-50/50 p-1 rounded-full border border-sky-100/60">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => scrollToSection(e, item.href)}
            className="text-xs font-bold text-sky-900/80 hover:text-sky-600 hover:bg-white px-4 py-2 rounded-full transition-all duration-200 cursor-pointer shadow-xs hover:shadow-sm"
          >
            {item.name}
          </a>
        ))}
      </div>

      <button 
        className="md:hidden text-sky-900 p-2 rounded-full hover:bg-sky-100/50 transition-colors cursor-pointer" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Abrir menu"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-2xl rounded-3xl p-5 flex flex-col gap-2 shadow-2xl border border-white/80 md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="text-base font-bold text-sky-950 hover:text-sky-600 hover:bg-sky-50/70 px-4 py-3 rounded-2xl transition-colors cursor-pointer"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


