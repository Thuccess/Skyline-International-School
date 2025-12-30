
import React from 'react';
import { Calendar, Clock, MapPin, ChevronRight, Image as ImageIcon } from 'lucide-react';

const NewsEvents: React.FC = () => {
  const news = [
    {
      id: "1",
      title: "Science Fair Excellence 2025",
      date: "Oct 15, 2025",
      category: "Academic",
      summary: "Our secondary school students presented innovative energy solutions at the district science fair.",
      img: "/students.jpeg"
    },
    {
      id: "2",
      title: "Debate Club Champions",
      date: "Nov 02, 2025",
      category: "Co-curricular",
      summary: "Skyline students excel in district debate competition, showcasing exceptional public speaking and critical thinking skills.",
      img: "/student-debate.png"
    },
    {
      id: "3",
      title: "Inter-School Sports Victory",
      date: "Dec 12, 2025",
      category: "Sports",
      summary: "Skyline football team won the Kiryandongo District Championship in a thrilling final.",
      img: "/students.jpeg"
    }
  ];

  const events = [
    { title: "Term 1 Enrollment Deadline", date: "Jan 15, 2026", time: "05:00 PM", location: "Admin Office" },
    { title: "Parent-Teacher Consultation", date: "Feb 08, 2026", time: "09:00 AM", location: "Main Hall" },
    { title: "Annual Sports Day", date: "Mar 20, 2026", time: "08:30 AM", location: "School Field" }
  ];

  return (
    <div className="animate-in fade-in duration-700 bg-sky-light pb-24">
      {/* Header */}
      <div className="bg-navy-900 py-24 text-center">
        <h1 className="text-5xl font-serif font-bold text-white mb-4">News & Events</h1>
        <p className="text-gold-400 font-medium">Keep up with our vibrant school community</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main News Area */}
          <div className="lg:col-span-2 space-y-12">
            <h2 className="text-3xl font-serif font-bold text-navy-900 flex items-center gap-3">
              Latest Stories
              <div className="h-px bg-gray-200 flex-grow"></div>
            </h2>
            <div className="space-y-8">
              {news.map((item) => (
                <article key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-md flex flex-col md:flex-row hover:shadow-xl transition-shadow group border border-sky-200 hover:border-gold-400">
                  <div className="md:w-1/3 aspect-video md:aspect-square overflow-hidden">
                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-8 md:w-2/3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-gold-400 text-navy-900 text-[10px] font-bold uppercase tracking-widest rounded">{item.category}</span>
                        <span className="text-xs text-gray-500 flex items-center gap-1"><Clock className="h-3 w-3" /> {item.date}</span>
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-navy-900 mb-4 group-hover:text-gold-600 transition-colors">{item.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.summary}</p>
                    </div>
                    <button className="mt-6 flex items-center gap-2 text-navy-900 font-bold text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                      Read More <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-12">
            {/* Events Calendar */}
            <section className="bg-navy-900 text-white p-8 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-serif font-bold mb-8 text-gold-400 flex items-center gap-2">
                <Calendar className="h-6 w-6" /> Events Calendar
              </h2>
              <div className="space-y-6">
                {events.map((event, i) => (
                  <div key={i} className="flex gap-4 border-b border-navy-700 pb-6 last:border-0">
                    <div className="shrink-0 flex flex-col items-center justify-center bg-navy-800 w-16 h-16 rounded border border-navy-700">
                      <span className="text-gold-400 font-bold text-lg">{event.date.split(' ')[1]}</span>
                      <span className="text-[10px] uppercase tracking-tighter text-gray-400">{event.date.split(' ')[0]}</span>
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm leading-tight">{event.title}</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Clock className="h-3 w-3" /> {event.time}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MapPin className="h-3 w-3" /> {event.location}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Gallery Grid */}
            <section className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h2 className="text-2xl font-serif font-bold mb-6 text-navy-900 flex items-center gap-2">
                <ImageIcon className="h-6 w-6 text-gold-500" /> Photo Gallery
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "/student-in-front-of-class.png",
                  "/student-debate.png",
                  "/student-in-classroom.png",
                  "/students.jpeg",
                  "/student-in-front-of-class.png",
                  "/student-debate.png"
                ].map((src, i) => (
                  <div key={i} className="aspect-square bg-gray-100 rounded overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                    <img 
                      src={src} 
                      alt={
                        src.includes("front-of-class") ? "Skyline International School Students in Front of School Building" :
                        src.includes("debate") ? "Skyline International School Students in Debate" :
                        src.includes("classroom") ? "Skyline International School Students in Classroom" :
                        "Skyline International School Students"
                      } 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 text-center py-2 text-xs font-bold text-navy-900 uppercase tracking-widest hover:text-gold-600 transition-colors">
                View Full Gallery
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsEvents;
