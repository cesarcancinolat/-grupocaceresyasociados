import React, { useState } from 'react';
import { INTEREST_LINKS } from '../data/siteData';
import { ExternalLink, Info, X } from 'lucide-react';
import { InterestLink } from '../types';

export const LinksOfInterest: React.FC = () => {
  const [selectedLink, setSelectedLink] = useState<InterestLink | null>(null);

  return (
    <section className="w-full py-16 sm:py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title matching exact mockup */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-slate-900 tracking-tight">
            Links de interés
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-400">
            Accesos directos a entidades regulatorias e instituciones oficiales de Chile
          </p>
        </div>

        {/* Strictly single line of interest links matching mockup */}
        <div className="w-full overflow-x-auto pb-4 pt-2">
          <div className="flex flex-nowrap items-center justify-center gap-6 sm:gap-9 md:gap-12 lg:gap-14 min-w-max mx-auto px-4">
            {INTEREST_LINKS.map((item) => (
              <div
                key={item.id}
                className="group shrink-0 flex flex-col items-center justify-center p-2 rounded-lg hover:bg-slate-50 transition-all duration-200"
              >
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  title={`Ir a ${item.name} (${item.department})`}
                  className="block filter contrast-125 opacity-85 hover:opacity-100 transition-all duration-300 transform group-hover:scale-105"
                >
                  <img
                    src={item.logo}
                    alt={item.name}
                    className="h-8 sm:h-10 md:h-12 w-auto max-w-[110px] sm:max-w-[135px] md:max-w-[160px] object-contain"
                    loading="lazy"
                  />
                </a>

                {/* Quick Info Trigger */}
                <button
                  type="button"
                  onClick={() => setSelectedLink(item)}
                  className="mt-1 text-[11px] text-slate-400 hover:text-sky-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Info className="w-3 h-3" />
                  <span>¿Para qué sirve?</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Information Modal when user clicks "¿Para qué sirve?" */}
        {selectedLink && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden relative border border-slate-100 animate-in fade-in zoom-in-95 duration-150">
              {/* Modal Header */}
              <div className="bg-[#0f4388] text-white px-5 py-4 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-base">{selectedLink.name}</h4>
                  <span className="text-xs text-blue-100/80">{selectedLink.department}</span>
                </div>
                <button
                  onClick={() => setSelectedLink(null)}
                  className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-4 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <img
                    src={selectedLink.logo}
                    alt={selectedLink.name}
                    className="h-10 w-auto object-contain"
                  />
                  <div className="text-xs text-slate-500">
                    Entidad oficial de la República de Chile
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed mb-5">
                  {selectedLink.description}
                </p>

                <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedLink(null)}
                    className="px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                  >
                    Cerrar
                  </button>
                  <a
                    href={selectedLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0f4388] hover:bg-[#0c356d] rounded-lg transition-colors shadow-xs"
                  >
                    <span>Visitar sitio oficial</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
