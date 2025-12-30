
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppLink } from '../constants';

const WhatsAppButton: React.FC = () => {
  const handleClick = () => {
    const link = getWhatsAppLink("Hello Skyline International School! I am interested in learning more about your admissions for the 2026/2027 year.");
    window.open(link, '_blank');
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end group">
      <div className="bg-white px-5 py-3 rounded-2xl shadow-premium mb-3 mr-2 scale-0 group-hover:scale-100 transition-all duration-300 origin-bottom-right border border-gray-100/50 flex items-center gap-2">
        <span className="flex h-2 w-2 rounded-full bg-wa animate-pulse"></span>
        <p className="text-[10px] font-bold text-navy-900 uppercase tracking-widest whitespace-nowrap">Instant Chat Assistance</p>
      </div>
      <button
        onClick={handleClick}
        className="bg-wa text-white p-5 rounded-[1.5rem] shadow-premium hover:shadow-wa/40 transition-all transform hover:scale-110 active:scale-95 relative overflow-hidden"
        aria-label="Chat on WhatsApp"
      >
        <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 transition-transform rounded-full"></div>
        <MessageCircle className="h-8 w-8 relative z-10" fill="currentColor" />
        <span className="absolute inset-0 rounded-[1.5rem] ring-4 ring-wa animate-ping opacity-20 pointer-events-none"></span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
