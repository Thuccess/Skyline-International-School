
import React from 'react';
import { Trophy, Music, Users, Heart, Star, Sparkles, BookOpen } from 'lucide-react';

const StudentLife: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Header */}
      <section className="bg-navy-900 py-24 text-center text-white">
        <h1 className="text-5xl font-serif font-bold mb-4 uppercase">Life Beyond the Classroom</h1>
        <p className="text-gold-400 font-light tracking-[0.3em] uppercase">Holistic Development</p>
      </section>

      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl font-serif font-bold text-navy-900 mb-8">Character is Our Foundation</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At Skyline, we believe education is more than just academic performance. It's about developing character, building social skills, and discovering hidden talents. Our students are encouraged to participate in a rich variety of activities that complement their studies.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Whether on the sports field, in the music room, or within student-led clubs, every experience at Skyline is designed to help students grow and soar.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="/student-debate.png" alt="Skyline International School Students in Debate" className="rounded-xl shadow-lg mt-8 object-cover h-full" />
            <img src="/student-in-classroom.png" alt="Skyline International School Students in Classroom" className="rounded-xl shadow-lg object-cover h-full" />
          </div>
        </div>
      </section>

      {/* Co-curricular & Clubs */}
      <section className="py-24 bg-sky-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-navy-900 mb-4">Co-curricular Activities</h2>
            <div className="w-20 h-1 bg-gold-400 mx-auto"></div>
          </div>
          
          {/* Featured Activity Image */}
          <div className="mb-16 max-w-4xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gold-400/30">
              <img 
                src="/student-debate.png" 
                alt="Skyline International School Students Engaged in Debate Activity" 
                className="w-full h-full object-cover aspect-[16/9]"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy-900/90 via-navy-900/50 to-transparent p-8">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">Active Learning Through Debate</h3>
                <p className="text-gold-200 text-sm">Students develop critical thinking, public speaking, and confidence through our vibrant debate program.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Sports & Athletics", icon: <Trophy />, list: ["Football", "Netball", "Athletics", "Basketball"] },
              { title: "Arts & Culture", icon: <Music />, list: ["Choir", "Drama", "Traditional Dance", "Visual Arts"] },
              { title: "Skills & Logic", icon: <Star />, list: ["Chess", "ICT Club", "Debating", "Cookery"] },
              { title: "Leadership", icon: <Users />, list: ["Prefects Body", "Scouts", "Rotaract", "Peer Mentors"] }
            ].map((box, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-sky-200 hover:border-gold-400 bg-gradient-to-br from-white to-sky-light/20">
                <div className="text-gold-600 mb-6 flex justify-center">{box.icon}</div>
                <h3 className="text-xl font-bold text-navy-900 mb-6 text-center group-hover:text-gold-600 transition-colors">{box.title}</h3>
                <ul className="space-y-3">
                  {box.list.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold-400"></div> {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welfare & Guidance */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-navy-900 rounded-[3rem] p-12 lg:p-24 text-white">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <Heart className="h-16 w-16 text-gold-400 mx-auto" />
              <h2 className="text-4xl font-serif font-bold">Student Welfare & Guidance</h2>
              <p className="text-xl text-navy-100 font-light leading-relaxed">
                The well-being of our students is our top priority. We provide a supportive ecosystem that includes professional counseling, career guidance, and a robust pastoral care system.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-12">
                <div className="bg-navy-800 p-8 rounded-2xl border border-gold-400/20 text-left hover:border-gold-400/40 transition-colors">
                  <h4 className="text-gold-400 font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5" /> Mental Health
                  </h4>
                  <p className="text-sm text-navy-200">Our dedicated school counselor is available for one-on-one sessions with students.</p>
                </div>
                <div className="bg-navy-800 p-8 rounded-2xl border border-gold-400/20 text-left hover:border-gold-400/40 transition-colors">
                  <h4 className="text-gold-400 font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="h-5 w-5" /> Career Advisory
                  </h4>
                  <p className="text-sm text-navy-200">Guidance for secondary students on university pathways and vocational choices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StudentLife;
