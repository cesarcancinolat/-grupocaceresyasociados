import React from 'react';
import { SERVICES_DATA } from '../data/siteData';
import { ServiceItem } from '../types';
import { ArrowRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section id="servicios" className="w-full py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading matching mockup */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-slate-900 tracking-tight">
            Servicios
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
            Soluciones integrales de contabilidad, tributación, finanzas y asesoría legal para empresas en Chile
          </p>
        </div>

        {/* 6 Cards Grid (3 columns on desktop, 2 on tablet, 1 on mobile) matching mockup */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-9 max-w-6xl mx-auto">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => onSelectService(service)}
              className="group bg-white rounded-md border border-slate-100 overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Card Photo */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="text-lg sm:text-[19px] font-semibold text-slate-900 leading-snug tracking-tight whitespace-pre-line group-hover:text-[#0f4388] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-3.5 text-[13px] sm:text-[13.5px] leading-relaxed text-slate-500">
                    {service.realDescription}
                  </p>
                </div>

                {/* Subtle Interactive Link on hover */}
                <div className="mt-5 pt-3 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-[#0f4388] opacity-90 group-hover:opacity-100">
                  <span>Conocer detalles del servicio</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#7cb342] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle separator line matching design */}
        <div className="w-20 h-[1.5px] bg-slate-300 mx-auto mt-20" />
      </div>
    </section>
  );
};
