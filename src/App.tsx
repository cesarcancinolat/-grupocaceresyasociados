/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { HowWeHelp } from './components/HowWeHelp';
import { LinksOfInterest } from './components/LinksOfInterest';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ClientPortalModal } from './components/ClientPortalModal';
import { ContactModal } from './components/ContactModal';
import { AboutModal } from './components/AboutModal';
import { ServiceItem } from './types';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isClientPortalOpen, setIsClientPortalOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [quoteServiceTitle, setQuoteServiceTitle] = useState('');

  // Communicates height to parent window when embedded in an iframe for 100% responsive height
  useEffect(() => {
    const notifyParentHeight = () => {
      try {
        if (window.parent && window.parent !== window) {
          const body = document.body;
          const html = document.documentElement;
          const height = Math.max(
            body.scrollHeight,
            body.offsetHeight,
            html.clientHeight,
            html.scrollHeight,
            html.offsetHeight
          );

          window.parent.postMessage(
            {
              type: 'GESTA_IFRAME_RESIZE',
              height: height,
              url: window.location.href,
            },
            '*'
          );
        }
      } catch {
        // Cross-origin safe
      }
    };

    // Initial triggers
    notifyParentHeight();
    const t1 = setTimeout(notifyParentHeight, 200);
    const t2 = setTimeout(notifyParentHeight, 600);
    const t3 = setTimeout(notifyParentHeight, 1500);

    // Window resize
    window.addEventListener('resize', notifyParentHeight);

    // Parent ping listener
    const onMessage = (e: MessageEvent) => {
      if (
        e.data &&
        (e.data === 'GESTA_GET_HEIGHT' ||
          e.data.type === 'GESTA_GET_HEIGHT' ||
          e.data.action === 'resize')
      ) {
        notifyParentHeight();
      }
    };
    window.addEventListener('message', onMessage);

    // Mutation Observer to watch layout expansions
    const observer = new MutationObserver(() => {
      notifyParentHeight();
    });
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('resize', notifyParentHeight);
      window.removeEventListener('message', onMessage);
      observer.disconnect();
    };
  }, [selectedService, isClientPortalOpen, isContactOpen, isAboutOpen]);

  const handleOpenQuote = (serviceTitle: string) => {
    setQuoteServiceTitle(serviceTitle);
    setIsContactOpen(true);
  };

  const handleLearnMore = () => {
    const el = document.getElementById('servicios');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };


  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header matching exact 3-column top row & centered navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenClientPortal={() => setIsClientPortalOpen(true)}
        onOpenContact={() => {
          setQuoteServiceTitle('');
          setIsContactOpen(true);
        }}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Carousel */}
        <Hero
          onLearnMore={handleLearnMore}
          onOpenContact={() => {
            setQuoteServiceTitle('');
            setIsContactOpen(true);
          }}
          onOpenAbout={() => setIsAboutOpen(true)}
        />

        {/* 2. Services Section */}
        <Services onSelectService={(service) => setSelectedService(service)} />

        {/* 3. How We Help Section ("¿Cómo te apoyamos?") */}
        <HowWeHelp
          onOpenContact={() => {
            setQuoteServiceTitle('Diagnóstico Integral Inicial');
            setIsContactOpen(true);
          }}
        />

        {/* 4. Links of Interest ("Links de interés") */}
        <LinksOfInterest />
      </main>

      {/* Footer matching exact bottom bar "www.gestaempresa.cl" */}
      <Footer
        onOpenContact={() => {
          setQuoteServiceTitle('');
          setIsContactOpen(true);
        }}
        onOpenClientPortal={() => setIsClientPortalOpen(true)}
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Modals */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestQuote={handleOpenQuote}
      />

      <ClientPortalModal
        isOpen={isClientPortalOpen}
        onClose={() => setIsClientPortalOpen(false)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        preselectedService={quoteServiceTitle}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        onOpenContact={() => {
          setQuoteServiceTitle('');
          setIsContactOpen(true);
        }}
      />

      {/* Floating WhatsApp Action */}
      <div className="fixed bottom-5 right-5 z-40">
        <a
          href="https://wa.me/56997140040?text=Hola%20Gesta%20y%20Vimax,%20deseo%20solicitar%20asesor%C3%ADa%20contable%20y%20tributaria"
          target="_blank"
          rel="noreferrer"
          aria-label="Contactar por WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          title="Chatear por WhatsApp: (56) 9 9714 0040"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
        </a>
      </div>
    </div>
  );
}
