import React from 'react';
import { motion } from "framer-motion";

export default function AboutMe({ theme }) {
  // Logic: Pag theme index 1 (Light), Teal ang kulay. Else, White.
  const isLight = theme === 1;
  const textColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const subTextColor = isLight ? 'text-[#002d2d]/40' : 'text-white/40';
  const borderColor = isLight ? 'border-[#002d2d]/20' : 'border-white/10';
  const resumeBg = isLight ? 'bg-[#002d2d]/5' : 'bg-white/5';

  return (
    <div className={`flex flex-col h-full justify-center px-4 md:px-10 py-6 space-y-12 font-serif transition-colors duration-500`}>
      
      {/* MAIN SECTION: Side-by-Side Image & Text */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-10 md:gap-16">
        
        {/* LEFT SIDE: Circle Image */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex-shrink-0 w-44 h-44 md:w-60 md:h-60 rounded-full overflow-hidden border-2 shadow-2xl ${borderColor} ${isLight ? 'bg-[#002d2d]/5' : 'bg-white/5'}`}
        >
          <img 
            src="/zhay.jpg" 
            alt="Zhay" 
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = "https://via.placeholder.com/300?text=ZK" }}
          />
        </motion.div>

        {/* RIGHT SIDE: Content */}
        <div className="flex flex-col text-center md:text-left space-y-6 max-w-lg">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className={`text-[10px] uppercase tracking-[0.6em] font-black mb-4 ${subTextColor}`}>
              Creative Developer & Designer
            </h2>
            <div className="space-y-4">
              <p className={`text-3xl md:text-5xl font-black leading-tight italic ${textColor}`}>
                I find beauty in <span className={`${subTextColor} underline underline-offset-8`}>simplicity</span>.
              </p>
            </div>
          </motion.div>

          {/* 1. RECTANGULAR RESUME CARD */}
          <motion.a 
            href="/FCALICA RESUME.pdf" 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ 
              scale: 1.02, 
              backgroundColor: isLight ? "#002d2d" : "#ffffff", 
              color: isLight ? "#ffffff" : "#002d2d" 
            }}
            className={`w-full md:w-[320px] p-4 border rounded-xl flex items-center justify-between group transition-all duration-300 shadow-xl cursor-pointer ${borderColor} ${resumeBg} ${textColor}`}
          >
            <div className="flex flex-col text-left">
              <span className="text-[9px] font-black uppercase tracking-widest opacity-50 group-hover:opacity-100">Official Document</span>
              <span className="text-sm font-black uppercase tracking-[0.2em]">Resume</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </div>
      </div>

      {/* 2. MOTTO SECTION */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className={`max-w-2xl mx-auto w-full pt-10 border-t ${isLight ? 'border-[#002d2d]/10' : 'border-white/5'}`}
      >
        <div className="flex flex-col space-y-2">
          {/* Quote - Left Aligned */}
          <p className={`text-lg md:text-xl font-serif italic leading-relaxed text-left border-l-2 pl-6 ${textColor} ${isLight ? 'border-[#002d2d]/20' : 'border-white/20'}`}>
            “Why else are we here if not to live with <br /> 
            unreasonable passion for things?”
          </p>
          
          {/* Author - Right Aligned */}
          <p className={`text-[10px] md:text-xs uppercase tracking-[0.4em] font-black text-right pr-4 ${subTextColor}`}>
            — Butterflies Rising
          </p>
        </div>
      </motion.div>

    </div>
  );
}