import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Resume } from './components/Resume';
import { SubjectAreas, LearningTab } from './components/SubjectAreas';

const PINPOINT_STARS = [
  { top: '6%', left: '14%', size: 2, duration: '7.5s', delay: '0s' },
  { top: '11%', left: '24%', size: 2.5, duration: '9.2s', delay: '1.8s' },
  { top: '8%', left: '39%', size: 2, duration: '8.4s', delay: '3.1s' },
  { top: '14%', left: '53%', size: 3, duration: '10.5s', delay: '0.7s' },
  { top: '7%', left: '68%', size: 2, duration: '7.8s', delay: '2.4s' },
  { top: '13%', left: '83%', size: 2.5, duration: '9.6s', delay: '4.0s' },
  { top: '19%', left: '9%', size: 2.5, duration: '8.8s', delay: '1.2s' },
  { top: '22%', left: '31%', size: 2, duration: '11s', delay: '2.9s' },
  { top: '18%', left: '61%', size: 2, duration: '8.1s', delay: '0.4s' },
  { top: '25%', left: '76%', size: 3, duration: '9.9s', delay: '3.5s' },
  { top: '29%', left: '19%', size: 2, duration: '10.2s', delay: '1.5s' },
  { top: '32%', left: '45%', size: 2.5, duration: '8.6s', delay: '4.2s' },
  { top: '28%', left: '91%', size: 2, duration: '9.4s', delay: '2.1s' },
  { top: '37%', left: '65%', size: 2, duration: '10.8s', delay: '0.9s' },
  { top: '41%', left: '11%', size: 2, duration: '8.9s', delay: '3.8s' },
  { top: '43%', left: '81%', size: 2.5, duration: '9.5s', delay: '1.6s' },
];

const GLINT_STARS = [
  { top: '10%', left: '11%', size: 11, duration: '8.5s', delay: '0.5s' },
  { top: '16%', left: '44%', size: 9, duration: '10.2s', delay: '2.8s' },
  { top: '11%', left: '74%', size: 12, duration: '9.1s', delay: '1.3s' },
  { top: '24%', left: '25%', size: 10, duration: '11.4s', delay: '3.7s' },
  { top: '27%', left: '86%', size: 11, duration: '9.8s', delay: '0.9s' },
  { top: '35%', left: '57%', size: 9, duration: '10.6s', delay: '4.1s' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<LearningTab>(3);

  return (
    <div className="flex flex-col min-h-screen font-sans antialiased text-sky-950 selection:bg-sky-200 selection:text-sky-950 relative overflow-x-hidden">
      {/* Mature atmospheric twilight-to-sky backdrop with slow-twinkling stars & soft horizon clouds */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Soft luminous atmospheric horizon glow */}
        <div
          className="absolute inset-x-0 -bottom-24 h-[55vh]"
          style={{
            background:
              'radial-gradient(ellipse 75% 65% at 50% 100%, rgba(165, 228, 255, 0.55) 0%, rgba(108, 192, 232, 0.25) 45%, rgba(27, 66, 99, 0) 80%)',
          }}
        />

        {/* Delicate pinpoint stars twinkling slowly */}
        {PINPOINT_STARS.map((star, idx) => (
          <span
            key={`dot-${idx}`}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
            className="absolute rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.85)] animate-twinkle-slow"
          />
        ))}

        {/* Subtle delicate 4-point star glints twinkling slowly */}
        {GLINT_STARS.map((star, idx) => (
          <svg
            key={`glint-${idx}`}
            viewBox="0 0 24 24"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
            className="absolute animate-twinkle-slow drop-shadow-[0_0_6px_rgba(255,255,255,0.75)]"
          >
            <path
              d="M12 0 L13.4 10.6 L24 12 L13.4 13.4 L12 24 L10.6 13.4 L0 12 L10.6 10.6 Z"
              fill="#ffffff"
            />
          </svg>
        ))}

        {/* Soft, misty atmospheric cloud wisps in the lower sky */}
        <div className="absolute -bottom-10 -left-24 w-[460px] h-40 bg-white/50 rounded-full blur-3xl animate-cloud-slow" />
        <div className="absolute -bottom-12 left-[22%] w-[520px] h-44 bg-sky-100/55 rounded-full blur-3xl animate-cloud-reverse" />
        <div className="absolute -bottom-10 right-[14%] w-[480px] h-40 bg-white/55 rounded-full blur-3xl animate-cloud-slow" />
        <div className="absolute -bottom-14 -right-24 w-[440px] h-44 bg-sky-100/50 rounded-full blur-3xl animate-cloud-reverse" />

        {/* Subtle soft-edged atmospheric cloud silhouettes near bottom horizon */}
        <div className="absolute bottom-[6vh] left-[8%] w-40 h-14 bg-white/25 rounded-full blur-xl animate-cloud-slow" />
        <div className="absolute bottom-[10vh] right-[12%] w-48 h-16 bg-white/20 rounded-full blur-xl animate-cloud-reverse" />

        {/* Smooth, understated mist band along the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white/85 via-white/45 to-transparent backdrop-blur-[2px]" />
      </div>

      <Navbar onSelectLearningTab={setActiveTab} />

      <main className="flex-1 max-w-5xl mx-auto w-full px-5 sm:px-8 pt-24 sm:pt-28 pb-32 flex flex-col gap-24 sm:gap-28 relative z-10">
        <Hero />
        <About />
        <Resume />
        <SubjectAreas activeTab={activeTab} onTabChange={setActiveTab} />
      </main>

      <footer className="py-10 text-center text-sky-950/80 text-xs font-bold uppercase tracking-widest relative z-10">
        &copy; 2026 • Gabriel Palma • Meu Portfólio Escolar
      </footer>
    </div>
  );
}
