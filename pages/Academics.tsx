
import React from 'react';
import { GraduationCap, Book, Users, ClipboardCheck, Sparkles, Globe, Beaker, Landmark, Computer, Award, BookOpen } from 'lucide-react';

const Academics: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <div className="bg-navy-900 py-16 sm:py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
            {Array.from({length: 12}).map((_, i) => (
              <div key={i} className="border-r border-white/20 h-full"></div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold text-white mb-4 sm:mb-6 tracking-tight">Secondary Excellence</h1>
          <div className="w-16 sm:w-20 lg:w-24 h-1 sm:h-1.5 bg-gold-400 mx-auto mb-4 sm:mb-6 lg:mb-8 rounded-full"></div>
          <p className="text-gold-300 text-sm sm:text-base lg:text-xl font-light tracking-widest uppercase px-4">South Sudan National Curriculum (S1 - S4)</p>
        </div>
      </div>

      {/* Curriculum Highlight */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center mb-8 sm:mb-12 lg:mb-16">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <div className="inline-flex p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-navy-50 text-navy-900">
                <Globe className="h-8 w-8 sm:h-10 sm:w-10" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900">The 4-Year Journey to Success</h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed font-light">
                Skyline International School follows the South Sudan General Secondary Education system. We prepare students over four intensive years (Senior 1 to Senior 4) for the <strong>South Sudan Secondary Certificate of Education (SSCE)</strong>.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="flex items-center gap-2 text-navy-900 font-bold text-sm sm:text-base">
                  <Award className="text-gold-500 h-4 w-4 sm:h-5 sm:w-5" /> Academic Rigor
                </div>
                <div className="flex items-center gap-2 text-navy-900 font-bold text-sm sm:text-base">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-gold-500" /> Mentorship
                </div>
              </div>
            </div>
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-premium border border-sky-200">
              <img 
                src="/student-in-classroom.png" 
                alt="Skyline International School Students Learning in Classroom" 
                className="w-full h-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
          <div className="bg-sky-light p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[2.5rem] border border-sky-200 shadow-inner-soft">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 mb-4 sm:mb-6">Curriculum Components</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {[
                { title: "Core Subjects", desc: "English, Mathematics, and General Science fundamentals." },
                { title: "Science Stream", desc: "Physics, Chemistry, and Biology specialization in S3-S4." },
                { title: "Arts Stream", desc: "Geography, History, and Literature focuses." },
                { title: "Technical Skills", desc: "ICT and Computer Studies for the modern world." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 bg-white rounded-xl border border-sky-200 group hover:border-gold-400 transition-colors hover:bg-sky-light/30">
                  <div className="w-2 h-2 rounded-full bg-gold-400 mt-2 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-navy-900 text-sm">{item.title}</h4>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic Stages */}
      <section className="space-y-0">
        {/* Foundation Years */}
        <div className="py-12 sm:py-16 lg:py-24 bg-sky-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold-400/20 rounded-full blur-2xl"></div>
              <img src="/student-in-classroom.png" alt="Skyline International School Students - S1-S2 Learning" className="rounded-3xl shadow-2xl relative z-10 w-full h-full object-cover" />
            </div>
            <div className="space-y-4 sm:space-y-6 order-1 lg:order-2">
              <div className="bg-navy-900 text-gold-400 px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-widest shadow-lg">Phase I: Foundation</div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900">Senior 1 & Senior 2</h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light">
                The first two years are dedicated to building a broad knowledge base. Students engage with all core subjects to discover their academic passions and develop critical study habits.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-3 sm:pt-4">
                {[
                  "South Sudan English",
                  "Comprehensive Maths",
                  "Introductory Sciences",
                  "Civics & Social Studies",
                  "Religious Education",
                  "Basic Computing"
                ].map((item, i) => (
                  <li key={i} className="list-none flex items-center gap-3 text-navy-800 font-semibold bg-sky-light p-4 rounded-2xl border border-sky-200 shadow-sm hover:border-gold-400 transition-colors">
                    <BookOpen className="h-4 w-4 text-gold-500" /> {item}
                  </li>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Specialization Years */}
        <div className="py-12 sm:py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-gold-400 text-navy-900 px-3 sm:px-4 lg:px-5 py-1.5 sm:py-2 rounded-full inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-widest shadow-lg">Phase II: Specialization</div>
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900">Senior 3 & Senior 4</h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed font-light">
                In Senior 3, students choose between the <strong>Science</strong> or <strong>Arts</strong> streams. Senior 4 is the candidate year, focused on intensive revision and mock examinations to ensure peak performance in the SSCE.
              </p>
              <div className="space-y-3 sm:space-y-4 pt-3 sm:pt-4">
                <div className="p-4 sm:p-6 lg:p-8 bg-navy-900 rounded-2xl sm:rounded-3xl text-white group hover:bg-navy-800 transition-colors cursor-default">
                  <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 mb-3 sm:mb-4">
                    <Beaker className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-gold-400" />
                    <h4 className="text-xl sm:text-2xl font-serif font-bold">The Science Stream</h4>
                  </div>
                  <p className="text-navy-100 text-xs sm:text-sm leading-relaxed opacity-80">
                    Advanced Physics, Chemistry, Biology, and Additional Mathematics for students pursuing Medicine, Engineering, or Technology.
                  </p>
                </div>
                <div className="p-4 sm:p-6 lg:p-8 bg-sky-light border border-sky-200 rounded-2xl sm:rounded-3xl text-navy-900 group hover:border-gold-400 transition-colors cursor-default">
                  <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 mb-3 sm:mb-4">
                    <Landmark className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-gold-600" />
                    <h4 className="text-xl sm:text-2xl font-serif font-bold">The Arts Stream</h4>
                  </div>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                    Geography, History, Literature, and Commerce for students destined for Law, Business, Diplomacy, or the Humanities.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gold-400/10 rounded-3xl rotate-3"></div>
              <img src="/students.jpeg" alt="Skyline International School Students - S3-S4" className="rounded-3xl shadow-2xl relative z-10 w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Boarding & Study Environment */}
        <div className="py-12 sm:py-16 lg:py-24 bg-navy-900 text-white overflow-hidden relative">
          <div className="absolute -bottom-20 -right-20 w-40 sm:w-60 lg:w-80 h-40 sm:h-60 lg:h-80 bg-gold-400/10 rounded-full blur-3xl"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold mb-3 sm:mb-4">Academic Residence</h3>
              <p className="text-navy-200 text-sm sm:text-base max-w-2xl mx-auto px-4">Providing a structured environment for Senior 1-4 students to excel.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
               <div className="p-6 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl bg-navy-800/50 border border-gold-400/20 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
                  <ClipboardCheck className="h-8 w-8 sm:h-10 sm:w-10 text-gold-400 mb-4 sm:mb-6" />
                  <h4 className="text-lg sm:text-xl font-serif font-bold mb-3 sm:mb-4">Evening Prep</h4>
                  <p className="text-xs sm:text-sm text-navy-200 leading-relaxed">Mandatory supervised study hours for all boarders, with teacher assistance available for difficult subjects.</p>
               </div>
               <div className="p-6 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl bg-navy-800/50 border border-gold-400/20 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
                  <Computer className="h-8 w-8 sm:h-10 sm:w-10 text-gold-400 mb-4 sm:mb-6" />
                  <h4 className="text-lg sm:text-xl font-serif font-bold mb-3 sm:mb-4">ICT Integration</h4>
                  <p className="text-xs sm:text-sm text-navy-200 leading-relaxed">Access to computer labs for research and digital assignments, ensuring our secondary students are tech-savvy.</p>
               </div>
               <div className="p-6 sm:p-8 lg:p-10 rounded-xl sm:rounded-2xl bg-navy-800/50 border border-gold-400/20 backdrop-blur-sm hover:border-gold-400/40 transition-colors">
                  <Users className="h-8 w-8 sm:h-10 sm:w-10 text-gold-400 mb-4 sm:mb-6" />
                  <h4 className="text-lg sm:text-xl font-serif font-bold mb-3 sm:mb-4">Peer Learning</h4>
                  <p className="text-xs sm:text-sm text-navy-200 leading-relaxed">Subject-based study groups encouraged for Senior 4 candidates to foster collective excellence.</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;

