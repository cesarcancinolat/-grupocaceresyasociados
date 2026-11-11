import React from 'react';
import { X, Award, Users, Shield, CheckCircle2 } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden relative border border-slate-100 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header */}
        <div className="bg-[#0f4388] text-white p-6 relative flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Sobre GESTA & VIMAX</h3>
            <p className="text-xs text-blue-100/80">Grupo Cáceres y Asociados · Auditores Consultores</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[65vh] overflow-y-auto text-xs sm:text-sm text-slate-600 leading-relaxed">
          <div>
            <h4 className="text-base font-bold text-slate-900 mb-2">
              Liderazgo y Rigor en Consultoría Tributaria y Contable
            </h4>
            <p>
              GESTA y VIMAX representan la unión estratégica de auditores consultores y abogados especialistas con más de 15 años de destacada trayectoria en el mercado chileno. Asesoramos integralmente a sociedades, holdings, inversionistas y empresas en expansión, garantizando un estricto cumplimiento normativo ante el Servicio de Impuestos Internos (SII), la Dirección del Trabajo (DT) y la Comisión para el Mercado Financiero (CMF).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <Award className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
              <span className="block font-bold text-slate-900 text-base">+15 Años</span>
              <span className="text-[11px] text-slate-500">De trayectoria en Chile</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <Users className="w-6 h-6 text-sky-600 mx-auto mb-2" />
              <span className="block font-bold text-slate-900 text-base">+500 Clientes</span>
              <span className="text-[11px] text-slate-500">Empresas respaldadas</span>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
              <Shield className="w-6 h-6 text-amber-600 mx-auto mb-2" />
              <span className="block font-bold text-slate-900 text-base">100% Blindaje</span>
              <span className="text-[11px] text-slate-500">Conformidad legal estricta</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-slate-900 mb-2">Nuestros Principios Rectores</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Ética & Transparencia:</strong> Cada planificación y auditoría se sustenta en la legislación vigente, resguardando la reputación de nuestros representados.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Proactividad Preventiva:</strong> Nos anticipamos a los cambios en la normativa tributaria y fiscalizaciones antes de que impacten los balances del cliente.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Disponibilidad Directa:</strong> Atención ejecutiva continua con socios directores y especialistas dedicados, con atención telefónica 24/7.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-800 transition-colors"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-[#7cb342] hover:bg-[#689f38] transition-colors cursor-pointer"
          >
            Contactar al equipo
          </button>
        </div>
      </div>
    </div>
  );
};
