import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Resume } from './components/Resume';
import { SubjectAreas } from './components/SubjectAreas';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans antialiased text-sky-950 selection:bg-sky-200 selection:text-sky-900 relative overflow-x-hidden">
      {/* Dynamic atmospheric sky background elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft glowing sun aura in the sky */}
        <div className="absolute -top-32 right-[8%] w-[480px] h-[480px] bg-gradient-to-br from-amber-100/60 via-amber-50/30 to-transparent rounded-full blur-3xl animate-pulse-soft" />
        
        {/* Sky Ambient Light Gradients */}
        <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] bg-white/40 rounded-full blur-3xl" />
        <div className="absolute top-2/3 -right-48 w-[550px] h-[550px] bg-sky-200/50 rounded-full blur-3xl" />
        
        {/* Layered Fluffy Sky Clouds with diverse animation paths */}
        <div className="absolute top-12 left-[4%] w-80 h-32 bg-white/70 blur-2xl rounded-full animate-float-slow" />
        <div className="absolute top-36 right-[6%] w-[420px] h-40 bg-white/65 blur-3xl rounded-full animate-float-medium" />
        <div className="absolute top-[38%] left-[-6%] w-[480px] h-44 bg-white/50 blur-3xl rounded-full animate-float-reverse" />
        <div className="absolute top-[62%] right-[-4%] w-[520px] h-48 bg-white/55 blur-3xl rounded-full animate-float-medium" />
        <div className="absolute bottom-20 left-[10%] w-96 h-36 bg-white/60 blur-2xl rounded-full animate-float-slow" />
      </div>

      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 py-24 sm:py-28 flex flex-col gap-28 relative z-10">
        <Hero />
        <About />
        <Resume />
        <SubjectAreas />
      </main>

      <footer className="py-14 text-center text-sky-800/70 text-xs font-semibold uppercase tracking-widest relative z-10 border-t border-white/40 bg-white/20 backdrop-blur-xs">
        &copy; 2026 • Gabriel Palma • Meu Portfólio Escolar
      </footer>
    </div>
  );
}


