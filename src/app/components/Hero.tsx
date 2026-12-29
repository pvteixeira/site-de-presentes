'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Hero() {
  const [dateLabel, setDateLabel] = useState('09 de janeiro de 2027');

  useEffect(() => {
    const updateDateLabel = () => {
      const params = new URLSearchParams(window.location.search);
      const preview = params.get('celebrar');

      if (preview === '1') {
        setDateLabel('É hoje • 09 de janeiro de 2027');
        return;
      }
      if (preview === '2') {
        setDateLabel('Enfim casados • 09 de janeiro de 2027');
        return;
      }

      const now = new Date();
      const weddingDayStart = new Date('2027-01-09T00:00:00-03:00');
      const afterWeddingStart = new Date('2027-01-10T00:00:00-03:00');

      if (now >= afterWeddingStart) {
        setDateLabel('Enfim casados • 09 de janeiro de 2027');
      } else if (now >= weddingDayStart) {
        setDateLabel('É hoje • 09 de janeiro de 2027');
      } else {
        setDateLabel('09 de janeiro de 2027');
      }
    };

    const timer = setTimeout(updateDateLabel, 0);
    const interval = setInterval(updateDateLabel, 60 * 1000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] flex flex-col items-center justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 overflow-hidden bg-slate-100 text-[var(--foreground)]"
    >
      {/* Foto de fundo Pre-Wedding em tela cheia */}
      <Image
        src="/img/Galeria/pre-wedding-03.jpg"
        alt="Aline e Klécio à beira-mar"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-center md:object-[50%_46%] select-none pointer-events-none z-0"
      />

      {/* Véu editorial suave: garante leitura no topo e na base mantendo o casal nítido no centro */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/15 md:via-white/35 to-white/80 pointer-events-none z-[1]" />

      {/* Espaçador superior apenas no computador para centralizar os nomes no meio da tela */}
      <div className="hidden md:block md:flex-1" aria-hidden="true" />

      {/* Bloco de Nomes e Data: no topo no celular e centralizado no meio no computador */}
      <div className="relative z-10 text-center px-4 max-w-4xl w-full flex flex-col items-center pt-4 sm:pt-6 md:pt-0">
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl mb-2 sm:mb-3 font-signature font-normal tracking-normal py-1 leading-tight text-slate-900 drop-shadow-[0_2px_12px_rgba(255,255,255,0.85)]"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          Aline e Klécio
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.45 }}
        >
          <p className="text-slate-700 uppercase tracking-[0.22em] sm:tracking-[0.28em] text-[11px] sm:text-xs md:text-sm font-sans font-medium drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
            {dateLabel}
          </p>
        </motion.div>
      </div>

      {/* Área central livre no celular; no computador equilibra com o espaçador superior */}
      <div className="flex-1 min-h-[220px] sm:min-h-[260px] md:min-h-0" aria-hidden="true" />

      {/* Bloco Inferior: Botão Lista de Presentes e Indicador Deslize */}
      <div className="relative z-10 flex flex-col items-center gap-5 sm:gap-6 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <button
            onClick={() => {
              document.getElementById('lista-presentes')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative inline-flex items-center justify-center px-7 sm:px-9 py-3.5 sm:py-4 font-sans font-semibold tracking-wider transition-all duration-300 ease-in-out transform bg-white/85 hover:bg-white text-slate-900 rounded-xl hover:scale-[1.02] border border-slate-300/90 shadow-lg hover:shadow-xl backdrop-blur-md overflow-hidden cursor-pointer uppercase text-[11px] sm:text-xs"
          >
            <span className="relative z-10">Lista de Presentes</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="text-slate-700 hover:text-black flex flex-col items-center gap-1 sm:gap-1.5 cursor-pointer transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          onClick={() => document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-widest font-sans font-semibold text-slate-700">
            Deslize
          </span>
          <div className="w-[1px] h-5 sm:h-7 bg-gradient-to-b from-slate-700 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
}
