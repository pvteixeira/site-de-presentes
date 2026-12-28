'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface PreWeddingPhoto {
  id: number;
  src: string;
  alt: string;
  objectPosition: string;
}

// Ordem definida pela noiva:
// 1-2: As duas fotos de Olinda no início
// 3-4: Ensaio na luz dourada
// 5-7: Praia
// 8 (última): Aline andando e puxando a mão do Klécio
const PRE_WEDDING_PHOTOS: PreWeddingPhoto[] = [
  {
    id: 1,
    src: '/img/Galeria/pre-wedding-06.jpg',
    alt: 'Aline e Klécio — Ensaio em Olinda',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 2,
    src: '/img/Galeria/pre-wedding-08.jpg',
    alt: 'Aline e Klécio — Silhueta em Olinda ao pôr do sol',
    objectPosition: 'object-[35%_center]',
  },
  {
    id: 3,
    src: '/img/Galeria/pre-wedding-01.jpg',
    alt: 'Aline e Klécio — Carinho sob a luz dourada',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 4,
    src: '/img/Galeria/pre-wedding-02.jpg',
    alt: 'Aline e Klécio — De mãos dadas na luz dourada',
    objectPosition: 'object-center',
  },
  {
    id: 5,
    src: '/img/Galeria/pre-wedding-07.jpg',
    alt: 'Aline e Klécio — Abraço entre os coqueiros à beira-mar',
    objectPosition: 'object-[48%_70%]',
  },
  {
    id: 6,
    src: '/img/Galeria/pre-wedding-04.jpg',
    alt: 'Aline e Klécio — Entardecer na praia sob a lua',
    objectPosition: 'object-[43%_60%]',
  },
  {
    id: 7,
    src: '/img/Galeria/pre-wedding-09.jpg',
    alt: 'Aline e Klécio — Dançando na praia ao pôr do sol',
    objectPosition: 'object-[35%_55%]',
  },
  {
    id: 8,
    src: '/img/Galeria/pre-wedding-05.jpg',
    alt: 'Aline e Klécio — Passos juntos à beira-mar',
    objectPosition: 'object-center',
  },
];

