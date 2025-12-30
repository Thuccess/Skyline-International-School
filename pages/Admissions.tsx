
import React, { useState } from 'react';
import { Download, CheckCircle2, FileText, Info, HelpCircle, MessageCircle, Sparkles, Send, GraduationCap } from 'lucide-react';
import { SCHOOL_INFO, getWhatsAppLink } from '../constants';

const Admissions: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    level: 'Senior 1',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waMessage = `*Secondary School Admission Inquiry (S1-S4)*\n\n*Student Name:* ${formData.studentName}\n*Applying for:* ${formData.level}\n*Parent Phone:* ${formData.phone}\n\n"Hello Skyline, I would like to inquire about the secondary admission process for the South Sudan system."`;
    window.open(getWhatsAppLink(waMessage), '_blank');
  };

  return (
    <div className="animate-in fade-in duration-1000 bg-white">
      {/* Header */}
      <section className="bg-navy-900 py-16 sm:py-24 lg:py-32 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/student-in-front-of-class.png"
            alt="Skyline International School Campus"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/80 via-navy-900/60 to-navy-900"></div>
        </div>
        <div className="absolute inset-0 opacity-10 pointer-events-none z-10">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-400 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-20 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-4 sm:mb-6 tracking-tight uppercase">Secondary Enrollment</h1>
          <p className="text-gold-400 text-sm sm:text-base lg:text-xl font-light tracking-[0.15em] sm:tracking-[0.2em] uppercase">S1 - S4 Academic Cycle {SCHOOL_INFO.enrollmentYear}</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 sm:-mt-12 lg:-mt-16 relative z-10 pb-16 sm:pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8 sm:space-y-10 lg:space-y-12">
            
            {/* Admissions Pathway */}
            <section className="bg-white p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl lg:rounded-[2.5rem] shadow-premium border border-gray-100">
              <div className="flex items-center gap-3 sm:gap-4 mb-8 sm:mb-10 lg:mb-12">
                <div className="bg-navy-900 p-2 sm:p-2.5 lg:p-3 rounded-xl sm:rounded-2xl text-gold-400 shadow-lg">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 tracking-tight">Your Path to Skyline</h2>
              </div>
              
              <div className="relative space-y-16 before:absolute before:left-7 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {[
                  { step: "01", title: "Direct Inquiry", desc: "Start a conversation with our admissions desk on WhatsApp to confirm vacancy in S1, S2, S3, or S4.", highlight: true },
                  { step: "02", title: "Academic Records", desc: "Provide PLE (Primary Leaving Exam) results for S1 intake or transfer reports for S2-S4.", highlight: false },
                  { step: "03", title: "Placement Interview", desc: "A brief session with the Head of Secondary to assess student readiness and stream placement (for S3 candidates).", highlight: false },
                  { step: "04", title: "Secure Admission", desc: "Finalize registration, obtain school requirements, and prepare to soar at Skyline.", highlight: false }
                ].map((item, idx) => (
                  <div key={idx} className={`relative pl-16 group`}>
                    <div className={`absolute left-0 top-0 w-14 h-14 rounded-full flex items-center justify-center font-serif font-bold text-2xl transition-all duration-500 ${
                      item.highlight ? 'bg-gold-400 text-navy-900 shadow-lg shadow-gold-400/30' : 'bg-sky-light border-2 border-sky-200 text-gray-400 group-hover:border-gold-400 group-hover:text-gold-500 group-hover:bg-white'
                    }`}>
                      {item.step}
                    </div>
                    <div>
                      <h3 className={`text-2xl font-serif font-bold mb-3 ${item.highlight ? 'text-gold-600' : 'text-navy-900'}`}>{item.title}</h3>
                      <p className="text-gray-500 leading-relaxed max-w-xl font-light text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Entry Requirements */}
            <section className="bg-navy-900 p-12 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <h2 className="text-4xl font-serif font-bold mb-10 tracking-tight">Essential Documents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "PLE Results (Original & Copy)",
                  "Previous Secondary Reports (for S2-S4)",
                  "Valid Birth Certificate / National ID",
                  "Transfer Letter from previous school",
                  "6 Passport Size Photographs",
                  "Recent Medical Assessment Record"
                ].map((req, i) => (
                  <div key={i} className="flex gap-4 items-center bg-navy-800/50 backdrop-blur-sm p-5 rounded-2xl border border-white/10 hover:border-gold-400/50 transition-all">
                    <CheckCircle2 className="text-gold-400 h-6 w-6 shrink-0" />
                    <span className="text-sm font-medium opacity-90">{req}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-premium border border-gold-200/50 ring-4 ring-gold-50/50 relative overflow-hidden">
              <div className="text-center mb-10">
                <div className="bg-wa/10 w-16 h-16 rounded-2xl flex items-center justify-center text-wa mx-auto mb-6 shadow-inner-soft">
                   <MessageCircle className="h-8 w-8" fill="currentColor" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-navy-900 mb-2 leading-none">Fast Apply</h3>
                <p className="text-gray-400 text-[10px] uppercase tracking-widest font-bold">Secondary Admissions Desk</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Student Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-wa outline-none transition-all placeholder:text-gray-300 text-sm"
                    value={formData.studentName}
                    onChange={(e) => setFormData({...formData, studentName: e.target.value})}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">Grade Level</label>
                  <select
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-wa outline-none text-sm"
                    value={formData.level}
                    onChange={(e) => setFormData({...formData, level: e.target.value})}
                  >
                    <option>Senior 1</option>
                    <option>Senior 2</option>
                    <option>Senior 3 (Science Stream)</option>
                    <option>Senior 3 (Arts Stream)</option>
                    <option>Senior 4 (Candidate Year)</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 ml-1">WhatsApp Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="+256..."
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-wa outline-none text-sm"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-wa text-white py-5 rounded-2xl font-bold hover:bg-wa-dark transition-all uppercase tracking-widest text-xs shadow-xl shadow-wa/20 flex items-center justify-center gap-3 mt-4 group"
                >
                  <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" /> Chat with Admissions
                </button>
              </form>
            </div>

            <div className="bg-sky-light p-8 rounded-3xl border border-sky-200">
               <div className="flex items-center gap-3 text-navy-900 font-bold mb-4">
                 <Info className="h-5 w-5 text-gold-500" />
                 <span>Important Notice</span>
               </div>
               <p className="text-xs text-gray-500 leading-relaxed">
                 Skyline strictly follows the South Sudan Ministry of Education guidelines. All applicants for Senior 1 must have successfully completed Primary 8 (P8).
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
