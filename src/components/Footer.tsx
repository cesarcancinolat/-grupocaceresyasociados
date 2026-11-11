import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenContact: () => void;
  onOpenClientPortal: () => void;
  onOpenAbout: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  onOpenClientPortal,
  onOpenAbout,
}) => {
  return (
    <footer className="w-full bg-[#f4f5f7] border-t border-slate-200/80">
      {/* Top subtle footer info bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs text-slate-600">
          {/* Col 1: Firms (text-only, no logos) */}
          <div>
            <h5 className="font-bold text-slate-900 text-sm mb-1 tracking-tight">
              GESTA & VIMAX
            </h5>
            <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block mb-2.5">
              Auditores Consultores
            </span>
            <p className="text-slate-500 leading-relaxed">
              Especialistas en contabilidad, auditoría, tributación y asesoría legal integral para empresas en Chile.
            </p>
          </div>

          {/* Col 2: Services */}
          <div>
            <h5 className="font-semibold text-slate-800 text-xs mb-3 uppercase tracking-wider">
              Áreas de Práctica
            </h5>
            <ul className="space-y-1.5 text-slate-500">
              <li>Asesoría Legal & Comercial</li>
              <li>Planificación Financiera</li>
              <li>Contabilidad Integral IFRS</li>
              <li>Planificación Tributaria (F22/F29)</li>
              <li>Blindaje Corporativo & Patrimonial</li>
              <li>Gestión Laboral & Previred</li>
            </ul>
          </div>

          {/* Col 3: Direct Links */}
          <div>
            <h5 className="font-semibold text-slate-800 text-xs mb-3 uppercase tracking-wider">
              Navegación
            </h5>
            <ul className="space-y-1.5 text-slate-500">
              <li>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-slate-800 transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="hover:text-slate-800 transition-colors"
                >
                  Sobre Nosotros
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-slate-800 transition-colors"
                >
                  Contacto & Cotizaciones
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenClientPortal}
                  className="hover:text-sky-700 transition-colors font-medium"
                >
                  Portal de Clientes
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact info */}
          <div>
            <h5 className="font-semibold text-slate-800 text-xs mb-3 uppercase tracking-wider">
              Contacto
            </h5>
            <div className="space-y-2 text-slate-500">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" />
                <a href="tel:+56997140040" className="hover:text-slate-800">
                  (56) 9 9714 0040
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                <a href="mailto:contacto@gestaempresa.cl" className="hover:text-slate-800">
                  contacto@gestaempresa.cl
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                <span>Santiago, Región Metropolitana, Chile</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The exact bottom bar from design mockup */}
      <div className="w-full bg-[#ebecee] border-t border-slate-300/60 py-4 text-center">
        <a
          href="https://www.gestaempresa.cl"
          target="_blank"
          rel="noreferrer"
          className="text-xs sm:text-[13px] font-normal text-slate-700 hover:text-slate-900 tracking-wide transition-colors"
        >
          www.gestaempresa.cl
        </a>
      </div>
    </footer>
  );
};
