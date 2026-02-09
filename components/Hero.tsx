
import React from 'react';
import { motion } from 'framer-motion';
import StatusBadge from './StatusBadge';

interface HeroProps {
  lang: 'ar' | 'en';
  t: any;
  onBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ lang, t, onBooking }) => {
  return (
    <section className="relative py-12 md:py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-center md:text-right rtl:md:text-right ltr:md:text-left">
          <StatusBadge lang={lang} t={t} />
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-7xl font-black mt-6 leading-tight tracking-tight text-slate-900"
          >
            {t.heroTitle}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto md:mx-0 leading-relaxed font-medium"
          >
            {t.heroSub}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <button 
              onClick={onBooking}
              className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-2xl hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300"
            >
              {t.bookNow}
            </button>
            <a 
              href="#services"
              className="px-8 py-4 glass text-blue-600 rounded-2xl font-black text-lg hover:bg-white transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>{t.navServices}</span>
              <i className={`fas fa-arrow-${lang === 'ar' ? 'left' : 'right'} text-sm`}></i>
            </a>
          </motion.div>
          
          {/* Trust Badges */}
          <div className="mt-12 flex items-center justify-center md:justify-start gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <i className="fas fa-certificate text-2xl"></i>
             <i className="fas fa-shield-alt text-2xl"></i>
             <i className="fas fa-award text-2xl"></i>
             <span className="text-xs font-black uppercase tracking-widest">{t.doctorName} Verified</span>
          </div>
        </div>
        
        {/* Visual Element */}
        <div className="flex-1 relative w-full max-w-lg md:max-w-none">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white"
          >
            <img 
              src="https://i.postimg.cc/Y2RVsDcm/pexels-pavel-danilyuk-6812564.jpg" 
              alt="Dental Care"
              className="w-full aspect-[4/5] object-cover"
            />
            {/* Overlay Info Card */}
            <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-3xl">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-2xl text-blue-600">
                  <i className="fas fa-hospital-user text-2xl"></i>
                </div>
                <div>
                  <h4 className="font-black text-slate-900">{t.doctorName}</h4>
                  <p className="text-sm font-bold text-slate-500">{lang === 'ar' ? 'استشاري طب وجراحة الأسنان' : 'Dental Surgery Consultant'}</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Background shapes */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-blue-100 rounded-full blur-[120px] -z-10 opacity-60"></div>
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-yellow-400 rounded-full blur-[80px] -z-10 opacity-30"></div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;
