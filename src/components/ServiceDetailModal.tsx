import React from 'react';
import { ServiceItem } from '../types';
import { X, CheckCircle, ArrowRight, ShieldCheck, Clock, FileCheck } from 'lucide-react';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onRequestQuote,
}) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden relative border border-slate-100 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header Photo */}
        <div className="relative w-full h-48 sm:h-56 bg-slate-100">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f4388] via-[#0f4388]/60 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 flex items-center justify-center transition-colors shadow-sm"
            aria-label="Cerrar modal"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="text-xs uppercase tracking-wider font-semibold text-white bg-[#7cb342] px-2.5 py-0.5 rounded-full inline-block mb-1.5 shadow-xs">
              {service.badge || 'Servicio Profesional'}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold leading-tight whitespace-pre-line text-white">
              {service.title}
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Descripción del Servicio
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed">
              {service.realDescription}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Alcances & Beneficios Clave
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.details.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Entregables Principales
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {service.details.scope.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 text-xs text-sky-950">
            <span className="font-semibold block mb-0.5">Perfil de Empresa Recomendado:</span>
            <span>{service.details.targetAudience}</span>
          </div>

          {/* Guarantee Badges */}
          <div className="pt-2 border-t border-slate-100 flex items-center justify-around text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Cero Riesgo Legal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-sky-600" />
              <span>Respuesta en 24h</span>
            </div>
            <div className="flex items-center gap-1.5">
              <FileCheck className="w-4 h-4 text-amber-600" />
              <span>Normativa SII & IFRS</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 transition-colors"
          >
            Volver a servicios
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote(service.title.replace('\n', ' '));
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#7cb342] hover:bg-[#689f38] transition-colors shadow-sm cursor-pointer"
          >
            <span>Cotizar este servicio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
