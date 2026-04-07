import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Skills = ({ theme }) => {
  const horizontalScrollRef = useRef(null);
  const [selectedImg, setSelectedImg] = useState(null);

  const isLight = theme === 1;
  const textColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const subTextColor = isLight ? 'text-[#002d2d]/40' : 'text-white/40';
  const borderColor = isLight ? 'border-[#002d2d]/20' : 'border-white/20';
  const cardBg = isLight ? 'bg-[#002d2d]/5' : 'bg-white/5';
  const btnBg = isLight ? 'bg-[#002d2d]/80' : 'bg-black/60';

  const skills = [
    { name: "Python", type: "Technical" },
    { name: "HTML / CSS", type: "Technical" },
    { name: "Data Mining", type: "Data" },
    { name: "SketchUp", type: "Design" },
    { name: "Copywriting", type: "Content" },
    { name: "Data Entry", type: "Admin" },
    { name: "Leadership", type: "Soft Skill" },
    { name: "UI/UX Design", type: "Design" }
  ];

  const projectGallery = [
    { title: "Tee Design", caption: "Sail.", img: "1.png" },
    { title: "Tee Design", caption: "Tingin ka sa mata.", img: "2.png" },
    { title: "Captures", caption: "Pisces", img: "3.png" },
    { title: "Captures", caption: "Aurora", img: "4.png" },
    { title: "Captures", caption: "Ilocos", img: "5.png" },
    { title: "Captures", caption: "Into the City.", img: "6.png" },
    { title: "Architectural Design", caption: "Hawaian Bar", img: "BAR.png" },
  ];

  const scrollHorizontal = (direction) => {
    if (horizontalScrollRef.current) {
      const { scrollLeft, clientWidth } = horizontalScrollRef.current;
      const scrollAmount = clientWidth * 0.6; // Smaller scroll jump
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      horizontalScrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="h-full w-full overflow-y-auto pr-2 custom-scrollbar-vertical space-y-16 py-6 px-2 transition-colors duration-500">
      
      {/* SECTION 1: SKILLS GRID */}
      <section>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02, backgroundColor: isLight ? "rgba(0,45,45,0.1)" : "rgba(255,255,255,0.15)" }}
              className={`p-4 border ${borderColor} rounded-xl ${cardBg} text-center transition-all`}
            >
              <span className={`block text-[8px] tracking-[0.4em] uppercase mb-1 font-black italic ${subTextColor}`}>
                {skill.type}
              </span>
              <span className={`text-xs font-black tracking-widest uppercase leading-tight ${textColor}`}>
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 2: FEATURED WORKS */}
      <section className="space-y-6 relative">
        <div className={`border-l-4 ${isLight ? 'border-[#002d2d]' : 'border-white'} pl-6`}>
          <h3 className={`text-xl tracking-[0.5em] uppercase font-black italic ${textColor}`}>
            Featured Works
          </h3>
        </div>

        <div className="relative group/gallery px-2">
          {/* NAVIGATION BUTTONS */}
          <button 
            onClick={() => scrollHorizontal('left')}
            className={`absolute left-0 top-[40%] -translate-y-1/2 z-20 p-2 rounded-full backdrop-blur-md border ${borderColor} text-white hover:bg-white hover:text-black transition-all active:scale-90 ${btnBg}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button 
            onClick={() => scrollHorizontal('right')}
            className={`absolute right-0 top-[40%] -translate-y-1/2 z-20 p-2 rounded-full backdrop-blur-md border ${borderColor} text-white hover:bg-white hover:text-black transition-all active:scale-90 ${btnBg}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* HORIZONTAL IMAGES */}
          <div 
            ref={horizontalScrollRef}
            className="flex overflow-x-auto gap-4 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth"
          >
            {projectGallery.map((proj, index) => (
              <motion.div
                key={index}
                className="min-w-[220px] md:min-w-[350px] snap-center cursor-zoom-in"
                onClick={() => setSelectedImg(proj)}
              >
                <div className={`aspect-[4/3] ${cardBg} border ${borderColor} rounded-2xl overflow-hidden relative mb-4 group transition-all duration-500 hover:border-white/50 shadow-xl`}>
                  <img 
                    src={proj.img} 
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => { e.target.src = "https://via.placeholder.com/600x450?text=Project" }}
                  />
                </div>
                <div className="px-2 space-y-1">
                  <h4 className={`text-sm font-black uppercase tracking-widest ${textColor}`}>{proj.title}</h4>
                  <p className={`text-[10px] font-serif italic tracking-wide ${subTextColor}`}>{proj.caption}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL SCREEN MODAL (LIGHTBOX) */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImg(null)}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-10 cursor-zoom-out"
          >
            <motion.button 
              className="absolute top-10 right-10 text-white/50 hover:text-white"
              onClick={() => setSelectedImg(null)}
            >
              Close [×]
            </motion.button>

            <motion.img 
              layoutId={selectedImg.img}
              src={selectedImg.img}
              className="max-w-full max-h-[80vh] rounded-lg shadow-2xl object-contain"
            />
            
            <div className="mt-8 text-center space-y-2">
              <h3 className="text-2xl font-black text-white tracking-[0.3em] uppercase">{selectedImg.title}</h3>
              <p className="text-white/60 font-serif italic">{selectedImg.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOM CSS */}
      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar-vertical::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar-vertical::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar-vertical::-webkit-scrollbar-thumb { 
            background: ${isLight ? 'rgba(0,45,45,0.2)' : 'rgba(255,255,255,0.2)'}; 
            border-radius: 10px; 
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
};

export default Skills;