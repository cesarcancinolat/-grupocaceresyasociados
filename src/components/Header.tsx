import React, { useState } from 'react';
import { Headphones, Mail, Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenClientPortal: () => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenClientPortal,
  onOpenContact,
  onOpenAbout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);

    if (tab === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'servicios') {
      const el = document.getElementById('servicios');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (tab === 'contacto') {
      onOpenContact();
    } else if (tab === 'sobre-nosotros') {
      onOpenAbout();
    } else if (tab === 'acceso-clientes') {
      onOpenClientPortal();
    }
  };

  return (
    <header className="w-full bg-white border-b border-slate-100 z-40 sticky top-0 transition-all shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Top Branding Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left Brand: GESTA */}
          <div className="flex-1 flex justify-start">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="inline-block transition-transform hover:opacity-90"
              title="GESTA Auditores Consultores"
            >
              <img
                src="https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/LOGO-GESTA.jpg"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/assets/site/logo_gesta.jpg';
                }}
                alt="GESTA Auditores Consultores"
                className="h-9 sm:h-11 md:h-13 w-auto object-contain"
                loading="eager"
              />
            </a>
          </div>

          {/* Center Brand: VIMAX */}
          <div className="flex-[1.4] flex justify-center py-1">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="inline-block transition-transform hover:scale-[1.02]"
              title="VIMAX Auditores Consultores - Grupo Cáceres y Asociados"
            >
              <img
                src="https://www.gestaempresa.cl/v3/wp-content/uploads/2026/11/logo-vmax.png"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/assets/site/logo_vimax.png';
                }}
                alt="VIMAX Auditores Consultores"
                className="h-20 sm:h-24 md:h-28 lg:h-32 w-auto object-contain max-w-[280px] sm:max-w-[340px]"
                loading="eager"
              />
            </a>
          </div>

          {/* Right Section: Customer Support & Socials */}
          <div className="flex-1 hidden md:flex flex-col items-end justify-center gap-1.5">
            <div className="flex items-center gap-2 text-slate-600">
              <Headphones className="w-4 h-4 text-[#0f4388]" />
              <div className="text-right">
                <span className="block text-[11px] leading-tight text-slate-500 font-normal">
                  24/7 atención clientes
                </span>
                <a
                  href="tel:+56997140040"
                  className="font-semibold text-xs tracking-wider text-slate-800 hover:text-[#0f4388] transition-colors"
                >
                  (56) 9 9714 0040
                </a>
              </div>
            </div>

            {/* Social Icons matching design */}
            <div className="flex items-center gap-2 mt-0.5">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/grupocaceresyasociados.cl/"
                target="_blank"
                rel="noreferrer"
                title="Instagram Grupo Cáceres y Asociados"
                className="w-5 h-5 rounded-full border border-slate-400 flex items-center justify-center text-slate-600 hover:text-pink-600 hover:border-pink-500 transition-colors"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/56997140040?text=Hola,%20deseo%20consultar%20por%20los%20servicios%20de%20Gesta%20y%20Vimax"
                target="_blank"
                rel="noreferrer"
                title="WhatsApp Directo: (56) 9 9714 0040"
                className="w-5 h-5 rounded-full border border-slate-400 flex items-center justify-center text-slate-600 hover:text-emerald-600 hover:border-emerald-500 transition-colors"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
              </a>

              {/* Email */}
              <button
                type="button"
                onClick={onOpenContact}
                title="Escribir a contacto@gestaempresa.cl"
                className="w-5 h-5 rounded-full border border-slate-400 flex items-center justify-center text-slate-600 hover:text-sky-600 hover:border-sky-500 transition-colors"
              >
                <Mail className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Menu Bar */}
      <nav className="border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-12 py-3 text-sm font-medium">
            <button
              onClick={() => handleNavClick('home')}
              className={`transition-colors relative pb-1 ${
                activeTab === 'home'
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
              {activeTab === 'home' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#7cb342] rounded-full" />
              )}
            </button>

            <button
              onClick={() => handleNavClick('sobre-nosotros')}
              className={`transition-colors relative pb-1 ${
                activeTab === 'sobre-nosotros'
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sobre Nosotros
            </button>

            <button
              onClick={() => handleNavClick('servicios')}
              className={`transition-colors relative pb-1 ${
                activeTab === 'servicios'
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Servicios
            </button>

            <button
              onClick={() => handleNavClick('contacto')}
              className={`transition-colors relative pb-1 ${
                activeTab === 'contacto'
                  ? 'text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Contacto
            </button>

            <button
              onClick={() => handleNavClick('acceso-clientes')}
              className="text-slate-700 hover:text-[#0f4388] transition-colors flex items-center gap-1 font-medium relative pb-1 group"
            >
              <span>Acceso Clientes</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#0f4388]" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 px-4 pt-3 pb-5 space-y-2 bg-slate-50">
            <button
              onClick={() => handleNavClick('home')}
              className="block w-full text-left py-2 px-3 rounded-lg text-slate-800 hover:bg-white font-medium"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('sobre-nosotros')}
              className="block w-full text-left py-2 px-3 rounded-lg text-slate-800 hover:bg-white font-medium"
            >
              Sobre Nosotros
            </button>
            <button
              onClick={() => handleNavClick('servicios')}
              className="block w-full text-left py-2 px-3 rounded-lg text-slate-800 hover:bg-white font-medium"
            >
              Servicios
            </button>
            <button
              onClick={() => handleNavClick('contacto')}
              className="block w-full text-left py-2 px-3 rounded-lg text-slate-800 hover:bg-white font-medium"
            >
              Contacto
            </button>
            <button
              onClick={() => handleNavClick('acceso-clientes')}
              className="block w-full text-left py-2 px-3 rounded-lg bg-sky-50 text-sky-800 font-medium"
            >
              Acceso Clientes Portal
            </button>
            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 px-3">
              <span>Tel: (56) 9 9714 0040</span>
              <span>24/7 atención</span>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
