'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const SILVER_WHITE_COLORS = [
  '#ffffff',
  '#f8fafc',
  '#e2e8f0',
  '#cbd5e1',
  '#94a3b8',
  '#d4d4d8',
];

function launchWhiteSilverConfetti() {
  const duration = 5000;
  const animationEnd = Date.now() + duration;

  // Explosão inicial elegante das laterais
  confetti({
    particleCount: 65,
    angle: 60,
    spread: 60,
    origin: { x: 0, y: 0.65 },
    colors: SILVER_WHITE_COLORS,
    ticks: 220,
    gravity: 0.85,
    scalar: 1.05,
    zIndex: 100,
  });
  confetti({
    particleCount: 65,
    angle: 120,
    spread: 60,
    origin: { x: 1, y: 0.65 },
    colors: SILVER_WHITE_COLORS,
    ticks: 220,
    gravity: 0.85,
    scalar: 1.05,
    zIndex: 100,
  });

  // Chuva suave contínua de confetes branco e prata caindo do topo
  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 270,
      spread: 110,
      startVelocity: 18,
      gravity: 0.6,
      drift: (Math.random() - 0.5) * 1.2,
      ticks: 260,
      origin: { x: Math.random(), y: -0.05 },
      colors: SILVER_WHITE_COLORS,
      shapes: ['circle', 'square'],
      scalar: 0.85 + Math.random() * 0.45,
      zIndex: 100,
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  };

  requestAnimationFrame(frame);
}

type CelebrationStage = 'before' | 'today' | 'married';

export default function Countdown() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.35 });
  const hasFiredConfettiRef = useRef(false);

  const [mounted, setMounted] = useState(false);
  const [stage, setStage] = useState<CelebrationStage>('before');
  const [timeLeft, setTimeLeft] = useState({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get('celebrar');

    // Target date: Jan 9, 2027 at 19:00:00 UTC-3 (Brasilia Time)
    const weddingDate = new Date('2027-01-09T19:00:00-03:00');
    const weddingDayStart = new Date('2027-01-09T00:00:00-03:00');
    const afterWeddingStart = new Date('2027-01-10T00:00:00-03:00');

    // Para ?celebrar=1, simula o próprio dia 09/01 faltando 4h30 para a cerimônia
    const simulatedTodayTarget = Date.now() + (4 * 60 * 60 + 30 * 60) * 1000;

    const updateTimeLeft = () => {
      const now = new Date();
      setMounted(true);

      if (preview === '1') {
        setStage('today');
        const diff = Math.max(0, simulatedTodayTarget - Date.now());
        setTimeLeft({
          dias: 0,
          horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((diff / 1000 / 60) % 60),
          segundos: Math.floor((diff / 1000) % 60),
        });
        return;
      }

      if (preview === '2') {
        setStage('married');
        setTimeLeft({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
        return;
      }

      if (now >= afterWeddingStart) {
        setStage('married');
      } else if (now >= weddingDayStart) {
        setStage('today');
      } else {
        setStage('before');
      }

      const difference = weddingDate.getTime() - now.getTime();
      if (difference > 0) {
        setTimeLeft({
          dias: Math.floor(difference / (1000 * 60 * 60 * 24)),
          horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutos: Math.floor((difference / 1000 / 60) % 60),
          segundos: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
      }
    };

    const initialTimer = setTimeout(updateTimeLeft, 0);
    const interval = setInterval(updateTimeLeft, 1000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  // Dispara a chuva de confetes branco e prata quando for dia 09/01+ e a seção estiver visível
  useEffect(() => {
    if (stage !== 'before' && isInView && !hasFiredConfettiRef.current) {
      hasFiredConfettiRef.current = true;
      launchWhiteSilverConfetti();
    }
  }, [stage, isInView]);

  const timeUnits = [
    { label: 'Dias', value: timeLeft.dias },
    { label: 'Horas', value: timeLeft.horas },
    { label: 'Minutos', value: timeLeft.minutos },
    { label: 'Segundos', value: timeLeft.segundos },
  ];

  const sectionSubtitle =
    stage === 'today'
      ? 'É hoje • 09 de janeiro de 2027'
      : stage === 'married'
        ? 'Enfim casados • 09 de janeiro de 2027'
        : null;

  return (
    <section
      ref={sectionRef}
      id="countdown"
      className="py-20 bg-gradient-to-b from-slate-200/80 via-gray-100 to-slate-200/80 dark:from-zinc-900 dark:via-zinc-900/90 dark:to-zinc-900 border-y border-slate-300 dark:border-zinc-800 shadow-inner"
    >
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[var(--foreground)] mb-4 font-medium">
            {stage === 'married' ? 'Enfim Casados' : 'Contagem Regressiva'}
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-[1px] bg-gray-300 dark:bg-zinc-700"></div>
            {stage !== 'before' ? (
              <Sparkles className="w-5 h-5 text-slate-500 dark:text-zinc-400" />
            ) : (
              <Clock className="w-5 h-5 text-gray-400 dark:text-zinc-500" />
            )}
            <div className="w-16 h-[1px] bg-gray-300 dark:bg-zinc-700"></div>
          </div>

          {sectionSubtitle && (
            <p className="text-slate-600 dark:text-slate-300 uppercase tracking-[0.22em] text-xs sm:text-sm font-sans font-medium mb-8">
              {sectionSubtitle}
            </p>
          )}

          <div className={`grid grid-cols-4 gap-2 sm:gap-4 md:gap-8 max-w-xs sm:max-w-md md:max-w-2xl mx-auto ${!sectionSubtitle ? 'mt-2' : ''}`}>
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center aspect-square rounded-full border border-slate-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-800/90 shadow-md backdrop-blur-sm p-1.5 sm:p-2"
              >
                <span className="text-2xl sm:text-3xl md:text-5xl font-serif text-[var(--foreground)] font-medium mb-0.5 sm:mb-1 leading-tight">
                  {mounted ? unit.value.toString().padStart(2, '0') : '--'}
                </span>
                <span className="text-[9px] sm:text-[10px] md:text-xs font-sans uppercase tracking-widest text-gray-500 font-medium">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
