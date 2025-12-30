
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { SCHOOL_INFO, NAV_ITEMS, getWhatsAppLink } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-900 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-400 via-sky-light/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Brand Section */}
        <div className="lg:col-span-4 space-y-8">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="bg-gold-400 p-2.5 rounded-xl shadow-lg shadow-gold-400/20">
              <img 
                src="/logo.jpeg" 
                alt="Skyline International School Logo" 
                className="h-7 w-7 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl tracking-tight">SKYLINE</span>
              <span className="text-[9px] font-bold tracking-[0.25em] text-gold-400 uppercase">International School</span>
            </div>
          </Link>
          <p className="text-navy-300 text-sm leading-relaxed max-w-sm">
            Empowering students in Uganda with the intellectual tools and ethical foundations to lead in a complex world. Join a community of excellence.
          </p>
          <div className="flex gap-4">
            {[
              { icon: <Facebook className="h-5 w-5" />, href: "#" },
              { icon: <Twitter className="h-5 w-5" />, href: "#" },
              { icon: <Instagram className="h-5 w-5" />, href: "#" }
            ].map((social, i) => (
              <a key={i} href={social.href} className="p-3 rounded-xl bg-white/5 border border-sky-light/20 hover:bg-gold-400 hover:text-navy-900 hover:border-gold-400 hover:-translate-y-1 transition-all">
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-gold-400 text-xs font-bold uppercase tracking-[0.3em] mb-8">Navigation</h3>
            <ul className="space-y-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-navy-200 hover:text-gold-400 transition-colors text-sm font-medium">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-gold-400 text-xs font-bold uppercase tracking-[0.3em] mb-8">Contact</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <MapPin className="h-5 w-5 text-gold-400 shrink-0 mt-1" />
                <span className="text-navy-200 text-sm">{SCHOOL_INFO.location}</span>
              </li>
              <li className="space-y-3">
                 <a href={getWhatsAppLink("Inquiry")} target="_blank" className="flex gap-4 group">
                   <MessageCircle className="h-5 w-5 text-wa shrink-0 mt-1" fill="currentColor" />
                   <div className="flex flex-col">
                     <span className="text-white text-sm font-bold group-hover:text-wa transition-colors">{SCHOOL_INFO.phones[0]}</span>
                     <span className="text-[10px] text-wa font-bold tracking-widest uppercase">Chat Available</span>
                   </div>
                 </a>
              </li>
              <li className="flex gap-4">
                <Mail className="h-5 w-5 text-gold-400 shrink-0 mt-1" />
                <span className="text-navy-200 text-sm font-medium hover:text-white transition-colors">{SCHOOL_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Registration CTA */}
        <div className="lg:col-span-3">
          <div className="bg-white/5 border border-gold-400/20 p-8 rounded-[2rem] space-y-6 relative overflow-hidden group hover:border-gold-400/40 transition-colors">
            <div className="absolute top-0 right-0 w-24 h-24 bg-sky-light/20 rounded-full translate-x-8 -translate-y-8"></div>
            <h3 className="text-xl font-serif font-bold relative z-10">Start the Journey</h3>
            <p className="text-navy-300 text-xs leading-relaxed relative z-10">
              Registration is active for {SCHOOL_INFO.enrollmentYear}. Secure your child's spot today.
            </p>
            <Link
              to="/admissions"
              className="block w-full bg-gold-400 text-navy-900 py-4 rounded-xl font-bold text-xs uppercase tracking-widest text-center hover:bg-white transition-all shadow-xl shadow-gold-400/10"
            >
              Apply Online
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-white/5 text-center">
        <p className="text-navy-400 text-[10px] font-bold uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} {SCHOOL_INFO.name} &bull; {SCHOOL_INFO.motto} &bull; <span className="text-gold-400">2026 Update</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
