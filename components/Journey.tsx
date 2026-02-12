
import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { id: 1, title: 'Fill Form', desc: 'Complete the online registration form with your basic details and preferences.' },
  { id: 2, title: 'Document Check', desc: 'Visit us for a quick verification of your student ID and residency proof.' },
  { id: 3, title: 'Payment', desc: 'Confirm your seat with our flexible monthly or quarterly membership plans.' }
];

export const Journey: React.FC = () => {
  return (
    <section id="admission" className="py-24 bg-background-light dark:bg-slate-950/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Start Your Journey
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-400"
          >
            Join our community in three simple steps.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting Line - Only on Desktop */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-0.5 z-0">
             <div className="w-full h-full border-t-2 border-dashed border-primary/30" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-xl shadow-primary/30 relative z-20">
                  {step.id}
                </div>
                <div className="glass-card p-8 rounded-2xl w-full hover:shadow-lg transition-all">
                  <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
