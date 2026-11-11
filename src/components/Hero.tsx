import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/siteData';

interface HeroProps {
  onLearnMore: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onLearnMore, onOpenContact }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentSlide = HERO_SLIDES[currentSlideIndex];

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  // Optional subtle auto-rotation that respects user hovering
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-white border-b border-slate-100 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Outer Banner Container with fixed aspect ratio / desktop presence */}
      <div className="relative w-full min-h-[460px] sm:min-h-[500px] lg:min-h-[560px] flex items-center">
        {/* Right background image with angled cut overlay matching the mockup */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full flex justify-end">
            {/* The photo layer */}
            <div className="w-full lg:w-[62%] h-full relative overflow-hidden">
              <img
                src={currentSlide.image}
                onError={(e) => {
                  if (currentSlide.localFallback) {
                    (e.currentTarget as HTMLImageElement).src = currentSlide.localFallback;
                  }
                }}
                alt="GESTA & VIMAX Consultores"
                className="w-full h-full object-cover object-center transition-all duration-700 ease-out"
                loading="eager"
              />
              {/* Subtle translucent faceted overlay shapes matching the mockup */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,255,255,0.85) 18%, rgba(255,255,255,0) 55%)',
                }}
              />
              {/* Modern geometric architectural facets visible in original mockup */}
              <div
                className="hidden lg:block absolute inset-0 pointer-events-none opacity-30"
                style={{
                  clipPath: 'polygon(12% 0%, 25% 100%, 0% 100%, 0% 0%)',
                  backgroundColor: '#ffffff',
                }}
              />
              <div
                className="hidden lg:block absolute inset-0 pointer-events-none opacity-20"
                style={{
                  clipPath: 'polygon(75% 0%, 88% 100%, 100% 100%, 100% 0%)',
                  backgroundColor: '#f1f5f9',
                }}
              />
            </div>

            {/* Left solid backdrop for crisp typographic contrast */}
            <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-[48%] bg-white z-0" />
          </div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full py-12 lg:py-16">
          <div className="max-w-xl lg:max-w-2xl bg-white/90 lg:bg-transparent backdrop-blur-sm lg:backdrop-blur-none p-6 sm:p-8 lg:p-0 rounded-2xl lg:rounded-none shadow-sm lg:shadow-none">
            {/* Title matching exact mockup typographic structure */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-light leading-[1.15] tracking-tight text-slate-800">
              <span className="block">{currentSlide.titleLight}</span>
              <span className="block font-normal text-slate-900 mt-1">{currentSlide.titleBold}</span>
            </h1>

            {/* Paragraph matching exact mockup styling */}
            <p className="mt-5 text-sm sm:text-base text-slate-500 font-normal leading-relaxed max-w-lg">
              {currentSlide.description}
            </p>

            {/* CTA Button matching the green pill button from mockup */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() => {
                  if (currentSlide.ctaAction === 'contact') {
                    onOpenContact();
                  } else {
                    onLearnMore();
                  }
                }}
                className="inline-flex items-center justify-center px-8 py-2.5 rounded-full text-sm font-medium text-white shadow-sm transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                style={{
                  backgroundColor: '#7cb342', // Exact olive-lime green from mockup
                }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#689f38')}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#7cb342')}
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
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 bg-white/70 hover:bg-white backdrop-blur-sm transition-all shadow-sm"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Diapositiva siguiente"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 bg-white/70 hover:bg-white backdrop-blur-sm transition-all shadow-sm"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              aria-label={`Ir a diapositiva ${idx + 1}`}
              className={`h-1.5 transition-all rounded-full ${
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
