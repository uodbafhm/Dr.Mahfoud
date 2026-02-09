
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SERVICES_DATA, CLINIC_INFO } from '../constants';

interface ContactProps {
  lang: 'ar' | 'en';
  t: any;
}

const Contact: React.FC<ContactProps> = ({ lang, t }) => {
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Find the readable service name (Arabic preferred for the message)
    const selectedService = SERVICES_DATA.find(s => s.id === formData.service);
    const serviceLabel = selectedService ? selectedService.title : formData.service;

    // Construct the WhatsApp message template
    const whatsappText = `السلام عليكم دكتور محفوظ، أود حجز موعد جديد:

👤 *المريض* : ${formData.name}
📞 *الهاتف* : ${formData.phone}
🏥 *الخدمة* : ${serviceLabel}
📅 *التاريخ* : ${formData.date}
🕒 *الوقت* : ${formData.time}
💬 *رسالة* : ${formData.message || 'لا توجد ملاحظات إضافية'}

_يرجى تأكيد الحجز فوراً_`;

    const encodedText = encodeURIComponent(whatsappText);
    const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsapp.replace('+', '')}?text=${encodedText}`;

    // Show success message in UI
    setIsSent(true);
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Reset success message after 5 seconds
    setTimeout(() => setIsSent(false), 5000);
  };

  const workingHours = [
    { day: t.monday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
    { day: t.tuesday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
    { day: t.wednesday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
    { day: t.thursday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
    { day: t.friday, hours: t.closed, isClosed: true },
    { day: t.saturday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
    { day: t.sunday, hours: "8:30 AM – 12:30 PM, 4:30 PM – 9 PM" },
  ];

  return (
    <section className="py-24 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Form Side */}
          <motion.div 
            initial={{ opacity: 0, x: lang === 'ar' ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8">{t.contactUs}</h2>
            <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.fullName}</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder={lang === 'ar' ? 'أدخل اسمك الكامل...' : 'Enter your full name...'}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.phone}</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    placeholder="+968"
                  />
                </div>

                <div>
                  <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.selectService}</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none appearance-none"
                  >
                    <option value="">{t.selectService}</option>
                    {SERVICES_DATA.map(service => (
                      <option key={service.id} value={service.id}>
                        {lang === 'ar' ? service.title : service.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.appointmentDate}</label>
                    <input 
                      type="date" 
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.appointmentTime}</label>
                    <input 
                      type="time" 
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-black text-slate-400 uppercase tracking-widest mb-2">{t.message}</label>
                  <textarea 
                    rows={3}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl font-bold focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none resize-none"
                    placeholder={lang === 'ar' ? 'ملاحظات إضافية...' : 'Additional notes...'}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] transition-all active:scale-95"
                >
                  {t.send}
                </button>
              </form>
              
              {isSent && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-emerald-50 text-emerald-700 rounded-2xl font-bold text-center border border-emerald-100"
                >
                  <i className="fas fa-check-circle mr-2 rtl:ml-2"></i>
                  {t.successMsg}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Info Side */}
          <motion.div 
            initial={{ opacity: 0, x: lang === 'ar' ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <h3 className="text-3xl font-black text-slate-900 mb-8">{t.workingHours}</h3>
              <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-white">
                {workingHours.map((item, idx) => (
                  <div 
                    key={idx}
                    className={`flex justify-between items-center p-6 border-b border-slate-50 last:border-0 ${item.isClosed ? 'bg-red-50/30' : ''}`}
                  >
                    <span className="font-black text-slate-900">{item.day}</span>
                    <span className={`font-bold ${item.isClosed ? 'text-red-500' : 'text-slate-500'}`}>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-3xl font-black text-slate-900 mb-8">{t.location}</h3>
              <div className="flex flex-col sm:flex-row items-center gap-6 glass p-8 rounded-[3rem] border border-white">
                 <div className="bg-blue-100 p-6 rounded-3xl text-blue-600">
                   <i className="fas fa-map-marker-alt text-4xl"></i>
                 </div>
                 <div className="flex-1 text-center sm:text-right rtl:sm:text-right ltr:sm:text-left">
                   <p className="text-xl font-black text-slate-900 mb-2">Sur, Oman</p>
                   <p className="text-slate-500 font-bold">Sharqiya South, Sultanate of Oman</p>
                   <a 
                     href={CLINIC_INFO.mapsLink} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="mt-4 inline-block text-blue-600 font-black border-b-2 border-blue-600 pb-1"
                   >
                     {lang === 'ar' ? 'عرض في الخريطة' : 'View map location'}
                   </a>
                 </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
