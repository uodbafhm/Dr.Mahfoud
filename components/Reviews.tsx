
import React from 'react';
import { REVIEWS_DATA, CLINIC_INFO } from '../constants';
import { motion } from 'framer-motion';

interface ReviewsProps {
  lang: 'ar' | 'en';
  t: any;
}

const Reviews: React.FC<ReviewsProps> = ({ lang, t }) => {
  return (
    <section className="py-24 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">{t.reviews}</h2>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <span className="font-black text-slate-600">4.9 / 5 (300+ {lang === 'ar' ? 'تقييم' : 'Reviews'})</span>
            </div>
          </div>
          <a 
            href={CLINIC_INFO.mapsLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-6 py-3 bg-white border border-slate-200 rounded-2xl font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-3 shadow-sm"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/Google_Maps_icon_%282015-2020%29.svg" className="w-5 h-5" alt="Google Maps" />
            <span>{lang === 'ar' ? 'عرض على خرائط جوجل' : 'View on Google Maps'}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS_DATA.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-white/50 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img src={review.avatar} className="w-14 h-14 rounded-2xl object-cover" alt={review.author} />
                <div>
                  <h4 className="font-black text-slate-900">{review.author}</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{review.date}</p>
                </div>
              </div>
              <div className="flex text-yellow-400 text-sm mb-4">
                {[...Array(review.rating)].map((_, i) => <i key={i} className="fas fa-star"></i>)}
              </div>
              <p className="text-slate-600 font-medium leading-relaxed italic">
                "{review.comment}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
