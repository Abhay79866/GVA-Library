
import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../constants';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Premium Library Interior" 
          className="w-full h-full object-cover brightness-[0.6]" 
          src={IMAGES.hero} 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background-light dark:to-background-dark"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-md leading-tight"
        >
          Your Premium <br/> Sanctuary of Knowledge
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto drop-shadow-sm"
        >
          Experience a world-class study environment designed for focus, productivity, and academic excellence.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#admission" className="w-full sm:w-auto px-10 py-4 bg-primary text-white rounded-xl text-lg font-bold hover:bg-primary-light transition-all shadow-xl shadow-primary/30">
            Get Started
          </a>
          <a href="#services" className="w-full sm:w-auto px-10 py-4 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-xl text-lg font-bold hover:bg-white/30 transition-all">
            Explore Spaces
          </a>
        </motion.div>
      </div>
    </section>
  );
};
