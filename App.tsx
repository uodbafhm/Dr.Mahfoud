
import React, { useState, useEffect, useMemo } from 'react';
import { translations } from './translations';
import { Language } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AboutMe from './components/AboutMe';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLang = (newLang: Language) => {
    setLang(newLang);
    setIsMenuOpen(false);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Hero lang={lang} t={t} onBooking={() => setCurrentPage('contact')} />
            <Services lang={lang} t={t} />
            <Reviews lang={lang} t={t} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <AboutMe lang={lang} t={t} />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
          >
            <Contact lang={lang} t={t} />
          </motion.div>
        );
      default:
        return <Hero lang={lang} t={t} onBooking={() => setCurrentPage('contact')} />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      <BackgroundEffect />
      
      <Navbar 
        lang={lang} 
        t={t} 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        toggleLang={toggleLang}
      />

      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      <Footer lang={lang} t={t} />

      {/* Floating Call Button (Replaced WhatsApp) */}
      <a 
        href="tel:+96896213999" 
        className="fixed bottom-6 right-6 z-50 bg-blue-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        <i className="fas fa-phone-alt text-2xl"></i>
      </a>
    </div>
  );
};

export default App;
