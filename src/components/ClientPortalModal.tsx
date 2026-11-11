import React, { useState } from 'react';
import { X, Lock, Building, FileText, Download, CheckCircle, AlertCircle, LogOut } from 'lucide-react';

interface ClientPortalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClientPortalModal: React.FC<ClientPortalModalProps> = ({ isOpen, onClose }) => {
  const [rut, setRut] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rut || !password) {
      setError('Por favor ingrese su RUT y clave de acceso.');
      return;
    }
    setError('');
    setIsLoggedIn(true);
  };

  const handleDemoLogin = () => {
    setRut('76.432.190-K');
    setPassword('demo123');
    setError('');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setRut('');
    setPassword('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden relative border border-slate-100 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header Bar */}
        <div className="bg-[#0f4388] text-white p-6 relative flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-white">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Portal Clientes GESTA & VIMAX</h3>
              <p className="text-xs text-blue-100/80">Plataforma privada de reportería contable y tributaria</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isLoggedIn ? (
          /* Login Form */
          <div className="p-6 sm:p-8 space-y-6">
            <div className="text-center max-w-md mx-auto">
              <p className="text-xs text-slate-500">
                Ingrese sus credenciales tributarias corporativas provistas por su consultor asignado.
              </p>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  RUT Empresa / Representante Legal
                </label>
                <input
                  type="text"
                  placeholder="Ej: 76.543.210-K"
                  value={rut}
                  onChange={(e) => setRut(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-600 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Clave Secreta
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-600 transition-all"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded text-sky-600 focus:ring-sky-500" />
                  <span>Recordar sesión</span>
                </label>
                <a href="#contacto" onClick={onClose} className="text-sky-600 hover:underline">
                  ¿Olvidó su clave?
                </a>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0f4388] hover:bg-[#0c356d] text-white font-medium text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Iniciar Sesión
                </button>

                <button
                  type="button"
                  onClick={handleDemoLogin}
                  className="w-full py-2 px-4 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#7cb342] border border-[#7cb342]/30 font-medium text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Building className="w-3.5 h-3.5 text-[#7cb342]" />
                  <span className="text-slate-800 font-semibold">Acceso Rápido Demo (Probar Portal)</span>
                </button>
              </div>
            </form>

            <div className="text-center pt-2 border-t border-slate-100">
              <span className="text-xs text-slate-400">
                ¿Aún no es cliente?{' '}
                <button
                  onClick={onClose}
                  className="text-emerald-600 hover:underline font-semibold"
                >
                  Solicite una reunión aquí
                </button>
              </span>
            </div>
          </div>
        ) : (
          /* Client Dashboard View */
          <div className="p-6 sm:p-8 space-y-6">
            {/* Account header */}
            <div className="flex items-start justify-between bg-slate-50 p-4 rounded-xl border border-slate-200/80">
              <div>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full inline-block mb-1">
                  ESTADO: AL DÍA CON EL SII
                </span>
                <h4 className="font-bold text-slate-900 text-base">Inversiones & Servicios Los Andes SpA</h4>
                <p className="text-xs text-slate-500">RUT: 76.432.190-K · Plan Full Contable & Tributario</p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-white text-xs flex items-center gap-1 transition-colors"
                title="Cerrar Sesión"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <span className="block text-xs text-slate-500">Último F29</span>
                <span className="text-sm font-bold text-emerald-600 flex items-center justify-center gap-1 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Declarado
                </span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <span className="block text-xs text-slate-500">Previred</span>
                <span className="text-sm font-bold text-emerald-600 flex items-center justify-center gap-1 mt-0.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Pagado
                </span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <span className="block text-xs text-slate-500">Auditor Asignado</span>
                <span className="text-sm font-bold text-slate-800 mt-0.5">Carlos Cáceres</span>
              </div>
            </div>

            {/* Document Downloads */}
            <div>
              <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Documentos Disponibles para Descarga
              </h5>
              <div className="space-y-2">
                {[
                  { title: 'Formulario 29 - Período Tributario Reciente (PDF)', date: 'Declarado al SII', size: '240 KB' },
                  { title: 'Balance General Tributario 8 Columnas (Excel)', date: 'Cierre Comercial', size: '1.2 MB' },
                  { title: 'Carpeta Tributaria Electrónica para Créditos Bancarios', date: 'Vigente con código de verificación', size: '680 KB' },
                  { title: 'Certificado de Cumplimiento Laboral y Previsional (F30-1)', date: 'Dirección del Trabajo', size: '180 KB' },
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-100 hover:border-slate-300 bg-white hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-sky-600" />
                      <div>
                        <span className="block text-xs font-semibold text-slate-800">{doc.title}</span>
                        <span className="block text-[11px] text-slate-400">{doc.date} · {doc.size}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => alert(`Descargando: ${doc.title}`)}
                      className="p-1.5 text-slate-500 hover:text-sky-700 rounded-md hover:bg-sky-50 transition-colors"
                      title="Descargar archivo"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Cerrar Portal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
