import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { HERO_SLIDES } from '../data/siteData';

interface HeroProps {
  onLearnMore: () => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onLearnMore,
  onOpenContact,
  onOpenAbout,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const currentSlide = HERO_SLIDES[currentSlideIndex];
  const isBrandSlide = Boolean(currentSlide.brandLogo);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) =>
      prev === 0 ? HERO_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) =>
      prev === HERO_SLIDES.length - 1 ? 0 : prev + 1
    );
  };

  // Optional subtle auto-rotation that respects user hovering
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) =>
        prev === HERO_SLIDES.length - 1 ? 0 : prev + 1
      );
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleCtaClick = () => {
    if (currentSlide.ctaAction === 'contact') {
      onOpenContact();
    } else if (currentSlide.ctaAction === 'about') {
      onOpenAbout();
    } else {
      onLearnMore();
    }
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-white border-b border-slate-100 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Outer Banner Container with fixed aspect ratio / desktop presence */}
      <div className="relative w-full min-h-[480px] sm:min-h-[520px] lg:min-h-[560px] flex items-center">
        {/* Right background image with angled cut overlay matching the mockup */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full flex justify-end">
            {/* The photo layer */}
            <div
              className={`w-full lg:w-[62%] h-full relative overflow-hidden ${
                isBrandSlide
                  ? 'bg-gradient-to-br from-white via-slate-50 to-sky-50/70'
                  : ''
              }`}
            >
              <img
                src={currentSlide.image}
                onError={(e) => {
                  if (currentSlide.localFallback) {
                    (e.currentTarget as HTMLImageElement).src =
                      currentSlide.localFallback;
                  }
                }}
                alt="GESTA & VIMAX Consultores"
                className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                  isBrandSlide ? 'opacity-15 scale-105' : 'opacity-100'
                }`}
                loading="eager"
              />
              {/* Subtle translucent faceted overlay shapes matching the mockup */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: isBrandSlide
                    ? 'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.92) 22%, rgba(248,250,252,0.45) 60%, rgba(241,245,249,0.55) 100%)'
                    : 'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.85) 18%, rgba(255,255,255,0) 55%)',
                }}
              />
              {/* Modern geometric architectural facets visible in original mockup */}
              <div
                className="hidden lg:block absolute inset-0 pointer-events-none opacity-35"
                style={{
                  clipPath: 'polygon(12% 0%, 25% 100%, 0% 100%, 0% 0%)',
                  backgroundColor: '#ffffff',
                }}
              />
              <div
                className="hidden lg:block absolute inset-0 pointer-events-none opacity-25"
                style={{
                  clipPath: 'polygon(75% 0%, 88% 100%, 100% 100%, 100% 0%)',
                  backgroundColor: '#e2e8f0',
                }}
              />

              {/* Desktop Brand Logo Showcase (for Slides 4, 5 & 6) */}
              <AnimatePresence mode="wait">
                {currentSlide.brandLogo && (
                  <motion.div
                    key={`desktop-brand-${currentSlide.id}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 14, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, scale: 0.97 }
                    }
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden lg:flex absolute inset-0 z-10 items-center justify-center pl-[18%] pr-16"
                  >
                    <div className="relative w-full max-w-[490px] bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/80 shadow-[0_20px_50px_-15px_rgba(15,67,136,0.14)] px-9 py-8 flex flex-col items-center justify-center overflow-hidden">
                      {/* Corporate Blue & Green top bar accent */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                        <div className="w-2/3 bg-[#0f4388]" />
                        <div className="w-1/3 bg-[#7cb342]" />
                      </div>

                      <div className="w-full h-[210px] flex items-center justify-center">
                        <img
                          src={currentSlide.brandLogo}
                          alt={
                            currentSlide.brandAlt ||
                            `${currentSlide.titleLight} ${currentSlide.titleBold}`
                          }
                          className="max-h-[195px] max-w-full w-auto object-contain"
                          loading="eager"
                        />
                      </div>

                      {currentSlide.brandTag && (
                        <div className="mt-4 pt-3 border-t border-slate-100 w-full text-center">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0f4388]/85">
                            {currentSlide.brandTag}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Left solid backdrop for crisp typographic contrast */}
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[48%] bg-white z-0" />
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full py-10 sm:py-12 lg:py-16">
          <div
            className={`${
              isBrandSlide ? 'max-w-xl lg:max-w-[530px]' : 'max-w-xl lg:max-w-2xl'
            } bg-white/92 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 sm:p-8 lg:p-0 rounded-2xl lg:rounded-none shadow-sm lg:shadow-none border border-slate-100/80 lg:border-none`}
          >
            {/* Mobile / Tablet Brand Logo Showcase */}
            {currentSlide.brandLogo && (
              <div className="lg:hidden mb-5 bg-white rounded-xl border border-slate-200/80 shadow-xs px-5 py-4 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 flex">
                  <div className="w-2/3 bg-[#0f4388]" />
                  <div className="w-1/3 bg-[#7cb342]" />
                </div>
                <img
                  src={currentSlide.brandLogo}
                  alt={
                    currentSlide.brandAlt ||
                    `${currentSlide.titleLight} ${currentSlide.titleBold}`
                  }
                  className="max-h-[115px] sm:max-h-[135px] max-w-full w-auto object-contain"
                  loading="eager"
                />
                {currentSlide.brandTag && (
                  <span className="mt-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0f4388] text-center">
                    {currentSlide.brandTag}
                  </span>
                )}
              </div>
            )}

            {/* Title matching exact mockup typographic structure */}
            <h1
              className={`text-3xl sm:text-4xl md:text-5xl ${
                isBrandSlide ? 'lg:text-[46px]' : 'lg:text-[54px]'
              } font-light leading-[1.14] tracking-tight text-slate-800`}
            >
              <span className="block">{currentSlide.titleLight}</span>
              <span className="block font-normal text-slate-900 mt-1">
                {currentSlide.titleBold}
              </span>
            </h1>

            {/* Paragraph matching exact mockup styling */}
            <p className="mt-5 text-sm sm:text-base text-slate-500 font-normal leading-relaxed max-w-lg">
              {currentSlide.description}
            </p>

            {/* CTA Button matching the green pill button from mockup */}
            <div className="mt-7">
              <button
                type="button"
                onClick={handleCtaClick}
                className="inline-flex items-center justify-center px-8 py-2.5 rounded-full text-sm font-medium text-white shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                style={{
                  backgroundColor: '#7cb342', // Exact olive-lime green from mockup
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.backgroundColor = '#689f38')
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = '#7cb342')
                }
              >
                {currentSlide.ctaText}
              </button>
            </div>
          </div>
        </div>

        {/* Slider Controls (Left & Right Arrows) */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Diapositiva anterior"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 bg-white/80 hover:bg-white backdrop-blur-sm transition-all shadow-sm cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Diapositiva siguiente"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 bg-white/80 hover:bg-white backdrop-blur-sm transition-all shadow-sm cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlideIndex(idx)}
              aria-label={`Ir a diapositiva ${idx + 1}`}
              className={`h-1.5 transition-all rounded-full cursor-pointer ${
                currentSlideIndex === idx
                  ? 'w-6 bg-[#7cb342]'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
