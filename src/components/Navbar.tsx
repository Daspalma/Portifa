import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import type { LearningTab } from './SubjectAreas';

interface NavItem {
  name: string;
  href: string;
  tab?: LearningTab;
}

const navItems: NavItem[] = [
  { name: 'Sobre', href: '#sobre' },
  { name: 'Currículo', href: '#curriculo' },
  { name: 'Matérias', href: '#materias', tab: 3 },
  { name: 'Outros Anos', href: '#materias', tab: 'outros' },
];

interface NavbarProps {
  onSelectLearningTab?: (tab: LearningTab) => void;
}

export function Navbar({ onSelectLearningTab }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    setIsOpen(false);
    if (item.tab !== undefined && onSelectLearningTab) {
      onSelectLearningTab(item.tab);
    }
    const targetElement = document.querySelector(item.href);
    if (targetElement) {
      const navOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl bg-white/90 backdrop-blur-xl border border-white rounded-full px-6 sm:px-8 py-3 flex items-center justify-between gap-8 z-50 shadow-[0_14px_40px_rgba(7,37,92,0.18)] transition-all">
      <a
        href="#home"
        onClick={(e) => scrollToSection(e, { name: 'Início', href: '#home' })}
        className="flex items-center gap-3 cursor-pointer group whitespace-nowrap shrink-0"
      >
        <div className="w-8 h-8 bg-gradient-to-tr from-sky-800 to-sky-500 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md shadow-sky-900/20 group-hover:scale-105 transition-transform duration-200">
          GP
        </div>
        <span className="font-bold text-sky-950 tracking-tight text-sm sm:text-base group-hover:text-sky-700 transition-colors whitespace-nowrap shrink-0">
          Gabriel Palma S.
        </span>
      </a>

      <div className="hidden md:flex gap-6 items-center">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.href}
            onClick={(e) => scrollToSection(e, item)}
            className="text-sm font-bold text-sky-950/80 hover:text-sky-700 transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
          >
            {item.name}
          </a>
        ))}
      </div>

      <button
        type="button"
        className="md:hidden text-sky-950 p-2 rounded-full hover:bg-sky-100/70 transition-colors cursor-pointer"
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
            className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-2xl rounded-3xl p-5 flex flex-col gap-2 shadow-2xl border border-white md:hidden"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollToSection(e, item)}
                className="text-base font-bold text-sky-950 hover:text-sky-700 hover:bg-sky-50 px-4 py-3 rounded-2xl transition-colors cursor-pointer"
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
