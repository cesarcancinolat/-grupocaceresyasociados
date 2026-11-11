import React from 'react';
import { HOW_WE_HELP_PARAGRAPHS } from '../data/siteData';
import { CheckCircle2, PhoneCall } from 'lucide-react';

interface HowWeHelpProps {
  onOpenContact: () => void;
}

export const HowWeHelp: React.FC<HowWeHelpProps> = ({ onOpenContact }) => {
  return (
    <section className="w-full py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching exact mockup */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-slate-900 tracking-tight">
            ¿Cómo te apoyamos?
          </h2>
        </div>

        {/* 2-Column Split matching mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center max-w-6xl mx-auto">
          {/* Left Column: 3 Paragraphs */}
          <div className="space-y-6 sm:space-y-7">
            {HOW_WE_HELP_PARAGRAPHS.map((item, index) => (
              <div key={item.id} className="relative">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-800">{item.title}</h4>
                </div>
                <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </div>
            ))}

            {/* Quick interactive callout */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#7cb342] hover:bg-[#689f38] transition-colors shadow-sm cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-white" />
                <span>Solicitar diagnóstico sin costo</span>
              </button>
            </div>

            {/* Trust highlights */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Respaldo legal & tributario</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Confidencialidad absoluta</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Atención personalizada</span>
              </div>
            </div>
          </div>

          {/* Right Column: Photo of advisory team */}
          <div className="relative">
            <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.06)] border border-slate-100 group">
              <img
                src="/assets/site/support_photo.jpg"
                alt="Asesoría y acompañamiento Gesta & Vimax"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
