
import React, { useState, useEffect } from 'react';

interface StatusBadgeProps {
  lang: 'ar' | 'en';
  t: any;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ lang, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [currentDay, setCurrentDay] = useState('');

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      // Oman Time is UTC+4
      const omanTime = new Date(now.toLocaleString("en-US", {timeZone: "Asia/Muscat"}));
      
      const day = omanTime.getDay(); // 0=Sun, 1=Mon, ..., 5=Fri, 6=Sat
      const hours = omanTime.getHours();
      const minutes = omanTime.getMinutes();
      const timeInMinutes = hours * 60 + minutes;

      // Monday-Thursday & Saturday-Sunday
      // 8:30 AM (510 min) – 12:30 PM (750 min)
      // 4:30 PM (990 min) – 9:00 PM (1260 min)
      
      const isWorkday = day !== 5; // Not Friday
      const isMorningShift = timeInMinutes >= 510 && timeInMinutes <= 750;
      const isEveningShift = timeInMinutes >= 990 && timeInMinutes <= 1260;

      setIsOpen(isWorkday && (isMorningShift || isEveningShift));
      
      // Update Clock
      const timeString = omanTime.toLocaleTimeString(lang === 'ar' ? 'ar-OM' : 'en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });
      
      const days = [t.sunday, t.monday, t.tuesday, t.wednesday, t.thursday, t.friday, t.saturday];
      setCurrentDay(days[day]);
      setCurrentTime(timeString);
    };

    checkStatus();
    const interval = setInterval(checkStatus, 1000); // Check every second for the clock
    return () => clearInterval(interval);
  }, [lang, t]);

  return (
    <div className="flex flex-col md:flex-row items-center gap-3">
      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-black text-sm transition-all duration-500 shadow-sm ${
        isOpen ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
      }`}>
        <span className={`relative flex h-3 w-3`}>
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            isOpen ? 'bg-emerald-400' : 'bg-red-400'
          }`}></span>
          <span className={`relative inline-flex rounded-full h-3 w-3 ${
            isOpen ? 'bg-emerald-500' : 'bg-red-500'
          }`}></span>
        </span>
        {isOpen ? t.statusOpen : t.statusClosed}
      </div>
      
      <div className="flex items-center gap-2 text-slate-500 font-bold text-xs bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
        <i className="far fa-clock"></i>
        <span>{currentDay} • {currentTime} ({t.omanTime})</span>
      </div>
    </div>
  );
};

export default StatusBadge;
