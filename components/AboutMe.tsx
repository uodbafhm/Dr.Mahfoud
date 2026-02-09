
import React from 'react';
import { motion } from 'framer-motion';

interface AboutMeProps {
  lang: 'ar' | 'en';
  t: any;
}

const AboutMe: React.FC<AboutMeProps> = ({ lang, t }) => {
  return (
    <section id="about" className="py-24 px-4">
      <div className="max-w-7xl mx-auto glass rounded-[4rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-16 shadow-2xl overflow-hidden relative">
        {/* Background Accents */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100 rounded-full blur-[100px] opacity-50"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-50 rounded-full blur-[100px] opacity-50"></div>

        <div className="w-full md:w-1/3 flex justify-center">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full p-3 border-4 border-blue-600 border-dashed animate-[spin_20s_linear_infinite] absolute inset-0 -m-3"></div>
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-2xl relative z-10 bg-white">
              <img 
                src="https://i.postimg.cc/MpkmHs6z/pexels-pavel-danilyuk-6812553.jpg" 
                alt="Dr. Mahfoud"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Status Indicator */}
            <div className="absolute bottom-4 right-4 z-20 bg-emerald-500 w-8 h-8 rounded-full border-4 border-white"></div>
          </motion.div>
        </div>

        <div className="w-full md:w-2/3 text-center md:text-right rtl:md:text-right ltr:md:text-left">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8">{t.aboutTitle}</h2>
          <p className="text-xl md:text-2xl text-slate-600 font-medium leading-loose mb-10">
            {t.aboutDesc}
          </p>
          
          <div className="grid grid-cols-2 gap-8 mt-12">
            <div className="bg-white/50 p-6 rounded-3xl border border-white">
              <h4 className="text-3xl font-black text-blue-600 mb-2">15+</h4>
              <p className="font-bold text-slate-500 uppercase tracking-widest text-sm">{lang === 'ar' ? 'سنة خبرة' : 'Years Experience'}</p>
            </div>
            <div className="bg-white/50 p-6 rounded-3xl border border-white">
              <h4 className="text-3xl font-black text-blue-600 mb-2">5000+</h4>
              <p className="font-bold text-slate-500 uppercase tracking-widest text-sm">{lang === 'ar' ? 'مريض سعيد' : 'Happy Patients'}</p>
            </div>
          </div>
          
          <div className="mt-12">
             <div className="flex items-center gap-4 text-slate-400 font-black justify-center md:justify-start">
               <i className="fas fa-microscope text-2xl"></i>
               <span className="uppercase tracking-widest text-sm">Advanced Laser Tech</span>
               <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
               <i className="fas fa-dna text-2xl"></i>
               <span className="uppercase tracking-widest text-sm">Genetic Care</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
