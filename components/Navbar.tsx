
import React, { useState, useRef } from 'react';
import { Language } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  lang: Language;
  t: any;
  currentPage: string;
  setCurrentPage: (page: 'home' | 'about' | 'contact') => void;
  toggleLang: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ lang, t, currentPage, setCurrentPage, toggleLang }) => {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // Fix: Changed NodeJS.Timeout to any to resolve the "Cannot find namespace 'NodeJS'" error
  const timeoutRef = useRef<any>(null);

  const navLinks = [
    { id: 'home', label: t.navHome },
    { id: 'about', label: t.navAbout },
    { id: 'contact', label: t.navContact },
  ];

  // Hover handlers for smooth menu interaction
  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setLangMenuOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setLangMenuOpen(false);
    }, 150);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-4 py-4">
      <div className="max-w-7xl mx-auto glass rounded-2xl flex items-center justify-between px-6 py-3 shadow-lg border border-white/40">
        {/* Title / Logo Typography */}
        <div 
          onClick={() => setCurrentPage('home')}
          className="cursor-pointer group"
        >
          <h1 className="text-xl md:text-2xl font-black tracking-tighter text-blue-600 transition-all duration-300 group-hover:tracking-normal group-hover:drop-shadow-sm">
            {t.clinicName}
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => setCurrentPage(link.id as any)}
              className={`relative text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                currentPage === link.id ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500'
              }`}
            >
              {link.label}
              {currentPage === link.id && (
                <motion.div 
                  layoutId="navUnderline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full" 
                />
              )}
            </button>
          ))}
        </div>

        {/* Desktop Controls */}
        <div className="hidden md:flex items-center space-x-4 rtl:space-x-reverse">
          {/* Language Switcher with Hover Effect */}
          <div 
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button 
              className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 rounded-xl transition-all duration-300 font-bold text-sm border-2 ${
                langMenuOpen 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                  : 'bg-slate-50 text-slate-700 border-slate-100 hover:border-blue-200 hover:bg-white'
              }`}
            >
              <i className={`fas fa-globe transition-transform duration-500 ${langMenuOpen ? 'rotate-180' : ''}`}></i>
              <span>{lang === 'ar' ? 'العربية' : 'English'}</span>
              <i className={`fas fa-chevron-down text-[10px] transition-transform duration-300 ${langMenuOpen ? 'rotate-180' : ''}`}></i>
            </button>
            
            <AnimatePresence>
              {langMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute top-full mt-2 right-0 w-36 glass rounded-2xl shadow-2xl overflow-hidden py-1.5 border border-white/60"
                >
                  <button 
                    onClick={() => { toggleLang('ar'); setLangMenuOpen(false); }}
                    className={`w-full px-4 py-2.5 text-right flex items-center justify-between group transition-colors duration-200 ${
                      lang === 'ar' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-bold">العربية</span>
                    {lang === 'ar' && <i className="fas fa-check text-[10px]"></i>}
                  </button>
                  <button 
                    onClick={() => { toggleLang('en'); setLangMenuOpen(false); }}
                    className={`w-full px-4 py-2.5 text-left flex items-center justify-between group transition-colors duration-200 ${
                      lang === 'en' ? 'text-blue-600 bg-blue-50/50' : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="text-sm font-bold">English</span>
                    {lang === 'en' && <i className="fas fa-check text-[10px]"></i>}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button 
            onClick={() => setCurrentPage('contact')}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold shadow-xl shadow-blue-100 hover:bg-blue-700 hover:shadow-blue-200 hover:-translate-y-0.5 transition-all duration-300 transform active:scale-95"
          >
            {t.navAppointment}
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-slate-800 p-2 hover:bg-slate-100 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden mt-4 mx-4 glass rounded-3xl overflow-hidden shadow-2xl border border-white/50"
          >
            <div className="flex flex-col p-8 space-y-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { setCurrentPage(link.id as any); setMobileMenuOpen(false); }}
                  className={`text-xl font-black transition-colors ${currentPage === link.id ? 'text-blue-600' : 'text-slate-800'}`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-6 border-t border-slate-100">
                <p className="text-[10px] font-black text-slate-400 mb-4 uppercase tracking-[0.2em]">{lang === 'ar' ? 'اللغة' : 'Language'}</p>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => toggleLang('ar')}
                    className={`p-3 rounded-2xl font-bold transition-all ${
                      lang === 'ar' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    العربية
                  </button>
                  <button 
                    onClick={() => toggleLang('en')}
                    className={`p-3 rounded-2xl font-bold transition-all ${
                      lang === 'en' ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
              <button 
                onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200"
              >
                {t.navAppointment}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
