import React from 'react';
import { motion } from 'framer-motion';

const Experience = ({ theme }) => {
  // Logic: 0 = Teal, 1 = Light, 2 = Dark
  const isLight = theme === 1;
  const textColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const subTextColor = isLight ? 'text-[#002d2d]/40' : 'text-white/40';
  const borderColor = isLight ? 'border-[#002d2d]/20' : 'border-white/20';
  const accentBorder = isLight ? 'border-[#002d2d]' : 'border-white';
  const bgNumberColor = isLight ? 'text-[#002d2d]/[0.06]' : 'text-white/[0.04]';
  const bgNumberHover = isLight ? 'group-hover:text-[#002d2d]/[0.1]' : 'group-hover:text-white/[0.08]';

  const experiences = [
    {
      number: "01",
      role: "Operational Support & Cafe Assistant",
      company: "Nan Kultura",
      period: "Current / Part-time",
      description: "Managing front-of-house aesthetics and operational workflow. Ensuring every guest interaction aligns with the studio's cultural and visual standards.",
      focus: ["BRANDING", "OPERATIONS"]
    },
    {
      number: "02",
      role: "Founder & Creative Lead",
      company: "Self-Owned Thrift Boutique",
      period: "1 Year / Entrepreneurship",
      description: "Curated high-value inventory and managed full-scale visual storytelling. Built a brand identity centered on sustainable fashion and intentional curation.",
      focus: ["CURATION", "STORYTELLING", "BRANDING"]
    },
    {
      number: "03",
      role: "Independent Creative Strategist",
      company: "Freelance",
      period: "6 Months / Project-based",
      description: "Developing bespoke identity systems and menu architectures. Bridging the gap between brand vision and functional design for hospitality clients.",
      focus: ["STRATEGY", "IDENTITY", "DESIGN"]
    }
  ];

  // 1. CONTAINER ANIMATION
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.4 }
    }
  };

  // 2. ITEM ANIMATION
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8 
      }
    }
  };

  // 3. TEXT REVEAL ANIMATION
  const quoteVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      }
    }
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={`max-w-5xl mx-auto px-4 pt-4 pb-20 space-y-20 font-serif transition-colors duration-500`} 
    >
      
      {/* SECTION HEADER */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-col items-center mb-10" 
      >
        <span className={`text-[11px] tracking-[0.8em] uppercase font-black mb-3 ${textColor}`}>
          Professional Journey
        </span>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: 60 }}
          transition={{ duration: 1 }}
          className={`h-[2px] ${isLight ? 'bg-[#002d2d]' : 'bg-white'}`} 
        />
      </motion.div>

      {/* EXPERIENCE LIST */}
      <div className="space-y-32">
        {experiences.map((exp, index) => (
          <motion.div 
            key={index} 
            variants={itemVariants}
            whileHover={{ x: 10 }}
            className="group relative flex flex-col md:flex-row gap-6 md:gap-16"
          >
            {/* LARGE BACKGROUND NUMBER */}
            <motion.span 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className={`absolute -left-6 -top-12 text-[9rem] md:text-[12rem] font-black select-none transition-all duration-700 pointer-events-none ${bgNumberColor} ${bgNumberHover}`}
            >
              {exp.number}
            </motion.span>

            {/* TIMELINE & PERIOD */}
            <div className="w-full md:w-32 pt-2 relative z-10">
              <span className={`text-[10px] tracking-[0.4em] uppercase font-black transition-colors duration-300 ${subTextColor} ${isLight ? 'group-hover:text-[#002d2d]' : 'group-hover:text-white'}`}>
                {exp.period}
              </span>
            </div>

            {/* MAIN CONTENT */}
            <div className="flex-1 relative z-10">
              
              {/* ROLE - Animated Job Title */}
              <motion.h3 
                variants={quoteVariants}
                className={`text-4xl md:text-6xl font-black uppercase tracking-tighter leading-[0.85] mb-5 drop-shadow-xl flex flex-wrap gap-x-3 gap-y-1 ${textColor}`}
              >
                {exp.role.split(" ").map((word, i) => (
                  <motion.span 
                    key={i} 
                    variants={wordVariants} 
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h3>
              
              {/* Company & Info */}
              <div className="mb-6 overflow-hidden">
                <motion.p 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className={`text-[11px] tracking-[0.5em] font-black uppercase border-b-2 pb-3 inline-block ${textColor} ${borderColor}`}
                >
                  {exp.company}
                </motion.p>
              </div>
              
              {/* Description */}
              <p className={`text-lg md:text-xl font-sans leading-relaxed max-w-2xl mb-8 transition-colors duration-500 ${isLight ? 'text-[#002d2d]/70 group-hover:text-[#002d2d]' : 'text-white/70 group-hover:text-white'}`}>
                {exp.description}
              </p>

              {/* FOCUS TAGS */}
              <div className="flex flex-wrap gap-3">
                {exp.focus.map((tag, i) => (
                  <motion.span 
                    key={i} 
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: isLight ? "#002d2d" : "#fff", 
                      color: isLight ? "#fff" : "#000" 
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`px-4 py-1.5 border text-[9px] font-black tracking-widest uppercase transition-all backdrop-blur-sm ${borderColor} ${textColor}`}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Experience;