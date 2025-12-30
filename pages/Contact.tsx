
import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Facebook, Twitter, Instagram, MessageCircle } from 'lucide-react';
import { SCHOOL_INFO, getWhatsAppLink } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);

  // Initialize Map
  useEffect(() => {
    // Standard Leaflet coordinates for Bweyale, Kiryandongo District, Uganda
    const position: [number, number] = [2.2381, 32.3336];

    if (mapRef.current && !leafletMap.current) {
      // Check if L (Leaflet) is available on the window
      if ((window as any).L) {
        const L = (window as any).L;
        
        leafletMap.current = L.map(mapRef.current, {
          center: position,
          zoom: 15,
          scrollWheelZoom: false, // Prevent accidental zooming while scrolling the page
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(leafletMap.current);

        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `
            <div style="background-color: #0a1d37; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 3px solid #d4af37; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.3);">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-graduation-cap"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 40]
        });

        L.marker(position, { icon: customIcon })
          .addTo(leafletMap.current)
          .bindPopup(`
            <div style="padding: 10px; font-family: 'Inter', sans-serif;">
              <h4 style="font-family: 'Crimson Pro', serif; font-weight: bold; margin-bottom: 5px; color: #0a1d37; font-size: 16px;">Skyline International School</h4>
              <p style="font-size: 12px; color: #64748b; margin-bottom: 10px;">Bweyale Town, Kiryandongo District</p>
              <a href="https://www.google.com/maps/dir/?api=1&destination=2.2381,32.3336" target="_blank" style="display: block; background: #25D366; color: white; text-align: center; padding: 5px; border-radius: 5px; text-decoration: none; font-weight: bold; font-size: 11px;">Get Directions</a>
            </div>
          `);
      }
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `*New Contact Message*\n\n*From:* ${formData.name}\n*Email:* ${formData.email}\n*Subject:* ${formData.subject}\n\n*Message:* ${formData.message}`;
    window.open(getWhatsAppLink(waMessage), '_blank');
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-700 bg-sky-light">
      {/* Header */}
      <section className="bg-navy-900 py-24 text-center">
        <h1 className="text-5xl font-serif font-bold text-white mb-4 uppercase">Contact Us</h1>
        <div className="w-16 h-1 bg-gold-400 mx-auto"></div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-10 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details Card */}
          <div className="space-y-8">
            <div className="bg-white p-12 rounded-2xl shadow-xl border border-gray-100">
              <h2 className="text-3xl font-serif font-bold text-navy-900 mb-10">Get in Touch</h2>
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="bg-gradient-to-br from-navy-900 to-navy-800 p-4 rounded-xl text-gold-400 shrink-0 border border-gold-400/20">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-navy-900 mb-1">Our Location</h4>
                    <p className="text-gray-600 leading-relaxed">{SCHOOL_INFO.location}</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-gradient-to-br from-navy-900 to-navy-800 p-4 rounded-xl text-gold-400 shrink-0 border border-gold-400/20">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-navy-900 mb-1">Direct Chat & Calls</h4>
                    <div className="flex flex-col text-gray-600">
                      {SCHOOL_INFO.phones.map(p => (
                        <a 
                          key={p} 
                          href={`https://wa.me/${p.replace(/[^0-9]/g, '')}`} 
                          target="_blank" 
                          className="hover:text-gold-600 flex items-center gap-2 transition-colors"
                        >
                          {p} <MessageCircle className="h-3 w-3 text-[#25D366]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-gradient-to-br from-navy-900 to-navy-800 p-4 rounded-xl text-gold-400 shrink-0 border border-gold-400/20">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-navy-900 mb-1">Email Inquiry</h4>
                    <p className="text-gray-600">{SCHOOL_INFO.email}</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-16 pt-8 border-t border-gray-100">
                <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400 mb-6 text-center">Follow Our Progress</h4>
                <div className="flex justify-center gap-6">
                  <a href="#" className="p-3 bg-gray-50 rounded-full hover:bg-gold-400 transition-all"><Facebook className="h-6 w-6 text-navy-900" /></a>
                  <a href="#" className="p-3 bg-gray-50 rounded-full hover:bg-gold-400 transition-all"><Twitter className="h-6 w-6 text-navy-900" /></a>
                  <a href="#" className="p-3 bg-gray-50 rounded-full hover:bg-gold-400 transition-all"><Instagram className="h-6 w-6 text-navy-900" /></a>
                </div>
              </div>
            </div>

            {/* School Building Image */}
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-premium border-4 border-gold-400/30 mb-8">
              <img 
                src="/student-in-front-of-class.png" 
                alt="Skyline International School Building" 
                className="w-full h-full object-cover aspect-[16/9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 z-10">
                <div className="bg-white/90 backdrop-blur-sm px-6 py-3 rounded-xl shadow-lg">
                  <h4 className="font-serif font-bold text-navy-900 text-lg mb-1">Skyline International School</h4>
                  <p className="text-gray-600 text-sm">{SCHOOL_INFO.location}</p>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="bg-sky-100 h-96 rounded-[2.5rem] shadow-premium border border-sky-200 relative overflow-hidden group">
               <div ref={mapRef} className="w-full h-full z-10"></div>
               <div className="absolute top-4 left-4 z-20 pointer-events-none">
                 <div className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg font-bold text-navy-900 text-xs border border-white/50">
                   Find Us in Bweyale
                 </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-12 rounded-2xl shadow-xl border border-gray-100 h-fit">
            <h2 className="text-3xl font-serif font-bold text-navy-900 mb-2">Send Instant Message</h2>
            <p className="text-gray-500 mb-10 text-sm">Preferred method: WhatsApp for faster response times.</p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-navy-900 outline-none" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-navy-900 outline-none" 
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Subject</label>
                <select 
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-navy-900 outline-none"
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                >
                  <option>General Inquiry</option>
                  <option>Admissions Question</option>
                  <option>Careers</option>
                  <option>Others</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea 
                  rows={6} 
                  required
                  className="w-full px-4 py-4 bg-gray-50 border border-gray-200 rounded focus:ring-2 focus:ring-navy-900 outline-none resize-none" 
                  placeholder="How can we help you?"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-[#25D366] text-white py-5 rounded font-bold uppercase tracking-[0.2em] text-sm hover:bg-[#20ba5a] transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <MessageCircle className="h-5 w-5" /> Chat via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