export default function PreWeddingSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [currentLightboxIndex, setCurrentLightboxIndex] = useState<number>(0);
  const [activeMobileIndex, setActiveMobileIndex] = useState<number>(0);

  const carouselRef = useRef<HTMLDivElement>(null);
  const lightboxScrollRef = useRef<HTMLDivElement>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setCurrentLightboxIndex(index);
  };

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        if (lightboxScrollRef.current) {
          const container = lightboxScrollRef.current;
          container.scrollTo({
            left: selectedIndex * container.clientWidth,
            behavior: 'instant' as ScrollBehavior,
          });
        }
      }, 0);
      return () => {
        clearTimeout(timer);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedIndex]);

  const scrollLightboxTo = (newIdx: number) => {
    if (!lightboxScrollRef.current) return;
    const clamped = Math.max(0, Math.min(PRE_WEDDING_PHOTOS.length - 1, newIdx));
    lightboxScrollRef.current.scrollTo({
      left: clamped * lightboxScrollRef.current.clientWidth,
      behavior: 'smooth',
    });
    setCurrentLightboxIndex(clamped);
  };

  const handleLightboxScroll = () => {
    if (!lightboxScrollRef.current) return;
    const container = lightboxScrollRef.current;
    if (container.clientWidth > 0) {
      const idx = Math.round(container.scrollLeft / container.clientWidth);
      if (idx >= 0 && idx < PRE_WEDDING_PHOTOS.length && idx !== currentLightboxIndex) {
        setCurrentLightboxIndex(idx);
      }
    }
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        scrollLightboxTo(currentLightboxIndex - 1);
      } else if (e.key === 'ArrowRight') {
        scrollLightboxTo(currentLightboxIndex + 1);
      } else if (e.key === 'Escape') {
        setSelectedIndex(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, currentLightboxIndex]);

  const handleMobileScroll = () => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const itemWidth = container.clientWidth * 0.82;
    const newIndex = Math.round(container.scrollLeft / (itemWidth + 16));
    if (newIndex >= 0 && newIndex < PRE_WEDDING_PHOTOS.length) {
      setActiveMobileIndex(newIndex);
    }
  };

  const scrollToMobileIndex = (index: number) => {
    if (!carouselRef.current) return;
    const clampedIndex = Math.max(0, Math.min(index, PRE_WEDDING_PHOTOS.length - 1));
    const items = carouselRef.current.querySelectorAll<HTMLElement>('[data-prewedding-item]');
    if (items[clampedIndex]) {
      items[clampedIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      setActiveMobileIndex(clampedIndex);
    }
  };

  return (
    <section
      id="ensaio"
      className="py-20 sm:py-24 bg-gray-50/70 dark:bg-zinc-900/40 border-t border-gray-200 dark:border-zinc-800 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-[var(--foreground)] font-medium">
            Nosso Ensaio
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-[1px] bg-gray-300 dark:bg-zinc-700" />
            <Camera className="w-5 h-5 text-gray-400 dark:text-zinc-500" />
            <div className="w-16 h-[1px] bg-gray-300 dark:bg-zinc-700" />
          </div>
        </motion.div>

        {/* 1. VERSÃO CELULAR: Carrossel suave na ordem exata (1 a 8) */}
        <div className="sm:hidden relative">
          {activeMobileIndex > 0 && (
            <button
              onClick={() => scrollToMobileIndex(activeMobileIndex - 1)}
              className="absolute left-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-gray-800 dark:text-white flex items-center justify-center shadow-lg border border-gray-200 dark:border-zinc-700 backdrop-blur-sm cursor-pointer active:scale-95 transition-transform"
              aria-label="Foto anterior"
            >
              <ChevronLeft size={20} />
            </button>
          )}

          {activeMobileIndex < PRE_WEDDING_PHOTOS.length - 1 && (
            <button
              onClick={() => scrollToMobileIndex(activeMobileIndex + 1)}
              className="absolute right-1 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-900/90 text-gray-800 dark:text-white flex items-center justify-center shadow-lg border border-gray-200 dark:border-zinc-700 backdrop-blur-sm cursor-pointer active:scale-95 transition-transform"
              aria-label="Próxima foto"
            >
              <ChevronRight size={20} />
            </button>
          )}

          <div
            ref={carouselRef}
            onScroll={handleMobileScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none px-4 py-2 -mx-4"
          >
            {PRE_WEDDING_PHOTOS.map((photo, index) => (
              <div
                key={photo.id}
                data-prewedding-item
                onClick={() => openLightbox(index)}
                className="w-[82vw] max-w-[330px] snap-center shrink-0 relative h-[400px] rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-zinc-800 shadow-md bg-zinc-900 active:scale-[0.98] transition-transform"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="85vw"
                  quality={90}
                  className={`object-cover ${photo.objectPosition}`}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-400 font-sans">
              <span>👉 Deslize com o dedo para ver as fotos</span>
              <span className="px-2 py-0.5 rounded-full bg-gray-200 dark:bg-zinc-800 text-[11px] font-mono font-semibold text-gray-700 dark:text-gray-300">
                {activeMobileIndex + 1} / {PRE_WEDDING_PHOTOS.length}
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 py-1">
              {PRE_WEDDING_PHOTOS.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  onClick={() => scrollToMobileIndex(dotIdx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    dotIdx === activeMobileIndex
                      ? 'w-6 h-2 bg-black dark:bg-white'
                      : 'w-2 h-2 bg-gray-300 dark:bg-zinc-700 hover:bg-gray-400'
                  }`}
                  aria-label={`Ir para foto ${dotIdx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2. VERSÃO DESKTOP/TABLET: Layout editorial respeitando a ordem exata 1 → 8 */}
        <div className="hidden sm:block space-y-5 md:space-y-6">
          {/* Linha 1: As duas fotos de Olinda (1: vertical em 5 cols + 2: horizontal em 7 cols) */}
          <div className="grid grid-cols-12 gap-5 md:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onClick={() => openLightbox(0)}
              className="col-span-5 group relative h-[380px] md:h-[460px] rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-zinc-800 shadow-md bg-zinc-900"
            >
              <Image
                src={PRE_WEDDING_PHOTOS[0].src}
                alt={PRE_WEDDING_PHOTOS[0].alt}
                fill
                sizes="(max-width: 1024px) 42vw, 480px"
                quality={90}
                className={`object-cover ${PRE_WEDDING_PHOTOS[0].objectPosition} transition-transform duration-700 group-hover:scale-105`}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              onClick={() => openLightbox(1)}
              className="col-span-7 group relative h-[380px] md:h-[460px] rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-zinc-800 shadow-md bg-zinc-900"
            >
              <Image
                src={PRE_WEDDING_PHOTOS[1].src}
                alt={PRE_WEDDING_PHOTOS[1].alt}
                fill
                sizes="(max-width: 1024px) 58vw, 660px"
                quality={90}
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          </div>

          {/* Linha 2: As duas fotos da luz dourada (3 e 4) */}
          <div className="grid grid-cols-2 gap-5 md:gap-6">
            {[2, 3].map((photoIdx, i) => (
              <motion.div
                key={PRE_WEDDING_PHOTOS[photoIdx].id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => openLightbox(photoIdx)}
                className="group relative h-[420px] md:h-[520px] rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-zinc-800 shadow-md bg-zinc-900"
              >
                <Image
                  src={PRE_WEDDING_PHOTOS[photoIdx].src}
                  alt={PRE_WEDDING_PHOTOS[photoIdx].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 560px"
                  quality={90}
                  className={`object-cover ${PRE_WEDDING_PHOTOS[photoIdx].objectPosition} transition-transform duration-700 group-hover:scale-105`}
                />
              </motion.div>
            ))}
          </div>

          {/* Linhas 3 e 4: As 4 fotos da praia em 2x2 (proporção exata 3:2, sem cortes), terminando com a foto 8 */}
          <div className="grid grid-cols-2 gap-5 md:gap-6">
            {[4, 5, 6, 7].map((photoIdx, i) => (
              <motion.div
                key={PRE_WEDDING_PHOTOS[photoIdx].id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                onClick={() => openLightbox(photoIdx)}
                className="group relative aspect-[3/2] rounded-2xl overflow-hidden cursor-pointer border border-gray-200 dark:border-zinc-800 shadow-md bg-zinc-900"
              >
                <Image
                  src={PRE_WEDDING_PHOTOS[photoIdx].src}
                  alt={PRE_WEDDING_PHOTOS[photoIdx].alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 560px"
                  quality={90}
                  className={`object-cover ${PRE_WEDDING_PHOTOS[photoIdx].objectPosition} transition-transform duration-700 group-hover:scale-105`}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. LIGHTBOX FULLSCREEN */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-2 sm:p-4 select-none touch-pan-x"
          >
            <div className="w-full flex items-center justify-between px-3 py-2 z-30">
              <span className="text-white/90 font-mono text-xs sm:text-sm bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
                {currentLightboxIndex + 1} de {PRE_WEDDING_PHOTOS.length}
              </span>
              <button
                onClick={() => setSelectedIndex(null)}
                className="text-white/80 hover:text-white p-2.5 rounded-full bg-white/10 backdrop-blur-md cursor-pointer active:scale-95 transition-transform"
                aria-label="Fechar"
              >
                <X size={22} />
              </button>
            </div>

            {currentLightboxIndex > 0 && (
              <button
                onClick={() => scrollLightboxTo(currentLightboxIndex - 1)}
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 backdrop-blur-md cursor-pointer z-30 active:scale-95 transition-transform"
                aria-label="Foto anterior"
              >
                <ChevronLeft size={26} />
              </button>
            )}

            {currentLightboxIndex < PRE_WEDDING_PHOTOS.length - 1 && (
              <button
                onClick={() => scrollLightboxTo(currentLightboxIndex + 1)}
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white p-3 rounded-full bg-white/10 backdrop-blur-md cursor-pointer z-30 active:scale-95 transition-transform"
                aria-label="Próxima foto"
              >
                <ChevronRight size={26} />
              </button>
            )}

            <div
              ref={lightboxScrollRef}
              onScroll={handleLightboxScroll}
              className="w-full h-[84vh] sm:h-[86vh] flex overflow-x-auto snap-x snap-mandatory hide-scrollbar touch-pan-x my-auto"
              style={{ scrollSnapType: 'x mandatory', WebkitOverflowScrolling: 'touch' }}
            >
              {PRE_WEDDING_PHOTOS.map((photo) => (
                <div
                  key={photo.id}
                  className="w-full h-full shrink-0 snap-center flex items-center justify-center p-2 sm:p-4 select-none"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="max-w-full max-h-full w-auto h-auto object-contain rounded-2xl shadow-2xl pointer-events-none select-none"
                    loading="eager"
                    decoding="async"
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
