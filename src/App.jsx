import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AboutMe from './components/AboutMe';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Education from './components/Education';

function App() {
  const [theme, setTheme] = useState(0);
  const [activeSection, setActiveSection] = useState('about');

  const themes = [
    { 
      name: "Teal", 
      bg: "bg-[#002d2d]", 
      text: "text-white", // Default white text
      accent: "border-white/10",
      navActive: "text-white",
      indicator: "bg-white"
    },
    { 
      name: "Light", 
      bg: "bg-[#f8fafc]", 
      text: "text-[#002d2d]", // DITO NATIN PINIPILIT MAGING TEAL
      accent: "border-[#002d2d]/10",
      navActive: "text-[#002d2d]",
      indicator: "bg-[#002d2d]"
    },
    { 
      name: "Dark", 
      bg: "bg-[#0a0a0a]", 
      text: "text-white/80", 
      accent: "border-white/5",
      navActive: "text-white",
      indicator: "bg-white"
    }
  ];

  const cycleTheme = () => setTheme((prev) => (prev + 1) % 3);
  const navItems = ['about', 'education', 'skills', 'experience', 'contact'];

  return (
    // Mapapansin mo nilagyan ko ng `transition-colors`, ito yung nagpapalit ng kulay ng text at bg
    <div className={`min-h-screen ${themes[theme].bg} ${themes[theme].text} transition-colors duration-700 ease-in-out font-serif selection:bg-teal-500/30`}>
      
      {/* THEME TOGGLE */}
      <button 
        onClick={cycleTheme}
        className={`fixed top-6 right-6 z-[100] px-4 py-2 border text-[10px] uppercase tracking-[0.2em] rounded-full backdrop-blur-md transition-all active:scale-95 font-medium
          ${theme === 1 ? 'border-[#002d2d] text-[#002d2d]' : 'border-white/20 text-white'}`}
      >
        {themes[theme].name} Mode
      </button>

      {/* NAVIGATION */}
      <nav className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-max">
        <div className={`flex gap-5 md:gap-8 px-8 py-3 rounded-full border backdrop-blur-xl transition-all ${themes[theme].accent}`}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveSection(item)}
              className={`text-[10px] md:text-[11px] uppercase tracking-[0.3em] transition-all relative font-medium
                ${activeSection === item ? 'opacity-100' : 'opacity-40 hover:opacity-70'}
                ${themes[theme].navActive}`}
            >
              {item}
              {activeSection === item && (
                <motion.div 
                  layoutId="nav-underline"
                  className={`absolute -bottom-1 left-0 right-0 h-[1px] ${themes[theme].indicator}`}
                />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="pt-32 pb-20 container mx-auto px-6 max-w-5xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection + theme}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.6 }}
          >
            {/* IPINAPASA NATIN ANG THEME SA LAHAT NG COMPONENTS */}
            {activeSection === 'about' && <AboutMe theme={theme} />}
            {activeSection === 'education' && <Education theme={theme} />}
            {activeSection === 'skills' && <Skills theme={theme} />}
            {activeSection === 'experience' && <Experience theme={theme} />}
            {activeSection === 'contact' && <Contact theme={theme} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="fixed inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
}

export default App;