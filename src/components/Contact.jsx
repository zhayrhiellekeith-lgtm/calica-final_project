import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Contact = ({ theme }) => {
  const [submitted, setSubmitted] = useState(false);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isLight = theme === 1;
  const textColor = isLight ? 'text-[#002d2d]' : 'text-white';
  const subTextColor = isLight ? 'text-[#002d2d]/60' : 'text-white/60';
  const borderColor = isLight ? 'border-[#002d2d]/30' : 'border-white/30';
  const buttonBorder = isLight ? 'border-[#002d2d]' : 'border-white';
  const iconHover = isLight ? 'hover:bg-[#002d2d] hover:text-white' : 'hover:bg-white hover:text-[#002d2d]';

  const handleAction = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Inline SVGs para iwas error sa imports
  const socials = [
    { 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>, 
      link: "mailto:zhayrhiellecalica.it@gmail.com", 
      label: "Email" 
    },
    { 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, 
      link: "tel:+6398086538944", 
      label: "Phone" 
    },
    { 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>, 
      link: "https://github.com/zhayrhiellekeith-lgtm", 
      label: "GitHub" 
    },
    { 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>, 
      link: "https://www.linkedin.com/in/zhayrhielle-keith-c-571ba9236", 
      label: "LinkedIn" 
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 text-center font-serif transition-colors duration-500 py-6">
      
      {/* TOP INFO BAR */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-12"
      >
        <span className={`text-[10px] tracking-[0.4em] uppercase font-black ${textColor}`}>
          Baguio City, PH
        </span>
        
        <div className="flex flex-col items-end">
          <span className={`text-[9px] tracking-[0.2em] uppercase opacity-50 mb-1 font-sans ${textColor}`}>
            Local Time
          </span>
          <span className={`text-sm font-black tracking-widest font-sans ${textColor}`}>
            {time}
          </span>
        </div>
      </motion.div>

      {/* SECTION LABEL */}
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className={`block text-[10px] tracking-[0.6em] uppercase mb-6 font-bold ${subTextColor}`}
      >
        Inquiries
      </motion.span>

      {/* MAIN HEADING */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className={`text-5xl md:text-7xl italic mb-10 leading-tight ${textColor}`}
      >
        Let’s <span className="font-sans not-italic font-black tracking-tighter uppercase">Connect.</span>
      </motion.h2>

      <div className="max-w-md mx-auto">
        {!submitted ? (
          <motion.form 
            onSubmit={handleAction} 
            className="space-y-8"
          >
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className={`w-full bg-transparent border-b py-3 text-sm tracking-[0.2em] outline-none transition-all font-medium ${borderColor} ${textColor} ${isLight ? 'placeholder:text-[#002d2d]/40 focus:border-[#002d2d]' : 'placeholder:text-white/30 focus:border-white'}`}
              required
            />
            <input 
              type="text" 
              placeholder="MESSAGE" 
              className={`w-full bg-transparent border-b py-3 text-sm tracking-[0.2em] outline-none transition-all font-medium ${borderColor} ${textColor} ${isLight ? 'placeholder:text-[#002d2d]/40 focus:border-[#002d2d]' : 'placeholder:text-white/30 focus:border-white'}`}
              required
            />
            
            <button 
              type="submit"
              className={`group relative inline-block px-10 py-4 border-2 text-[10px] font-black tracking-[0.5em] uppercase transition-all duration-500 overflow-hidden ${buttonBorder} ${textColor} ${isLight ? 'hover:text-white' : 'hover:text-[#002d2d]'}`}
            >
              <span className="relative z-10 text-[11px]">Send Inquiry</span>
              <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out ${isLight ? 'bg-[#002d2d]' : 'bg-white'}`}></div>
            </button>
          </motion.form>
        ) : (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className={`py-8 border-2 border-dashed rounded-xl ${borderColor}`}>
            <p className={`text-xl italic font-bold ${textColor}`}>Securely Sent.</p>
          </motion.div>
        )}

        {/* COMPACT SOCIAL ICONS */}
        <div className="mt-12 flex flex-col items-center gap-6">
            <div className="flex justify-center gap-4">
                {socials.map((social, i) => (
                    <motion.a
                        key={i}
                        href={social.link}
                        target={social.link.startsWith('http') ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        whileHover={{ y: -5 }}
                        className={`p-3 rounded-full border ${borderColor} ${textColor} transition-all duration-300 ${iconHover}`}
                    >
                        {social.icon}
                    </motion.a>
                ))}
            </div>
            <div className={`text-[8px] tracking-[0.5em] uppercase font-black opacity-40 ${textColor}`}>
                Z.K.C // NODE_SECURE
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;