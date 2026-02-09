
import React from 'react';

interface FooterProps {
  lang: 'ar' | 'en';
  t: any;
}

const Footer: React.FC<FooterProps> = ({ lang, t }) => {
  const phoneNumber = "96896213999";
  
  return (
    <footer className="relative mt-20">
      {/* Wide Google Maps with Gradient Overlay */}
      <div className="w-full h-[500px] grayscale hover:grayscale-0 transition-all duration-700 relative z-0 overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3674.5774!2d59.51367!3d22.5775366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e90a3b4fe528fd1%3A0xb702bfd81dfc5388!2z2LnZitin2K_ZhyDYp9iz2YbYp9mGINmF2K3ZgdmI2Lg!5e0!3m2!1sen!2som!4v1740000000000!5m2!1sen!2som" 
          className="w-full h-full border-0"
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
        
        {/* Gradient Overlays for smooth transition */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-slate-50 via-transparent to-transparent h-32"></div>
        <div className="absolute inset-x-0 bottom-0 pointer-events-none bg-gradient-to-t from-slate-50 to-transparent h-24"></div>
      </div>

      <div className="relative z-10 -mt-24 px-4 pb-12">
        <div className="max-w-7xl mx-auto glass p-8 md:p-12 rounded-[3.5rem] shadow-2xl flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-right rtl:md:text-right ltr:md:text-left">
          
          {/* Section 1: Circular Call Icon (Far Left in RTL) */}
          <div className="flex gap-4 order-3 md:order-1">
            <a 
              href={`tel:+${phoneNumber}`}
              className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-3xl text-white hover:scale-110 active:scale-95 transition-all shadow-xl shadow-blue-200/50"
            >
              <i className="fas fa-phone-alt"></i>
            </a>
          </div>

          {/* Section 2: Interactive Contact Buttons (Center) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full md:w-auto order-2" dir="ltr">
            {/* Call Button */}
            <a 
              href={`tel:+${phoneNumber}`}
              className="group flex flex-row items-center gap-4 p-6 bg-white/60 hover:bg-blue-600 hover:text-white rounded-[2.5rem] border border-white transition-all duration-300 shadow-sm hover:shadow-blue-200"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-colors">
                <i className="fas fa-phone text-xl"></i>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-blue-100 transition-colors">
                  {t.navContact}
                </span>
                <span className="text-xl font-black whitespace-nowrap">+{phoneNumber}</span>
              </div>
            </a>

            {/* WhatsApp Text Button */}
            <a 
              href={`https://wa.me/${phoneNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-row items-center gap-4 p-6 bg-white/60 hover:bg-green-500 hover:text-white rounded-[2.5rem] border border-white transition-all duration-300 shadow-sm hover:shadow-green-100"
            >
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:bg-white/20 group-hover:text-white transition-colors">
                <i className="fab fa-whatsapp text-2xl"></i>
              </div>
              <div className="flex flex-col items-start text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest group-hover:text-green-100 transition-colors">
                  WhatsApp
                </span>
                <span className="text-xl font-black whitespace-nowrap">+{phoneNumber}</span>
              </div>
            </a>
          </div>

          {/* Section 3: Clinic Info (Far Right in RTL) */}
          <div className="space-y-4 order-1 md:order-3">
            <h2 className="text-3xl font-black text-blue-600">{t.clinicName}</h2>
            <p className="text-slate-500 font-bold max-w-sm">
              {lang === 'ar' 
                ? 'نقدم لكم أجود أنواع الخدمات الطبية في مجال طب وجراحة الأسنان باستخدام أحدث الوسائل التكنولوجية في صور.' 
                : 'Providing you with the finest medical services in the field of dentistry using the latest technological means in Sur.'}
            </p>
          </div>

        </div>
        
        <div className="text-center mt-12">
          <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">{t.footerText}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
