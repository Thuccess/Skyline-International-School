
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Star, Award, ShieldCheck, GraduationCap, ChevronRight, UserPlus, MessageCircle, Quote, Users } from 'lucide-react';
import { SCHOOL_INFO, getWhatsAppLink } from '../constants';

const Home: React.FC = () => {
  const handleDirectWhatsApp = () => {
    window.open(getWhatsAppLink("Hello Skyline! I am viewing your website and would like to inquire about secondary school admissions for the S1-S4 South Sudan curriculum."), '_blank');
  };

  return (
    <div className="animate-in fade-in duration-1000">
      {/* Premium Hero Section */}
      <section className="relative min-h-[95vh] flex items-center bg-navy-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/student-in-front-of-class.png"
            alt="Skyline International School Students in Front of School Building"
            className="w-full h-full object-cover opacity-50 scale-105 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/70 to-navy-900">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-light/5 via-transparent to-gold-400/5"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-12 sm:pt-16 lg:pt-20">
          <div className="lg:col-span-8 space-y-4 sm:space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 sm:gap-3 bg-sky-light/20 backdrop-blur-md px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full border border-gold-400/30">
              <div className="flex h-2 w-2 rounded-full bg-gold-400 animate-ping"></div>
              <span className="text-gold-200 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em]">S1-S4 Intake Active 2026/27</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-white leading-[0.95] tracking-tight">
              Inspiring Minds. <br />
              <span className="text-gold-400 italic">Transforming</span> Futures.
            </h1>

            <p className="text-base sm:text-lg lg:text-xl text-navy-100 font-light leading-relaxed max-w-2xl opacity-90">
              A progressive, multicultural learning community dedicated to shaping confident, capable, and compassionate young people. We provide a nurturing environment where students are encouraged to explore knowledge, develop their character, and discover their full potential.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-5 pt-4 sm:pt-6">
              <button
                onClick={handleDirectWhatsApp}
                className="bg-wa hover:bg-wa-dark text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-full font-bold text-sm sm:text-base lg:text-lg transition-all transform hover:scale-105 shadow-2xl flex items-center justify-center gap-2 sm:gap-3 group"
              >
                Apply via WhatsApp <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:rotate-12 transition-transform" fill="currentColor" />
              </button>
              <Link
                to="/admissions"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-full font-bold text-sm sm:text-base lg:text-lg transition-all text-center"
              >
                Admission Journey
              </Link>
            </div>
          </div>

          {/* Quick Info Pillar */}
          <div className="hidden lg:flex lg:col-span-4 flex-col gap-3 lg:gap-4">
             {[
               { icon: <Award />, label: "Excellence", val: "SSCE Success Leader" },
               { icon: <Users />, label: "Community", val: "Nurturing Secondary Env." },
               { icon: <BookOpen />, label: "Curriculum", val: "South Sudan S1 - S4" }
             ].map((stat, i) => (
               <div key={i} className="bg-navy-800/40 backdrop-blur-lg border border-gold-400/20 p-4 lg:p-6 rounded-2xl lg:rounded-3xl hover:-translate-x-2 hover:border-gold-400/40 transition-all duration-500">
                 <div className="text-gold-400 mb-2 lg:mb-3">{stat.icon}</div>
                 <div className="text-white font-bold text-base lg:text-xl">{stat.val}</div>
                 <div className="text-navy-300 text-[10px] lg:text-xs uppercase tracking-widest">{stat.label}</div>
               </div>
             ))}
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block opacity-30">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/3 w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] bg-sky-light rounded-full opacity-50 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <div className="relative group">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold-400/10 rounded-full animate-float"></div>
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-premium">
              <img
                src="/student-in-classroom.png"
                alt="Skyline International School Students in Classroom"
                className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-navy-900 p-8 rounded-3xl shadow-2xl text-white hidden md:block max-w-[200px] animate-float" style={{animationDelay: '1s'}}>
              <div className="text-gold-400 font-bold text-4xl mb-1">Top</div>
              <div className="text-xs uppercase tracking-widest opacity-70">Secondary District Ranking</div>
            </div>
          </div>
          
          <div className="space-y-4 sm:space-y-6 lg:space-y-8">
            <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-gold-400 rounded-full"></div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 leading-tight">Expert S1-S4 <br /> <span className="text-gold-400">Education</span>.</h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-light">
              Skyline International School Bweyale provides a specialized 4-year secondary academic program. We focus on preparing students for the South Sudan Secondary Certificate of Education (SSCE) through rigorous training and modern facilities.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4">
              <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-sky-200 bg-sky-light/50 hover:bg-white hover:shadow-xl transition-all hover:border-gold-400">
                <ShieldCheck className="text-gold-500 mb-3 sm:mb-4 h-6 w-6 sm:h-8 sm:w-8" />
                <h4 className="font-bold text-navy-900 mb-2 text-sm sm:text-base">Science Labs</h4>
                <p className="text-xs sm:text-sm text-gray-500">Fully equipped for Physics, Chemistry, and Biology practicals.</p>
              </div>
              <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-sky-200 bg-sky-light/50 hover:bg-white hover:shadow-xl transition-all hover:border-gold-400">
                <Award className="text-gold-500 mb-3 sm:mb-4 h-6 w-6 sm:h-8 sm:w-8" />
                <h4 className="font-bold text-navy-900 mb-2 text-sm sm:text-base">Exam Success</h4>
                <p className="text-xs sm:text-sm text-gray-500">Intensive candidate preparation for the S4 national exams.</p>
              </div>
            </div>
              <Link to="/academics" className="inline-flex items-center gap-2 text-navy-900 font-bold border-b-2 border-gold-400 pb-1 text-sm sm:text-base hover:gap-4 transition-all hover:text-gold-600">
              Discover Our Secondary Program <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Academic Stages Journey */}
      <section className="py-16 sm:py-24 lg:py-32 bg-sky-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-3 sm:mb-4 tracking-tight">The Academic Cycle</h2>
            <div className="w-16 sm:w-20 lg:w-24 h-1 sm:h-1.5 bg-gold-400 mx-auto rounded-full"></div>
            <p className="text-sm sm:text-base text-gray-500 mt-4 sm:mt-6 max-w-xl mx-auto">A structured 4-year journey from S1 entry to S4 graduation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            {[
              { 
                lvl: "Foundation Stage", 
                title: "Senior 1 & Senior 2", 
                desc: "Focusing on core foundational subjects to build academic discipline and identify future specializations.", 
                img: "/student-in-front-of-class.png",
                color: "gold"
              },
              { 
                lvl: "Certificate Stage", 
                title: "Senior 3 & Senior 4", 
                desc: "Specialized Science and Arts streams leading to the National SSCE examinations and future university entry.", 
                img: "/students.jpeg",
                color: "navy"
              }
            ].map((card, i) => (
              <div key={i} className="group bg-white rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-sky-200 hover:border-gold-400">
                <div className="relative h-72 overflow-hidden">
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute top-4 left-4">
                    <span className="bg-navy-900 text-gold-400 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full">
                      {card.lvl}
                    </span>
                  </div>
                </div>
                <div className="p-6 sm:p-8 lg:p-10 space-y-3 sm:space-y-4">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-navy-900 leading-tight">{card.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-light text-xs sm:text-sm">{card.desc}</p>
                  <Link to="/academics" className="flex items-center gap-2 font-bold text-navy-900 group-hover:text-gold-600 transition-colors uppercase tracking-widest text-[10px] sm:text-xs pt-3 sm:pt-4">
                    Explore S1-S4 Curriculum <ChevronRight className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 sm:py-24 lg:py-32 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div className="grid grid-cols-12 h-full w-full">
            {Array.from({length: 24}).map((_, i) => <div key={i} className="border-r border-white h-full"></div>)}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4 sm:mb-6">What Our Community Says</h2>
            <div className="w-16 sm:w-20 lg:w-24 h-1 sm:h-1.5 bg-gold-400 mx-auto rounded-full"></div>
            <p className="text-navy-200 text-sm sm:text-base mt-4 sm:mt-6">Hear from parents and students about their Skyline experience</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {[
              {
                quote: "Skyline hasn't just taught my child academic subjects; it has taught them leadership. The 4-year secondary cycle here is transformative for every young person.",
                name: "Deng Ajak",
                role: "Parent",
                initials: "DA"
              },
              {
                quote: "My daughter's confidence has grown tremendously since joining Skyline. The teachers are dedicated and the South Sudan curriculum is well-structured. We're proud to be part of this community.",
                name: "Nyaluak Wani",
                role: "Parent",
                initials: "NW"
              },
              {
                quote: "As a Senior 4 student, I can say Skyline prepared me well for the SSCE exams. The Science stream here is excellent, and I'm ready for university studies.",
                name: "Achuoth Deng",
                role: "Student, S4 Science",
                initials: "AD"
              },
              {
                quote: "The boarding facilities and evening prep sessions have helped my son develop strong study habits. Skyline truly lives up to its motto: Learn. Grow. Soar.",
                name: "Wani Lual",
                role: "Parent",
                initials: "WL"
              },
              {
                quote: "I transferred to Skyline in Senior 2, and it was the best decision. The teachers care about each student's success, and the Arts stream has opened many opportunities for me.",
                name: "Ajak Nyang",
                role: "Student, S3 Arts",
                initials: "AN"
              },
              {
                quote: "The school's commitment to character development alongside academics is remarkable. My child has learned values that will serve them throughout life.",
                name: "Mary Deng",
                role: "Parent",
                initials: "MD"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-navy-800/50 backdrop-blur-sm border border-gold-400/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 hover:border-gold-400/40 transition-all hover:bg-navy-800/70">
                <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-gold-400 mb-4 sm:mb-6 opacity-60" />
                <p className="text-navy-100 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-400 flex items-center justify-center text-navy-900 font-bold text-sm sm:text-base shrink-0">
                    {testimonial.initials}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm sm:text-base">{testimonial.name}</div>
                    <div className="text-gold-400 text-xs sm:text-sm uppercase tracking-wider">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA Banner */}
      <section className="py-12 sm:py-16 lg:py-20 bg-wa relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-10 text-white relative z-10">
          <div className="space-y-2 sm:space-y-3 lg:space-y-4 text-center lg:text-left">
             <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold">Secondary Enrollment Open</h2>
             <p className="text-white/80 text-sm sm:text-base lg:text-lg">Inquire about Senior 1 through Senior 4 vacancies today.</p>
          </div>
          <button 
            onClick={handleDirectWhatsApp}
            className="bg-navy-900 hover:bg-black text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 rounded-full font-bold text-sm sm:text-base lg:text-xl transition-all shadow-2xl flex items-center gap-2 sm:gap-3 lg:gap-4 group w-full sm:w-auto justify-center"
          >
            Chat Admissions <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
