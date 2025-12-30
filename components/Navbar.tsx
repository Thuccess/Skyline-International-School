
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_INFO, getWhatsAppLink } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className={`sticky top-0 z-[100] transition-all duration-300 bg-navy-900 ${
      scrolled ? 'py-1 shadow-premium border-b border-gold-400/20' : 'py-3'
    }`}>
      {/* Top micro-bar - only visible when not scrolled */}
      {!scrolled && (
        <div className="hidden lg:flex max-w-7xl mx-auto px-8 py-1.5 text-[10px] justify-between text-navy-200 border-b border-navy-800/50 mb-2">
          <div className="flex gap-6 uppercase tracking-widest font-bold">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-default">
              {SCHOOL_INFO.location}
            </span>
            <a href={getWhatsAppLink("Inquiry")} target="_blank" className="flex items-center gap-1.5 hover:text-wa transition-colors">
              <MessageCircle className="h-3 w-3 text-wa" /> Admissions: {SCHOOL_INFO.phones[0]}
            </a>
          </div>
          <div className="italic font-serif opacity-80">"{SCHOOL_INFO.motto}"</div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 lg:gap-4 group">
            <div className="bg-gold-400 p-1.5 sm:p-2 lg:p-2.5 rounded-lg sm:rounded-xl group-hover:rotate-6 transition-transform shadow-lg shadow-gold-400/20">
              <img 
                src="/logo.jpeg" 
                alt="Skyline International School Logo" 
                className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg sm:text-xl lg:text-2xl leading-none tracking-tight text-white group-hover:text-gold-200 transition-colors">SKYLINE</span>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.2em] sm:tracking-[0.25em] text-gold-400 uppercase">International School</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-0.5 lg:gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative px-2 sm:px-3 lg:px-4 py-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-all group ${
                  isActive(item.path) ? 'text-gold-400' : 'text-navy-100 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute bottom-0 left-2 sm:left-3 lg:left-4 right-2 sm:right-3 lg:right-4 h-0.5 bg-gold-400 transition-transform duration-300 origin-left ${
                  isActive(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'
                }`}></span>
              </Link>
            ))}
            <a
              href={getWhatsAppLink("Application for Admission")}
              target="_blank"
              className="ml-3 sm:ml-4 lg:ml-6 bg-wa text-white px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-full font-bold text-[10px] sm:text-xs uppercase tracking-widest hover:bg-wa-dark transition-all shadow-lg hover:shadow-wa/30 flex items-center gap-1.5 sm:gap-2 group"
            >
              <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 group-hover:scale-110 transition-transform" fill="currentColor" /> <span className="hidden lg:inline">Apply Now</span><span className="lg:hidden">Apply</span>
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl bg-navy-800 text-gold-400 hover:bg-navy-700 transition-colors border border-gold-400/20 hover:border-gold-400/40"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] z-[90] bg-navy-900/95 backdrop-blur-xl animate-in slide-in-from-top-4">
          <div className="p-6 space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-6 py-5 rounded-2xl text-lg font-serif font-bold border border-white/5 transition-all ${
                  isActive(item.path) ? 'bg-gold-400 text-navy-900 shadow-xl' : 'text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-6">
              <a
                href={getWhatsAppLink("Admission")}
                target="_blank"
                className="w-full bg-wa text-white py-5 rounded-2xl font-bold uppercase tracking-widest text-center flex items-center justify-center gap-3 shadow-2xl"
              >
                <MessageCircle className="h-6 w-6" fill="currentColor" /> Apply on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
