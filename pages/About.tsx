
import React from 'react';
import { Target, Compass, Heart, Users, Star, Shield, Lightbulb, MapPin } from 'lucide-react';
import { CORE_VALUES, SCHOOL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="animate-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="bg-navy-900 py-12 sm:py-16 lg:py-20 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white mb-3 sm:mb-4 px-4">About Our School</h1>
        <div className="w-16 sm:w-20 lg:w-24 h-0.5 sm:h-1 bg-gold-400 mx-auto"></div>
      </div>

      {/* Overview */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-gold-600 font-bold uppercase tracking-widest text-xs sm:text-sm">Founded on Tradition</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 mt-2 mb-4 sm:mb-6 lg:mb-8">Our Heritage & Commitment</h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              At Skyline International School, we are committed to inspiring every learner to Learn. Grow. Soar. We welcome all new and continuing students to join us for the 2026/2027 academic year, a year filled with innovation, growth, and excellence.
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
              Skyline International School is a modern, values-driven institution offering high-quality education from early childhood through secondary levels. We provide a balanced and dynamic learning experience that blends academic rigor, creativity, and global exposure.
            </p>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Our school is a progressive, multicultural learning community dedicated to shaping confident, capable, and compassionate young people. We provide a nurturing environment where students are encouraged to explore knowledge, develop their character, and discover their full potential.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-premium border-4 border-gold-400/30">
            <img 
              src="/student-in-front-of-class.png" 
              alt="Skyline International School Students in Front of School Building" 
              className="w-full h-full object-cover aspect-[4/3]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent"></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 lg:mt-16">
          <div className="bg-sky-light p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-sky-200">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-navy-900 mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <Compass className="text-gold-500 h-5 w-5 sm:h-6 sm:w-6" /> Motto Explanation
            </h3>
            <div className="space-y-4 sm:space-y-6">
              {[
                { word: "Learn", text: "Acquiring knowledge, skills, and understanding through academic inquiry." },
                { word: "Grow", text: "Expanding one's character, maturity, and emotional intelligence." },
                { word: "Soar", text: "Achieving excellence and making a meaningful impact on the world." }
              ].map((item, i) => (
                <div key={i} className="flex gap-3 sm:gap-4 flex-col sm:flex-row">
                  <div className="text-gold-600 font-bold text-lg sm:text-xl font-serif shrink-0 w-16 sm:w-20">{item.word}</div>
                  <div className="text-gray-700 text-sm sm:text-base">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 sm:py-16 lg:py-24 bg-navy-900 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          <div className="bg-navy-800 p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border border-gold-400/20 flex flex-col items-center text-center hover:border-gold-400/40 transition-colors">
            <div className="bg-gold-400 p-3 sm:p-4 rounded-full mb-4 sm:mb-6 lg:mb-8 border-2 border-sky-light/30">
              <Target className="h-8 w-8 sm:h-10 sm:w-10 text-navy-900" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4 sm:mb-6">Our Vision</h2>
            <p className="text-navy-100 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              To build a vibrant, inclusive learning community where every student can learn with confidence, grow in character and ability, and soar toward a future filled with opportunity, dignity, and leadership.
            </p>
          </div>
          <div className="bg-navy-800 p-6 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border border-gold-400/20 flex flex-col items-center text-center hover:border-gold-400/40 transition-colors">
            <div className="bg-gold-400 p-3 sm:p-4 rounded-full mb-4 sm:mb-6 lg:mb-8 border-2 border-sky-light/30">
              <Lightbulb className="h-8 w-8 sm:h-10 sm:w-10 text-navy-900" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold mb-4 sm:mb-6">Our Mission</h2>
            <p className="text-navy-100 text-sm sm:text-base lg:text-lg leading-relaxed font-light">
              Our mission is to provide a safe, supportive, and high-quality educational environment where students learn through meaningful experiences, grow through nurturing guidance and cultural respect, and soar by developing the skills, resilience, and global perspectives needed to thrive and contribute positively to their world.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 mb-3 sm:mb-4 uppercase tracking-tighter">Our Core Values</h2>
            <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-gold-400 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { name: "Excellence", desc: "We pursue high academic and personal standards in all we do." },
              { name: "Integrity", desc: "We uphold honesty, responsibility, and sound moral character." },
              { name: "Respect", desc: "We value diversity, cultural identity, and the dignity of every individual." },
              { name: "Creativity", desc: "We empower students to think critically, dream boldly, and solve problems independently." },
              { name: "Growth Mindset", desc: "We encourage resilience, learning from challenges, and continuous self-improvement." },
              { name: "Collaboration", desc: "We work together as a community—teachers, students, and families—to support each learner." },
              { name: "Leadership", desc: "We nurture confident, responsible, and influential young leaders." },
              { name: "Compassion", desc: "We promote kindness, empathy, and support for others." }
            ].map((value, idx) => (
              <div key={idx} className="p-4 sm:p-6 lg:p-8 border border-sky-200 rounded-xl hover:shadow-xl transition-shadow text-center group bg-sky-light/30 hover:bg-white">
                <div className="mb-3 sm:mb-4 inline-block p-3 sm:p-4 rounded-full bg-sky-light text-navy-900 group-hover:bg-gold-400 group-hover:text-white transition-colors border-2 border-gold-400/20 group-hover:border-gold-400">
                  <Star className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h3 className="text-base sm:text-lg lg:text-xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors mb-2 sm:mb-3">{value.name}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Skyline */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-white to-sky-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-navy-900 mb-3 sm:mb-4">Why Choose Skyline International School?</h2>
            <div className="w-16 sm:w-20 h-0.5 sm:h-1 bg-gold-400 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {[
              { title: "Safe & Supportive Environment", desc: "A nurturing learning environment where every student feels valued and secure." },
              { title: "Qualified Teachers", desc: "Dedicated, caring, and professional educators committed to student success." },
              { title: "Strong Academic Foundation", desc: "Rigorous academic programs combined with character-building initiatives." },
              { title: "Multicultural Community", desc: "An inclusive school community that celebrates diversity and cultural identity." },
              { title: "Modern Teaching Methods", desc: "Learner-centered approaches that engage and inspire students." },
              { title: "Affordable Quality Education", desc: "Accessible, high-quality education that provides excellent value." },
              { title: "Co-curricular Activities", desc: "Programs that build confidence, skills, and well-rounded development." },
              { title: "Moral & Social Guidance", desc: "Comprehensive support to develop responsible, ethical citizens." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl border border-sky-200 hover:shadow-xl transition-all hover:border-gold-400 group">
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center mb-4 group-hover:bg-gold-400 group-hover:scale-110 transition-all">
                    <Star className="h-6 w-6 text-gold-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-navy-900 mb-2 group-hover:text-gold-600 transition-colors">{item.title}</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-sky-light to-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12 sm:mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-4 sm:mb-6">Our Leadership</h2>
            <div className="w-20 sm:w-24 lg:w-32 h-1 sm:h-1.5 bg-gold-400 mx-auto rounded-full mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4">Guided by experienced educational leaders and visionaries committed to excellence</p>
          </div>

          {/* Directors */}
          <div className="mb-12 sm:mb-16 lg:mb-20">
            <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10 lg:mb-12">
              <div className="h-px bg-gradient-to-r from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-navy-900 uppercase tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
                Directors
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
              </h3>
              <div className="h-px bg-gradient-to-l from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-5xl mx-auto">
              {[
                { name: "Wangkhor Matai Liah Deng" },
                { name: "Marial Riek Bol" }
              ].map((person, i) => (
                <div key={i} className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-sky-200 hover:border-gold-400">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 via-gold-400/0 to-gold-400/5 group-hover:from-gold-400/5 group-hover:via-gold-400/10 group-hover:to-gold-400/5 transition-all duration-500"></div>
                  <div className="relative aspect-[4/5] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.1)_0%,_transparent_70%)]"></div>
                    <Users className="h-24 w-24 sm:h-28 sm:w-28 text-gold-400/40 group-hover:text-gold-400/60 transition-all duration-500 group-hover:scale-110" />
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"></div>
                  </div>
                  <div className="relative p-6 sm:p-8 text-center bg-gradient-to-b from-white to-sky-light/20">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-400 border-4 border-white shadow-lg flex items-center justify-center">
                        <Users className="h-6 w-6 sm:h-7 sm:w-7 text-navy-900" />
                      </div>
                    </div>
                    <div className="mt-6 sm:mt-8">
                      <h4 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-navy-900 mb-2 sm:mb-3 leading-tight">{person.name}</h4>
                      <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/10 border border-gold-400/30 rounded-full">
                        <div className="w-1.5 h-1.5 rounded-full bg-gold-400"></div>
                        <span className="text-gold-600 font-bold text-xs sm:text-sm uppercase tracking-widest">Director</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Leadership */}
          <div className="mb-12 sm:mb-16 lg:mb-20">
            <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10 lg:mb-12">
              <div className="h-px bg-gradient-to-r from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-navy-900 uppercase tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
                Academic Leadership
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
              </h3>
              <div className="h-px bg-gradient-to-l from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto">
              {[
                { role: "Head Teacher", name: "Bang Stephen Ter", icon: Shield },
                { role: "Director of Study", name: "Changkuoth Nyang", icon: Shield }
              ].map((person, i) => {
                const IconComponent = person.icon;
                return (
                  <div key={i} className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-sky-200 hover:border-gold-400">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 via-gold-400/0 to-gold-400/5 group-hover:from-gold-400/5 group-hover:via-gold-400/10 group-hover:to-gold-400/5 transition-all duration-500"></div>
                    <div className="relative aspect-[4/5] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.1)_0%,_transparent_70%)]"></div>
                      <IconComponent className="h-20 w-20 sm:h-24 sm:w-24 text-gold-400/40 group-hover:text-gold-400/60 transition-all duration-500 group-hover:scale-110" />
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"></div>
                    </div>
                    <div className="relative p-6 sm:p-8 text-center bg-gradient-to-b from-white to-sky-light/20">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-400 border-4 border-white shadow-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 text-navy-900" />
                        </div>
                      </div>
                      <div className="mt-6 sm:mt-8">
                        <h4 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-navy-900 mb-2 sm:mb-3 leading-tight">{person.name}</h4>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/10 border border-gold-400/30 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold-400"></div>
                          <span className="text-gold-600 font-bold text-xs sm:text-sm uppercase tracking-widest">{person.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Administrative Leadership */}
          <div>
            <div className="flex items-center justify-center gap-4 mb-8 sm:mb-10 lg:mb-12">
              <div className="h-px bg-gradient-to-r from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-navy-900 uppercase tracking-tight flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
                Administrative
                <div className="w-2 h-2 rounded-full bg-gold-400"></div>
              </h3>
              <div className="h-px bg-gradient-to-l from-transparent via-gold-400 to-gold-400 flex-1 max-w-32"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 max-w-4xl mx-auto">
              {[
                { role: "Secretary", name: "Gatdor Gai", icon: Users }
              ].map((person, i) => {
                const IconComponent = person.icon;
                return (
                  <div key={i} className="group relative bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-sky-200 hover:border-gold-400">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-400/0 via-gold-400/0 to-gold-400/5 group-hover:from-gold-400/5 group-hover:via-gold-400/10 group-hover:to-gold-400/5 transition-all duration-500"></div>
                    <div className="relative aspect-[4/5] bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.1)_0%,_transparent_70%)]"></div>
                      <IconComponent className="h-20 w-20 sm:h-24 sm:w-24 text-gold-400/40 group-hover:text-gold-400/60 transition-all duration-500 group-hover:scale-110" />
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"></div>
                    </div>
                    <div className="relative p-6 sm:p-8 text-center bg-gradient-to-b from-white to-sky-light/20">
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-400 border-4 border-white shadow-lg flex items-center justify-center">
                          <IconComponent className="h-6 w-6 sm:h-7 sm:w-7 text-navy-900" />
                        </div>
                      </div>
                      <div className="mt-6 sm:mt-8">
                        <h4 className="text-lg sm:text-xl lg:text-2xl font-serif font-bold text-navy-900 mb-2 sm:mb-3 leading-tight">{person.name}</h4>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-400/10 border border-gold-400/30 rounded-full">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold-400"></div>
                          <span className="text-gold-600 font-bold text-xs sm:text-sm uppercase tracking-widest">{person.role}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
