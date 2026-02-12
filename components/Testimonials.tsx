
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  // Duplicate the array to create the infinite scroll effect
  const extendedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-slate-900 dark:text-white mb-4"
        >
          Student Testimonials
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
        >
          Hear from our community of achievers who have made GVA their second home.
        </motion.p>
      </div>

      <div className="relative w-full flex overflow-hidden py-4">
        <div className="flex animate-marquee hover:[animation-play-state:paused] whitespace-nowrap gap-6">
          {extendedTestimonials.map((t, idx) => (
            <div 
              key={idx}
              className="w-80 md:w-96 glass-card p-8 rounded-2xl whitespace-normal border border-primary/10 shadow-sm flex flex-col justify-between shrink-0 hover:border-primary/30 transition-colors"
            >
              <div>
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-icons text-sm">star</span>
                  ))}
                </div>
                <blockquote className="text-lg italic text-slate-800 dark:text-slate-200 mb-6 leading-relaxed font-medium">
                  {t.text}
                </blockquote>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                  {t.initial}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
