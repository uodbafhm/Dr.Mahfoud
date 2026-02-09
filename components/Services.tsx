
import React from 'react';
import { SERVICES_DATA } from '../constants';
import { motion } from 'framer-motion';

interface ServicesProps {
  lang: 'ar' | 'en';
  t: any;
}

const Services: React.FC<ServicesProps> = ({ lang, t }) => {
  return (
    <section id="services" className="py-24 px-4 bg-white/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{t.ourServices}</h2>
          <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                  <span className="text-3xl bg-white/20 backdrop-blur-md p-3 rounded-2xl">
                    {service.icon}
                  </span>
                </div>
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-black text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {lang === 'ar' ? service.title : service.id.charAt(0).toUpperCase() + service.id.slice(1)}
                </h3>
                <p className="text-slate-600 font-medium leading-relaxed">
                  {lang === 'ar' ? service.description : `Advanced ${service.id} procedures performed with precision and care for optimal dental health.`}
                </p>
                
                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center gap-2 text-blue-600 font-black cursor-pointer">
                  <span>{lang === 'ar' ? 'اعرف المزيد' : 'Learn More'}</span>
                  <i className={`fas fa-chevron-${lang === 'ar' ? 'left' : 'right'} text-xs`}></i>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
