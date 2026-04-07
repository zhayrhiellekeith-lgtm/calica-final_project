import React from 'react';
import { motion } from 'framer-motion';

const Education = ({ theme }) => {
  // Logic: 0 = Teal, 1 = Light, 2 = Dark
  const isLight = theme === 1;
  const textColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const subTextColor = isLight ? 'text-[#002d2d]/60' : 'text-white/60';
  const borderColor = isLight ? 'border-[#002d2d]/20' : 'border-white/20';
  const iconColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const tagBg = isLight ? 'bg-[#002d2d]/5' : 'bg-white/5';

  const educationData = [
    {
      institution: "University of the Cordilleras",
      location: "Baguio City, Benguet",
      degree: "BS in Information Technology",
      period: "2022 — Present",
      details: "Specializing in Network and Security. Focus on Infrastructure Security, Ethical Hacking, and Risk Assessment.",
      tags: ["Cisco", "Linux", "Ethical Hacking", "Network Def."]
    },
    {
      institution: "Ifugao Provincial Science High School",
      location: "Lamut, Ifugao",
      degree: "ABM Strand",
      period: "2016 — 2022",
      details: "Graduated with honors. Developed strong foundation in organizational leadership and professional ethics.",
      tags: ["Leadership", "Risk Mgmt", "Ethics"]
    }
  ];

  // ANIMATION VARIANTS
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.5 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30, y: 10 },
    visible: { 
      opacity: 1, x: 0, y: 0,
      transition: { type: "spring", stiffness: 60, damping: 15 }
    }
  };

  return (
    <div className={`w-full max-w-2xl mx-auto py-2 font-serif transition-colors duration-500`}>
      
      {/* 1. Label Section */}
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`block text-[10px] tracking-[0.6em] uppercase mb-12 text-center font-medium ${subTextColor}`}
      >
        Academic Background
      </motion.span>

      {/* 2. Timeline Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className={`relative border-l ${borderColor} ml-2 md:ml-6 space-y-16`}
      >
        
        {/* ANIMATED PROGRESS LINE */}
        <motion.div 
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
          className={`absolute left-[-1px] top-0 w-[1px] ${isLight ? 'bg-[#002d2d]' : 'bg-white'} origin-top opacity-30`}
        />

        {educationData.map((edu, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            className="relative pl-12 group"
          >
            {/* 🎓 GRADUATION CAP ICON (Pinalit sa Lock) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index * 0.5) + 0.3, duration: 0.6 }}
              className={`absolute -left-[18px] top-0.5 w-9 h-9 flex items-center justify-center rounded-full z-10 transition-all duration-500 
                ${isLight ? 'bg-[#f8fafc] shadow-[0_0_15px_rgba(0,45,45,0.1)]' : 'bg-[#002d2d] shadow-[0_0_20px_rgba(255,255,255,0.2)]'}
                group-hover:scale-110`}
            >
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className={`w-5 h-5 ${iconColor}`}
              >
                <path d="M11.7 2.805a.75.75 0 01.6 0A60.65 60.65 0 0122.83 8.72a.75.75 0 01-.231 1.34 334.08 334.08 0 01-10.3 3.14.75.75 0 01-.6 0 12.066 12.066 0 01-1.047-.367 3.423 3.423 0 00-1.222.299l-2.008.822a.75.75 0 01-1.03-.684v-3.578l-.63-.222a.75.75 0 01-.23-1.34 60.61 60.61 0 0110.13-5.918z" />
                <path d="M4.73 19.561a2.25 2.25 0 001.334 2.181l1.108.496a1.5 1.5 0 001.656-.27l1.042-1.042a3 3 0 00.129-4.102 20.402 20.402 0 01.121-.128.75.75 0 01.122.012 30.687 30.687 0 017.388 1.942.75.75 0 01.171 1.258l-1.5 1.5a2.25 2.25 0 001.15 3.846 1.5 1.5 0 001.272-.642 12.036 12.036 0 001.23-1.895 12.193 12.193 0 001.076-3.136 3.423 3.423 0 00-.299-1.222l-.822-2.008a.75.75 0 00-.684-1.03h-3.578a30.69 30.69 0 01-.222-.63.75.75 0 01-.012-.122 20.402 20.402 0 01.128-.121 3 3 0 004.102-.129l1.042 1.042a1.5 1.5 0 001.76.12l1.108-.496a2.25 2.25 0 001.334-2.181v-1.108a1.5 1.5 0 00-.12-1.76l-1.042-1.042a3 3 0 00-4.102-.129 20.402 20.402 0 01-.121.128.75.75 0 01-.122-.012 30.687 30.687 0 01-7.388-1.942.75.75 0 01-.171-1.258l1.5-1.5a2.25 2.25 0 00-1.15-3.846 1.5 1.5 0 00-1.272.642 12.036 12.036 0 00-1.23 1.895 12.193 12.193 0 00-1.076 3.136 3.423 3.423 0 00.299 1.222l.822 2.008a.75.75 0 00.684 1.03h3.578a30.69 30.69 0 01.222.63.75.75 0 01.012.122 20.402 20.402 0 01-.128.121 3 3 0 00-4.102.129l-1.042-1.042a1.5 1.5 0 00-1.76-.12l-1.108.496a2.25 2.25 0 00-1.334 2.181v1.108z" />
              </svg>
            </motion.div>
            
            <div className="space-y-3">
              {/* Period & Location */}
              <span className={`block text-[10px] tracking-widest uppercase font-medium ${subTextColor}`}>
                {edu.period} <span className="mx-2 opacity-30">|</span> {edu.location}
              </span>

              {/* Institution */}
              <h3 className={`text-2xl md:text-3xl italic font-medium leading-tight transition-colors ${textColor}`}>
                {edu.institution}
              </h3>
              
              {/* Degree */}
              <p className={`text-lg leading-relaxed opacity-90 ${textColor}`}>
                {edu.degree}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {edu.tags.map((tag, i) => (
                  <span 
                    key={i} 
                    className={`text-[9px] tracking-[0.1em] px-3 py-1 border rounded-full font-medium uppercase transition-all
                      ${borderColor} ${textColor} ${tagBg}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Details */}
              <p className={`text-sm italic mt-4 font-light leading-relaxed max-w-md ${isLight ? 'text-[#002d2d]/50' : 'text-white/40'}`}>
                {edu.details}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div> {/* Correctly closed motion.div */}
    </div>
  );
};

export default Education;